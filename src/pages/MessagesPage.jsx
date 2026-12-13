import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../data/mockData';
import {
  MessageSquare,
  Send,
  ShieldCheck,
  FilePlus2,
  CheckCircle,
  Clock,
  X
} from 'lucide-react';

export default function MessagesPage({ routeParams, navigate }) {
  const {
    currentUser,
    conversations,
    sendMessage,
    acceptOffer,
    setAuthModalOpen,
    setAuthMode,
    quickDemoLogin
  } = useApp();

  const userConvs = currentUser
    ? conversations.filter((c) =>
        c.participants.some((p) => p.toLowerCase() === currentUser.username.toLowerCase())
      )
    : [];

  const [selectedId, setSelectedId] = useState(routeParams?.id || userConvs[0]?.id || null);
  const [msgInput, setMsgInput] = useState('');
  const [offerOpen, setOfferOpen] = useState(false);
  const [offerTitle, setOfferTitle] = useState('');
  const [offerPrice, setOfferPrice] = useState('4500');
  const [offerDelivery, setOfferDelivery] = useState('4 days');

  const bottomRef = useRef(null);

  useEffect(() => {
    if (routeParams?.id) {
      setSelectedId(routeParams.id);
    } else if (!selectedId && userConvs.length > 0) {
      setSelectedId(userConvs[0].id);
    }
  }, [routeParams?.id, userConvs.length]);

  const activeConv = userConvs.find((c) => c.id === selectedId) || userConvs[0] || null;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConv?.messages?.length]);

  if (!currentUser) {
    return (
      <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>
        <div className="empty-state">
          <div className="empty-state-icon">
            <MessageSquare size={36} color="var(--primary)" />
          </div>
          <h2 className="empty-state-title">Sign In to Access Your Inbox</h2>
          <p className="empty-state-text">
            Chat directly with freelancers and clients, share requirements, and send custom escrow offers.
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

  const getOtherParticipant = (conv) =>
    conv.participants.find((p) => p.toLowerCase() !== currentUser.username.toLowerCase()) ||
    conv.participants[0];

  const handleSend = (e) => {
    e.preventDefault();
    if (!activeConv || !msgInput.trim()) return;
    sendMessage(activeConv.id, msgInput);
    setMsgInput('');
  };

  const handleSendOffer = (e) => {
    e.preventDefault();
    if (!activeConv || !offerTitle.trim() || !offerPrice) return;
    sendMessage(activeConv.id, `I've sent you a custom Trust+ Escrow offer.`, {
      title: offerTitle.trim(),
      price: Number(offerPrice),
      delivery: offerDelivery
    });
    setOfferTitle('');
    setOfferPrice('4500');
    setOfferOpen(false);
  };

  const handleAcceptOffer = (convId, msgId) => {
    const res = acceptOffer(convId, msgId);
    if (res?.success) {
      navigate('orders');
    }
  };

  return (
    <div style={{ padding: '36px 0 72px', background: 'var(--bg-main)' }}>
      <div className="container">
        <div className="catalog-header" style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <h1 className="catalog-title">Messages & Custom Offers</h1>
              <p className="catalog-subtitle">
                Direct buyer–seller communication backed by Trust+ Escrow protection.
              </p>
            </div>
            <div className="badge badge-primary">
              <ShieldCheck size={15} />
              <span>Escrow Offer Ready</span>
            </div>
          </div>
        </div>

        {userConvs.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <MessageSquare size={36} />
            </div>
            <h3 className="empty-state-title">No conversations yet</h3>
            <p className="empty-state-text">
              Visit any gig or freelancer profile and click "Contact Seller" to start a conversation.
            </p>
            <button className="btn-primary" onClick={() => navigate('gigs')}>
              Explore Freelancers
            </button>
          </div>
        ) : (
          <div className="messages-layout">
            {/* Left Sidebar: Conversations List */}
            <div className="messages-sidebar">
              <div style={{ padding: '16px', borderBottom: '1px solid var(--border-light)', fontWeight: '700', color: 'var(--dark)' }}>
                Conversations ({userConvs.length})
              </div>
              <div style={{ overflowY: 'auto', flex: 1 }}>
                {userConvs.map((conv) => {
                  const other = getOtherParticipant(conv);
                  const lastMsg = conv.messages[conv.messages.length - 1];
                  const isActive = activeConv?.id === conv.id;

                  return (
                    <button
                      key={conv.id}
                      type="button"
                      onClick={() => setSelectedId(conv.id)}
                      className={`conv-list-item ${isActive ? 'active' : ''}`}
                    >
                      <img
                        src={`https://i.pravatar.cc/100?u=${other}`}
                        alt={other}
                        loading="lazy"
                        decoding="async"
                        style={{ width: 42, height: 42, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
                      />
                      <div style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontWeight: '700', fontSize: '0.92rem', color: 'var(--dark)' }}>
                            {other}
                          </span>
                          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                            {conv.updatedAt}
                          </span>
                        </div>
                        <div
                          style={{
                            fontSize: '0.8rem',
                            color: 'var(--text-muted)',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            marginTop: '2px'
                          }}
                        >
                          {lastMsg?.text || 'Custom Escrow Offer'}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Pane: Active Chat */}
            {activeConv && (
              <div className="messages-chat-pane">
                {/* Chat Header */}
                <div
                  style={{
                    padding: '16px 20px',
                    borderBottom: '1px solid var(--border-light)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px'
                  }}
                >
                  <div
                    style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
                    onClick={() => navigate('profile', { user: getOtherParticipant(activeConv) })}
                  >
                    <img
                      src={`https://i.pravatar.cc/100?u=${getOtherParticipant(activeConv)}`}
                      alt={getOtherParticipant(activeConv)}
                      loading="lazy"
                      decoding="async"
                      style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }}
                    />
                    <div>
                      <div style={{ fontWeight: '700', color: 'var(--dark)' }}>
                        {getOtherParticipant(activeConv)}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {activeConv.gigTitle}
                      </div>
                    </div>
                  </div>

                  {currentUser.isSeller && (
                    <button
                      type="button"
                      className="btn-outline"
                      style={{ padding: '7px 14px', fontSize: '0.82rem' }}
                      onClick={() => setOfferOpen(!offerOpen)}
                    >
                      <FilePlus2 size={15} />
                      <span>Send Custom Offer</span>
                    </button>
                  )}
                </div>

                {/* Custom Offer Composer */}
                {offerOpen && (
                  <form
                    onSubmit={handleSendOffer}
                    style={{
                      padding: '16px 20px',
                      background: 'var(--bg-subtle)',
                      borderBottom: '1px solid var(--border-light)',
                      display: 'grid',
                      gridTemplateColumns: '1.5fr 1fr 1fr auto',
                      gap: '10px',
                      alignItems: 'end'
                    }}
                  >
                    <div>
                      <label className="form-label" style={{ fontSize: '0.75rem' }}>Offer Scope</label>
                      <input
                        type="text"
                        required
                        className="form-input"
                        placeholder="e.g. Custom 5-page React UI"
                        value={offerTitle}
                        onChange={(e) => setOfferTitle(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="form-label" style={{ fontSize: '0.75rem' }}>Escrow Price (₹)</label>
                      <input
                        type="number"
                        required
                        min="500"
                        className="form-input"
                        value={offerPrice}
                        onChange={(e) => setOfferPrice(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="form-label" style={{ fontSize: '0.75rem' }}>Delivery</label>
                      <input
                        type="text"
                        required
                        className="form-input"
                        value={offerDelivery}
                        onChange={(e) => setOfferDelivery(e.target.value)}
                      />
                    </div>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button type="submit" className="btn-primary" style={{ padding: '10px 14px' }}>
                        Send
                      </button>
                      <button
                        type="button"
                        className="btn-outline"
                        style={{ padding: '10px' }}
                        onClick={() => setOfferOpen(false)}
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </form>
                )}

                {/* Messages Feed */}
                <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {activeConv.messages.map((m) => {
                    const isMine = m.sender.toLowerCase() === currentUser.username.toLowerCase();
                    const isSystem = m.sender === 'system';

                    if (isSystem) {
                      return (
                        <div
                          key={m.id}
                          style={{
                            alignSelf: 'center',
                            fontSize: '0.78rem',
                            color: 'var(--text-muted)',
                            background: 'var(--bg-subtle)',
                            padding: '6px 14px',
                            borderRadius: 'var(--radius-full)'
                          }}
                        >
                          {m.text}
                        </div>
                      );
                    }

                    return (
                      <div
                        key={m.id}
                        style={{
                          alignSelf: isMine ? 'flex-end' : 'flex-start',
                          maxWidth: '75%'
                        }}
                      >
                        <div
                          style={{
                            padding: '12px 16px',
                            borderRadius: 'var(--radius-md)',
                            background: isMine ? 'var(--primary)' : 'var(--bg-subtle)',
                            color: isMine ? '#ffffff' : 'var(--dark)',
                            fontSize: '0.9rem',
                            lineHeight: 1.5
                          }}
                        >
                          {m.text && <div>{m.text}</div>}

                          {m.offer && (
                            <div
                              style={{
                                marginTop: m.text ? '10px' : 0,
                                background: 'var(--bg-card)',
                                color: 'var(--dark)',
                                borderRadius: 'var(--radius-sm)',
                                padding: '14px',
                                border: '1px solid var(--border-light)'
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                                <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>
                                  <ShieldCheck size={12} /> Custom Escrow Offer
                                </span>
                                <strong style={{ color: 'var(--primary)', fontSize: '1rem' }}>
                                  {formatPrice(m.offer.price)}
                                </strong>
                              </div>
                              <div style={{ fontWeight: '700', marginBottom: '6px' }}>
                                {m.offer.title}
                              </div>
                              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '10px' }}>
                                <Clock size={13} /> Delivery in {m.offer.delivery}
                              </div>
                              {m.offer.status === 'accepted' ? (
                                <div style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                  <CheckCircle size={15} /> Accepted & Funded in Escrow
                                </div>
                              ) : isMine ? (
                                <div style={{ color: 'var(--text-muted)', fontWeight: '600', fontSize: '0.8rem' }}>
                                  Offer sent — awaiting buyer acceptance
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  className="btn-primary"
                                  style={{ width: '100%', padding: '8px', fontSize: '0.82rem' }}
                                  onClick={() => handleAcceptOffer(activeConv.id, m.id)}
                                >
                                  Accept & Fund Escrow
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                        <div
                          style={{
                            fontSize: '0.7rem',
                            color: 'var(--text-muted)',
                            marginTop: '4px',
                            textAlign: isMine ? 'right' : 'left'
                          }}
                        >
                          {m.sender} • {m.timestamp}
                        </div>
                      </div>
                    );
                  })}
                  <div ref={bottomRef} />
                </div>

                {/* Message Input */}
                <form
                  onSubmit={handleSend}
                  style={{
                    padding: '14px 20px',
                    borderTop: '1px solid var(--border-light)',
                    display: 'flex',
                    gap: '10px'
                  }}
                >
                  <input
                    type="text"
                    className="form-input"
                    placeholder={`Message ${getOtherParticipant(activeConv)}...`}
                    value={msgInput}
                    onChange={(e) => setMsgInput(e.target.value)}
                    style={{ flex: 1 }}
                  />
                  <button type="submit" className="btn-primary" style={{ padding: '10px 18px' }}>
                    <Send size={16} />
                    <span>Send</span>
                  </button>
                </form>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
