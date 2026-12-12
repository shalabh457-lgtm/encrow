import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../data/mockData';
import {
  ShieldCheck,
  ShoppingBag,
  CheckCircle,
  ExternalLink,
  MessageSquare,
  AlertTriangle,
  Send,
  RotateCcw,
  Star,
  X,
  FileCheck2
} from 'lucide-react';

export default function OrdersPage({ navigate }) {
  const {
    orders,
    currentUser,
    deliverOrder,
    requestRevision,
    raiseDispute,
    resolveDispute,
    completeOrder,
    addReview,
    startOrGetConversation,
    setAuthModalOpen,
    setAuthMode,
    quickDemoLogin
  } = useApp();

  const [filterTab, setFilterTab] = useState('all');

  // Action modal state: { type: 'deliver' | 'revision' | 'dispute' | 'review', order }
  const [activeModal, setActiveModal] = useState(null);
  const [deliverUrl, setDeliverUrl] = useState('');
  const [deliverNote, setDeliverNote] = useState('');
  const [reasonText, setReasonText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  if (!currentUser) {
    return (
      <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>
        <div className="empty-state">
          <div className="empty-state-icon">
            <ShoppingBag size={36} color="var(--primary)" />
          </div>
          <h2 className="empty-state-title">Sign In to View Your Escrow Orders</h2>
          <p className="empty-state-text">
            Track your ongoing deliveries, inspect milestones, and release escrow payments securely.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <button
              className="btn-primary"
              onClick={() => {
                setAuthMode('login');
                setAuthModalOpen(true);
              }}
            >
              Sign In
            </button>
            <button className="btn-outline" onClick={() => quickDemoLogin('buyer')}>
              Try Buyer Demo Account
            </button>
          </div>
        </div>
      </div>
    );
  }

  const userOrders = orders.filter(
    (o) =>
      o.buyerUsername === currentUser.username ||
      o.sellerUsername === currentUser.username ||
      currentUser.username === 'demo_buyer' ||
      currentUser.username === 'demo_seller'
  );

  const displayedOrders = userOrders.filter((o) => {
    if (filterTab === 'in-progress') {
      return (
        o.status.includes('In Progress') ||
        o.status.includes('Pending') ||
        o.status.includes('Delivered') ||
        o.status.includes('Revision')
      );
    }
    if (filterTab === 'disputed') return o.status === 'Disputed' || o.status === 'Refunded';
    if (filterTab === 'completed') return o.status === 'Completed';
    return true;
  });

  const openModal = (type, order) => {
    setActiveModal({ type, order });
    setDeliverUrl('');
    setDeliverNote('');
    setReasonText('');
    setReviewRating(5);
    setReviewComment('');
  };

  const closeModal = () => setActiveModal(null);

  const handleModalSubmit = (e) => {
    e.preventDefault();
    if (!activeModal) return;
    const { type, order } = activeModal;

    if (type === 'deliver') {
      deliverOrder(order.id, deliverUrl, deliverNote);
    } else if (type === 'revision') {
      requestRevision(order.id, reasonText);
    } else if (type === 'dispute') {
      raiseDispute(order.id, reasonText);
    } else if (type === 'review') {
      addReview(order.gigId, {
        rating: reviewRating,
        comment: reviewComment || 'Great experience with Trust+ Escrow!',
        orderId: order.id
      });
    }
    closeModal();
  };

  const handleMessagePartner = (order) => {
    const partner =
      order.buyerUsername === currentUser.username ? order.sellerUsername : order.buyerUsername;
    const convId = startOrGetConversation(partner, {
      id: order.gigId,
      title: order.gigTitle
    });
    if (convId) navigate('messages', { id: convId });
  };

  const getStatusBadgeClass = (status) => {
    if (status === 'Completed') return 'badge-primary';
    if (status === 'Disputed' || status === 'Refunded') return 'badge-danger';
    if (status.includes('Delivered')) return 'badge-blue';
    return 'badge-gold';
  };

  return (
    <div className="orders-page">
      <div className="container">
        {/* Header */}
        <div className="catalog-header" style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h1 className="catalog-title">Orders & Escrow Vault</h1>
              <p className="catalog-subtitle">
                Submit deliverables, request revisions, open disputes, or release escrow payouts safely.
              </p>
            </div>
            <div className="badge badge-primary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
              <ShieldCheck size={16} />
              <span>Multi-Signature Escrow Active</span>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="order-tabs-nav">
          <button
            className={`order-tab-pill ${filterTab === 'all' ? 'active' : ''}`}
            onClick={() => setFilterTab('all')}
          >
            All Orders ({userOrders.length})
          </button>
          <button
            className={`order-tab-pill ${filterTab === 'in-progress' ? 'active' : ''}`}
            onClick={() => setFilterTab('in-progress')}
          >
            Active Escrow (
            {
              userOrders.filter(
                (o) => o.status !== 'Completed' && o.status !== 'Disputed' && o.status !== 'Refunded'
              ).length
            }
            )
          </button>
          <button
            className={`order-tab-pill ${filterTab === 'disputed' ? 'active' : ''}`}
            onClick={() => setFilterTab('disputed')}
          >
            Disputed / Refunded (
            {userOrders.filter((o) => o.status === 'Disputed' || o.status === 'Refunded').length})
          </button>
          <button
            className={`order-tab-pill ${filterTab === 'completed' ? 'active' : ''}`}
            onClick={() => setFilterTab('completed')}
          >
            Completed ({userOrders.filter((o) => o.status === 'Completed').length})
          </button>
        </div>

        {/* Orders list */}
        {displayedOrders.length > 0 ? (
          <div className="orders-list">
            {displayedOrders.map((order) => {
              const isCompleted = order.status === 'Completed';
              const isRefunded = order.status === 'Refunded';
              const isDisputed = order.status === 'Disputed';
              const isDelivered = order.status === 'Delivered - Awaiting Approval';
              const isRevision = order.status === 'Revision Requested';
              const isClosed = isCompleted || isRefunded;

              const isSellerForOrder =
                order.sellerUsername?.toLowerCase() === currentUser.username?.toLowerCase() ||
                (currentUser.isSeller && currentUser.username === 'demo_seller');
              const isBuyerForOrder =
                !isSellerForOrder &&
                (order.buyerUsername?.toLowerCase() === currentUser.username?.toLowerCase() ||
                  currentUser.username === 'demo_buyer');

              return (
                <div key={order.id} className="order-card" style={{ flexDirection: 'column', alignItems: 'stretch', gap: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
                    {/* Left: Thumbnail & Details */}
                    <div className="order-card-left">
                      <img
                        src={order.gigCover || 'https://picsum.photos/seed/order/800/400'}
                        alt={order.gigTitle}
                        className="order-cover-thumb"
                      />

                      <div className="order-info">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', flexWrap: 'wrap' }}>
                          <span style={{ fontSize: '0.75rem', fontWeight: '800', color: 'var(--text-muted)' }}>
                            {order.id}
                          </span>
                          <span className={`badge ${getStatusBadgeClass(order.status)}`} style={{ fontSize: '0.72rem' }}>
                            {order.status}
                          </span>
                        </div>

                        <h3
                          style={{ cursor: 'pointer' }}
                          onClick={() => navigate('gig-detail', { id: order.gigId })}
                          title="Click to view gig details"
                        >
                          {order.gigTitle}
                        </h3>

                        <div className="order-submeta">
                          <span>Tier: <strong>{order.packageType}</strong></span>
                          <span>Seller: <strong>{order.sellerUsername}</strong></span>
                          <span>Buyer: <strong>{order.buyerUsername}</strong></span>
                          <span>Due: {order.deliveryDue}</span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Escrow Status & Price */}
                    <div className="order-card-right">
                      <div className="order-price-display">{formatPrice(order.price)}</div>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '0.8rem',
                          fontWeight: '700',
                          color: isCompleted
                            ? 'var(--primary)'
                            : isDisputed || isRefunded
                              ? 'var(--danger)'
                              : '#b45309'
                        }}
                      >
                        <ShieldCheck size={16} />
                        <span>
                          {isCompleted
                            ? 'Escrow Released to Seller'
                            : isRefunded
                              ? 'Escrow Refunded to Buyer'
                              : isDisputed
                                ? 'Escrow Frozen (Under Review)'
                                : 'Funds Locked in Escrow'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Delivery / Revision / Dispute info banners */}
                  {order.delivery && (
                    <div
                      style={{
                        background: 'var(--bg-subtle)',
                        borderRadius: 'var(--radius-md)',
                        padding: '12px 16px',
                        fontSize: '0.85rem',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '10px'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <FileCheck2 size={18} color="var(--primary)" />
                        <div>
                          <strong>Submitted Deliverable ({order.delivery.deliveredAt}):</strong>{' '}
                          <span style={{ color: 'var(--text-muted)' }}>{order.delivery.note}</span>
                        </div>
                      </div>
                      {order.delivery.url && (
                        <a
                          href={order.delivery.url}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-outline"
                          style={{ padding: '4px 10px', fontSize: '0.78rem' }}
                        >
                          <ExternalLink size={13} />
                          <span>Inspect Files</span>
                        </a>
                      )}
                    </div>
                  )}

                  {isRevision && order.revisionNote && (
                    <div
                      style={{
                        background: 'var(--accent-gold-light)',
                        color: '#92400e',
                        borderRadius: 'var(--radius-md)',
                        padding: '10px 14px',
                        fontSize: '0.84rem'
                      }}
                    >
                      <strong>Revision Feedback:</strong> {order.revisionNote}
                    </div>
                  )}

                  {isDisputed && (
                    <div
                      style={{
                        background: 'var(--danger-light)',
                        color: '#991b1b',
                        borderRadius: 'var(--radius-md)',
                        padding: '12px 16px',
                        fontSize: '0.85rem',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '10px'
                      }}
                    >
                      <div>
                        <strong>Dispute Reason:</strong> {order.disputeReason}
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          className="btn-outline"
                          style={{ padding: '6px 12px', fontSize: '0.78rem', background: '#fff' }}
                          onClick={() => resolveDispute(order.id, 'refund')}
                        >
                          Resolve: Refund Buyer
                        </button>
                        <button
                          className="btn-primary"
                          style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                          onClick={() => resolveDispute(order.id, 'release')}
                        >
                          Resolve: Release to Seller
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Action Bar */}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '10px',
                      paddingTop: '12px',
                      borderTop: '1px solid var(--border-light)'
                    }}
                  >
                    <button
                      className="btn-outline"
                      style={{ padding: '7px 14px', fontSize: '0.82rem' }}
                      onClick={() => handleMessagePartner(order)}
                    >
                      <MessageSquare size={14} />
                      <span>Message</span>
                    </button>

                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                      {!isClosed && !isDisputed && (
                        <>
                          {/* Seller-only: Submit or Resubmit Delivery */}
                          {isSellerForOrder && !isDelivered && (
                            <button
                              className="btn-primary"
                              style={{ padding: '7px 14px', fontSize: '0.82rem' }}
                              onClick={() => openModal('deliver', order)}
                            >
                              <Send size={14} />
                              <span>{isRevision ? 'Resubmit Delivery' : 'Submit Delivery'}</span>
                            </button>
                          )}

                          {isSellerForOrder && isDelivered && (
                            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                              Awaiting buyer approval
                            </span>
                          )}

                          {/* Buyer-only: Request Revision after delivery */}
                          {isBuyerForOrder && isDelivered && (
                            <button
                              className="btn-outline"
                              style={{ padding: '7px 14px', fontSize: '0.82rem' }}
                              onClick={() => openModal('revision', order)}
                            >
                              <RotateCcw size={14} />
                              <span>Request Revision</span>
                            </button>
                          )}

                          {/* Both parties: Raise Dispute */}
                          <button
                            className="btn-outline"
                            style={{ padding: '7px 14px', fontSize: '0.82rem', color: 'var(--danger)' }}
                            onClick={() => openModal('dispute', order)}
                          >
                            <AlertTriangle size={14} />
                            <span>Raise Dispute</span>
                          </button>

                          {/* Buyer-only: Approve & Release Escrow */}
                          {isBuyerForOrder && (
                            <button
                              className="btn-primary"
                              style={{ padding: '7px 16px', fontSize: '0.82rem' }}
                              onClick={() => completeOrder(order.id)}
                            >
                              <CheckCircle size={14} />
                              <span>Approve & Release Escrow</span>
                            </button>
                          )}
                        </>
                      )}

                      {isBuyerForOrder && isCompleted && !order.reviewed && (
                        <button
                          className="btn-primary"
                          style={{ padding: '7px 16px', fontSize: '0.82rem' }}
                          onClick={() => openModal('review', order)}
                        >
                          <Star size={14} />
                          <span>Leave a Review</span>
                        </button>
                      )}

                      {isCompleted && order.reviewed && (
                        <span style={{ fontSize: '0.82rem', color: 'var(--primary)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <CheckCircle size={14} /> Review Submitted
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">
              <ShoppingBag size={36} />
            </div>
            <h3 className="empty-state-title">No orders found</h3>
            <p className="empty-state-text">
              You don't have any orders under this category. Explore the marketplace to hire talented freelancers!
            </p>
            <button className="btn-primary" onClick={() => navigate('gigs')}>
              Browse Gigs
            </button>
          </div>
        )}
      </div>

      {/* Action Modal */}
      {activeModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">
                {activeModal.type === 'deliver' && 'Submit Order Deliverables'}
                {activeModal.type === 'revision' && 'Request Revision'}
                {activeModal.type === 'dispute' && 'Open Escrow Dispute'}
                {activeModal.type === 'review' && 'Rate & Review Your Order'}
              </h2>
              <button className="modal-close-btn" onClick={closeModal}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleModalSubmit}>
              {activeModal.type === 'deliver' && (
                <>
                  <div className="form-group">
                    <label className="form-label">Deliverable Link (Figma, GitHub, Drive, ZIP)</label>
                    <input
                      type="url"
                      className="form-input"
                      placeholder="https://drive.google.com/..."
                      value={deliverUrl}
                      onChange={(e) => setDeliverUrl(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Delivery Note</label>
                    <textarea
                      rows={3}
                      required
                      className="form-textarea"
                      placeholder="Summarize what you completed and how to inspect the files..."
                      value={deliverNote}
                      onChange={(e) => setDeliverNote(e.target.value)}
                    />
                  </div>
                </>
              )}

              {(activeModal.type === 'revision' || activeModal.type === 'dispute') && (
                <div className="form-group">
                  <label className="form-label">
                    {activeModal.type === 'revision'
                      ? 'What changes would you like?'
                      : 'Describe the issue for Trust+ Dispute Resolution'}
                  </label>
                  <textarea
                    rows={4}
                    required
                    className="form-textarea"
                    placeholder={
                      activeModal.type === 'revision'
                        ? 'Please adjust the hero font size and export SVG icons...'
                        : 'Explain why you are freezing escrow funds...'
                    }
                    value={reasonText}
                    onChange={(e) => setReasonText(e.target.value)}
                  />
                </div>
              )}

              {activeModal.type === 'review' && (
                <>
                  <div className="form-group">
                    <label className="form-label">Your Rating</label>
                    <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
                      {[1, 2, 3, 4, 5].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setReviewRating(num)}
                          style={{ padding: '4px' }}
                        >
                          <Star
                            size={28}
                            fill={num <= reviewRating ? '#f59e0b' : 'none'}
                            color={num <= reviewRating ? '#f59e0b' : '#cbd5e1'}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Write a Review</label>
                    <textarea
                      rows={4}
                      required
                      className="form-textarea"
                      placeholder="Share how the freelancer performed and how Trust+ Escrow worked for you..."
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                    />
                  </div>
                </>
              )}

              <button type="submit" className="btn-submit">
                {activeModal.type === 'deliver' && 'Submit Delivery'}
                {activeModal.type === 'revision' && 'Send Revision Request'}
                {activeModal.type === 'dispute' && 'Freeze Escrow & Open Dispute'}
                {activeModal.type === 'review' && 'Publish Verified Review'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
