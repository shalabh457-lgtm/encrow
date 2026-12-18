import React, { useState, useEffect, Suspense, lazy } from 'react';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../data/mockData';

const CompareModal = lazy(() => import('../components/CompareModal'));
const OrderModal = lazy(() => import('../components/OrderModal'));
import {
  Star,
  Clock,
  RotateCcw,
  Check,
  ShieldCheck,
  ChevronRight,
  ChevronLeft,
  User,
  Heart,
  Share2,
  MessageSquare,
  Award,
  Globe,
  ChevronDown,
  Images,
  QrCode,
  Download,
  Copy,
  X
} from 'lucide-react';

export default function GigDetailPage({ routeParams, navigate }) {
  const {
    gigs,
    favorites,
    toggleFavorite,
    addToast,
    reviews,
    addReview,
    startOrGetConversation,
    currentUser
  } = useApp();

  const gigId = routeParams?.id;
  const gig = gigs.find((g) => g.id === gigId) || gigs[0];

  const [activePackageKey, setActivePackageKey] = useState('basic');
  const [compareModalOpen, setCompareModalOpen] = useState(false);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  useEffect(() => {
    setActiveImgIdx(0);
  }, [gig?.id]);

  if (!gig) {
    return (
      <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>
        <h2>Gig not found</h2>
        <button className="btn-primary" style={{ marginTop: '16px' }} onClick={() => navigate('gigs')}>
          Browse All Gigs
        </button>
      </div>
    );
  }

  const isFav = favorites.includes(gig.id);
  const rating = !isNaN(gig.totalStars / gig.starNumber)
    ? (gig.totalStars / gig.starNumber).toFixed(1)
    : '5.0';

  // Packages definition
  const basePrice = gig.price;
  const baseDelivery = gig.deliveryTime || '3 days';
  const baseRevisions = gig.revisions || 'Unlimited';

  const packages = gig.packages || {
    basic: {
      name: 'Basic',
      price: basePrice,
      delivery: baseDelivery,
      revisions: baseRevisions,
      desc: 'Standard starter package with essential deliverables and source files.'
    },
    standard: {
      name: 'Standard',
      price: Math.round(basePrice * 1.5),
      delivery: '4 days',
      revisions: 'Unlimited',
      desc: 'Most popular! Includes complete source assets, priority turnaround, and revisions.'
    },
    premium: {
      name: 'Premium',
      price: Math.round(basePrice * 2.5),
      delivery: '6 days',
      revisions: 'Unlimited',
      desc: 'Enterprise tier: complete commercial suite, VIP expedited turnaround, and 24/7 dedicated support.'
    }
  };

  const activePackage = packages[activePackageKey] || packages.basic;

  const shareUrl = `${window.location.origin}/gig-detail/${gig.id}`;
  const gigQrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=10&data=${encodeURIComponent(shareUrl)}`;

  const handleShare = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = shareUrl;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      addToast('Gig link copied to clipboard! 📋');
    } catch {
      addToast(`Copy this link: ${shareUrl}`, 'info');
    }
  };

  const handleDownloadQr = async () => {
    try {
      const res = await fetch(gigQrUrl);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `trustplus-gig-${gig.id}-qr.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      addToast('Gig QR code downloaded! 📥');
    } catch {
      window.open(gigQrUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleContactSeller = () => {
    const convId = startOrGetConversation(gig.username, { id: gig.id, title: gig.title });
    if (convId) navigate('messages', { id: convId });
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    const ok = addReview(gig.id, { rating: newRating, comment: newComment });
    if (ok) {
      setNewComment('');
      setNewRating(5);
    }
  };

  const gigReviews = reviews[gig.id] || [
    {
      id: 'default-1',
      author: 'Alex Robertson',
      country: 'United States',
      rating: 5,
      date: '2 weeks ago',
      comment:
        'Outstanding work! Exceeded all expectations. Communication was flawless and delivery was ahead of schedule. The escrow protection gave me total confidence.'
    }
  ];

  const faqs = [
    {
      q: 'How does Trust+ Escrow protect my payment?',
      a: 'When you place an order, your payment is held securely in Trust+ Escrow. Funds are only released to the freelancer after you inspect and approve the final deliverables.'
    },
    {
      q: 'What if I need changes after delivery?',
      a: 'You can click "Request Revision" right from your Orders & Escrow Vault. Funds stay safely locked until you are satisfied.'
    },
    {
      q: 'Can I request a custom quote or milestone plan?',
      a: 'Yes! Click "Contact Seller" to open a direct chat and receive a tailored Escrow Custom Offer.'
    }
  ];

  return (
    <div className="gig-detail-page">
      <div className="container">
        {/* Breadcrumb */}
        <div className="catalog-breadcrumb" style={{ marginBottom: '20px' }}>
          <a href="#" onClick={(e) => { e.preventDefault(); navigate('home'); }}>
            Home
          </a>
          <ChevronRight size={14} />
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              navigate('gigs', { cat: gig.cat });
            }}
          >
            {gig.cat}
          </a>
          <ChevronRight size={14} />
          <span style={{ color: 'var(--text-main)', fontWeight: '600', maxWidth: '320px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {gig.title}
          </span>
        </div>

        <div className="gig-detail-layout">
          {/* Main Left Content */}
          <div className="gig-detail-main">
            {/* Header info */}
            <div className="gig-detail-header">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span className="badge badge-primary">{gig.cat}</span>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    className="btn-outline"
                    style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                    onClick={handleShare}
                  >
                    <Share2 size={15} />
                    <span>Share</span>
                  </button>
                  <button
                    className="btn-outline"
                    style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                    onClick={() => setQrModalOpen(true)}
                    title="Show Scannable QR Code"
                  >
                    <QrCode size={15} />
                    <span>QR</span>
                  </button>
                  <button
                    className={`btn-outline ${isFav ? 'active' : ''}`}
                    style={{ padding: '6px 12px', fontSize: '0.8rem', color: isFav ? '#ef4444' : undefined }}
                    onClick={() => toggleFavorite(gig.id)}
                  >
                    <Heart size={15} fill={isFav ? '#ef4444' : 'none'} />
                    <span>{isFav ? 'Saved' : 'Save'}</span>
                  </button>
                </div>
              </div>

              <h1>{gig.title}</h1>

              <div className="gig-detail-author-row">
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
                  onClick={() => navigate('profile', { user: gig.username })}
                >
                  <img
                    src={gig.userImg || `https://i.pravatar.cc/150?u=${gig.username}`}
                    alt={gig.username}
                    loading="lazy"
                    decoding="async"
                    style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div>
                    <div style={{ fontWeight: '700', fontSize: '0.95rem', color: 'var(--dark)' }}>
                      {gig.username}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {gig.rate || 'Top Rated Seller'}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.95rem', fontWeight: '700', color: 'var(--rating-color)' }}>
                  <Star size={16} fill="#f59e0b" color="#f59e0b" />
                  <span>{rating}</span>
                  <span style={{ color: 'var(--text-muted)', fontWeight: '400', fontSize: '0.85rem' }}>
                    ({gig.starNumber || 45} reviews)
                  </span>
                </div>

                <div className="badge badge-blue">
                  <Award size={13} />
                  <span>Verified Escrow Vendor</span>
                </div>
              </div>
            </div>

            {/* Multi-Image Gallery Showcase */}
            {(() => {
              const galleryImages =
                gig.gallery && gig.gallery.length > 0
                  ? gig.gallery
                  : [gig.img || gig.cover].filter(Boolean);
              const safeIdx = Math.min(activeImgIdx, Math.max(0, galleryImages.length - 1));
              const hasMultiple = galleryImages.length > 1;

              return (
                <div className="gig-gallery-wrapper">
                  <div className="gig-gallery-main">
                    <img
                      src={galleryImages[safeIdx]}
                      alt={`${gig.title} preview ${safeIdx + 1}`}
                      className="gig-main-cover"
                      decoding="async"
                    />
                    {hasMultiple && (
                      <>
                        <button
                          type="button"
                          className="gig-gallery-nav-btn prev"
                          onClick={() =>
                            setActiveImgIdx((prev) =>
                              prev === 0 ? galleryImages.length - 1 : prev - 1
                            )
                          }
                          aria-label="Previous image"
                        >
                          <ChevronLeft size={20} />
                        </button>
                        <button
                          type="button"
                          className="gig-gallery-nav-btn next"
                          onClick={() =>
                            setActiveImgIdx((prev) =>
                              prev === galleryImages.length - 1 ? 0 : prev + 1
                            )
                          }
                          aria-label="Next image"
                        >
                          <ChevronRight size={20} />
                        </button>
                        <div className="gig-gallery-counter">
                          <Images size={13} />
                          <span>
                            {safeIdx + 1} / {galleryImages.length}
                          </span>
                        </div>
                      </>
                    )}
                  </div>

                  {hasMultiple && (
                    <div className="gig-gallery-thumbs">
                      {galleryImages.map((src, idx) => (
                        <button
                          key={`${src.slice(0, 24)}-${idx}`}
                          type="button"
                          className={`gig-gallery-thumb ${idx === safeIdx ? 'active' : ''}`}
                          onClick={() => setActiveImgIdx(idx)}
                        >
                          <img src={src} alt={`Thumbnail ${idx + 1}`} loading="lazy" decoding="async" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })()}

            {/* About This Gig */}
            <div className="gig-detail-section">
              <h3 className="gig-section-title">About This Gig</h3>
              <div className="gig-desc-body">
                <p style={{ marginBottom: '16px' }}>
                  {gig.fullDesc || gig.description}
                </p>
                <h4 style={{ fontWeight: '700', color: 'var(--dark)', margin: '16px 0 8px' }}>
                  What you will receive:
                </h4>
                <ul style={{ paddingLeft: '20px', lineHeight: 1.8 }}>
                  <li>Custom, bespoke design tailored directly to your brand voice</li>
                  <li>Full commercial use license & ownership rights</li>
                  <li>Ready-to-use production files & editable source files</li>
                  <li>Fast turnaround with prompt communication and milestone updates</li>
                  <li>Protected by Trust+ multi-signature escrow protocol</li>
                </ul>
              </div>
            </div>

            {/* About The Seller Card */}
            <div className="gig-detail-section">
              <h3 className="gig-section-title">About The Seller</h3>
              <div className="seller-profile-card">
                <img
                  src={gig.userImg || `https://i.pravatar.cc/150?u=${gig.username}`}
                  alt={gig.username}
                  className="seller-avatar-large"
                  loading="lazy"
                  decoding="async"
                />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                    <h4 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--dark)' }}>
                      {gig.username}
                    </h4>
                    <span className="badge badge-gold">{gig.rate || 'Top Rated'}</span>
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: '8px 0 16px', lineHeight: 1.5 }}>
                    Professional digital creator with 6+ years of verified industry experience delivering premium creative and technical solutions.
                  </p>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <button
                      className="btn-outline"
                      onClick={() => navigate('profile', { user: gig.username })}
                    >
                      <User size={15} />
                      <span>View Full Profile & Gigs</span>
                    </button>
                    <button
                      className="btn-primary"
                      onClick={handleContactSeller}
                    >
                      <MessageSquare size={15} />
                      <span>Contact Seller</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Seller stats */}
              <div className="seller-stats-grid">
                <div className="seller-stat-item">
                  <div className="seller-stat-label">From</div>
                  <div className="seller-stat-value">{gig.country || 'India'}</div>
                </div>
                <div className="seller-stat-item">
                  <div className="seller-stat-label">Member Since</div>
                  <div className="seller-stat-value">Nov 2021</div>
                </div>
                <div className="seller-stat-item">
                  <div className="seller-stat-label">Avg. Response Time</div>
                  <div className="seller-stat-value">1 hour</div>
                </div>
                <div className="seller-stat-item">
                  <div className="seller-stat-label">Languages</div>
                  <div className="seller-stat-value">English, Hindi</div>
                </div>
              </div>
            </div>

            {/* FAQ Accordion */}
            <div className="gig-detail-section">
              <h3 className="gig-section-title">Frequently Asked Questions</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {faqs.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      border: '1px solid var(--border-light)',
                      borderRadius: 'var(--radius-md)',
                      overflow: 'hidden'
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(openFaqIdx === idx ? -1 : idx)}
                      style={{
                        width: '100%',
                        padding: '14px 16px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontWeight: '700',
                        fontSize: '0.92rem',
                        color: 'var(--dark)',
                        textAlign: 'left',
                        background: 'var(--bg-subtle)'
                      }}
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        size={16}
                        style={{
                          transform: openFaqIdx === idx ? 'rotate(180deg)' : 'none',
                          transition: 'transform 0.2s'
                        }}
                      />
                    </button>
                    {openFaqIdx === idx && (
                      <div style={{ padding: '14px 16px', fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                        {item.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews Section */}
            <div className="gig-detail-section">
              <h3 className="gig-section-title">Client Reviews ({gigReviews.length})</h3>

              {/* Add Review Form */}
              <form
                onSubmit={handleSubmitReview}
                style={{
                  background: 'var(--bg-subtle)',
                  padding: '18px',
                  borderRadius: 'var(--radius-md)',
                  marginBottom: '24px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px', flexWrap: 'wrap', gap: '8px' }}>
                  <span style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--dark)' }}>
                    {currentUser ? `Write a review as ${currentUser.username}` : 'Sign in to leave a review'}
                  </span>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button key={star} type="button" onClick={() => setNewRating(star)}>
                        <Star
                          size={18}
                          fill={star <= newRating ? '#f59e0b' : 'none'}
                          color={star <= newRating ? '#f59e0b' : '#cbd5e1'}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  rows={2}
                  className="form-textarea"
                  placeholder="Share your experience with this freelancer..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  style={{ marginBottom: '10px' }}
                />
                <button type="submit" className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
                  Post Review
                </button>
              </form>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {gigReviews.map((rev, idx) => (
                  <div
                    key={rev.id || idx}
                    style={{
                      paddingBottom: '20px',
                      borderBottom: idx < gigReviews.length - 1 ? '1px solid var(--border-light)' : 'none'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div className="user-avatar-placeholder" style={{ width: 32, height: 32, fontSize: '0.8rem' }}>
                          {(rev.author || rev.name || 'U')[0].toUpperCase()}
                        </div>
                        <div>
                          <div style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--dark)' }}>
                            {rev.author || rev.name}
                          </div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            {rev.country} • {rev.date}
                          </div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '2px' }}>
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} size={14} fill="#f59e0b" color="#f59e0b" />
                        ))}
                      </div>
                    </div>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                      "{rev.comment}"
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Sidebar Right */}
          <div className="gig-order-sidebar">
            <div className="order-box">
              {/* Package selector tabs */}
              <div className="package-tabs">
                {['basic', 'standard', 'premium'].map((pkgKey) => (
                  <button
                    key={pkgKey}
                    className={`package-tab-btn ${activePackageKey === pkgKey ? 'active' : ''}`}
                    onClick={() => setActivePackageKey(pkgKey)}
                  >
                    {packages[pkgKey].name}
                  </button>
                ))}
              </div>

              <div className="order-box-body">
                <div className="order-price-row">
                  <div className="order-price-title">{activePackage.name} Package</div>
                  <div className="order-price-amount">{formatPrice(activePackage.price)}</div>
                </div>

                <p className="order-pkg-desc">{activePackage.desc}</p>

                <div className="order-meta-info">
                  <span>
                    <Clock size={16} color="var(--primary)" />
                    {activePackage.delivery} Delivery
                  </span>
                  <span>
                    <RotateCcw size={16} color="var(--primary)" />
                    {activePackage.revisions} Revisions
                  </span>
                </div>

                <ul className="order-features-list">
                  <li>
                    <Check size={16} />
                    <span>Commercial Use License</span>
                  </li>
                  <li>
                    <Check size={16} />
                    <span>High Resolution Source Files</span>
                  </li>
                  <li>
                    <Check size={16} />
                    <span>100% Milestone Escrow Protection</span>
                  </li>
                </ul>

                <button
                  className="btn-order-now"
                  onClick={() => setOrderModalOpen(true)}
                >
                  <ShieldCheck size={18} />
                  <span>Order Now ({formatPrice(activePackage.price)})</span>
                </button>

                <button
                  className="btn-compare-packages"
                  onClick={() => setCompareModalOpen(true)}
                >
                  Compare Packages
                </button>
              </div>
            </div>

            {/* Escrow Guarantee Highlight */}
            <div className="escrow-guarantee-card">
              <ShieldCheck size={24} />
              <div>
                <div className="escrow-guarantee-title">Trust+ Escrow Protection</div>
                <div className="escrow-guarantee-text">
                  Your funds are secured until you inspect and approve the completed work. 100% money-back guarantee if deliverables are not fulfilled.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Share Gig QR Code Modal */}
      {qrModalOpen && (
        <div className="modal-overlay" onClick={() => setQrModalOpen(false)}>
          <div className="modal-card" style={{ maxWidth: '400px', textAlign: 'center' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">
                <QrCode size={20} color="var(--primary)" />
                <span>Share Gig via QR</span>
              </h2>
              <button className="modal-close-btn" onClick={() => setQrModalOpen(false)}>
                <X size={20} />
              </button>
            </div>

            <div
              style={{
                background: '#ffffff',
                padding: '16px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-light)',
                display: 'inline-block',
                margin: '8px auto 16px'
              }}
            >
              <img
                src={gigQrUrl}
                alt={`QR code for ${gig.title}`}
                width={210}
                height={210}
                style={{ display: 'block', borderRadius: '6px' }}
              />
            </div>

            <div style={{ fontWeight: '700', fontSize: '0.95rem', color: 'var(--dark)', marginBottom: '4px' }}>
              {gig.title}
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '18px' }}>
              by <strong>{gig.username}</strong> • Starting at <strong>{formatPrice(gig.price)}</strong>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                type="button"
                className="btn-outline"
                style={{ flex: 1, justifyContent: 'center' }}
                onClick={handleShare}
              >
                <Copy size={15} />
                <span>Copy Link</span>
              </button>
              <button
                type="button"
                className="btn-primary"
                style={{ flex: 1, justifyContent: 'center' }}
                onClick={handleDownloadQr}
              >
                <Download size={15} />
                <span>Download PNG</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      <Suspense fallback={null}>
        {compareModalOpen && (
          <CompareModal
            isOpen={compareModalOpen}
            onClose={() => setCompareModalOpen(false)}
            gig={gig}
            onSelectPackage={(pkgKey) => setActivePackageKey(pkgKey)}
          />
        )}

        {orderModalOpen && (
          <OrderModal
            isOpen={orderModalOpen}
            onClose={() => setOrderModalOpen(false)}
            gig={gig}
            packageType={activePackage.name}
            packageInfo={activePackage}
            onSuccess={() => navigate('orders')}
          />
        )}
      </Suspense>
    </div>
  );
}
