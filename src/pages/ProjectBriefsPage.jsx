import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES, formatPrice } from '../data/mockData';
import {
  FileText,
  PlusCircle,
  ShieldCheck,
  Clock,
  IndianRupee,
  Send,
  CheckCircle,
  X,
  Users,
  Layers,
  Sparkles
} from 'lucide-react';

export default function ProjectBriefsPage({ navigate }) {
  const {
    currentUser,
    projectBriefs,
    addBrief,
    submitProposal,
    acceptProposal,
    setAuthModalOpen,
    setAuthMode
  } = useApp();

  const [statusTab, setStatusTab] = useState('all'); // 'all' | 'open' | 'awarded' | 'mine'
  const [catFilter, setCatFilter] = useState('');
  const [postOpen, setPostOpen] = useState(false);

  // New Brief Form
  const [briefTitle, setBriefTitle] = useState('');
  const [briefCat, setBriefCat] = useState(CATEGORIES[0]);
  const [briefBudget, setBriefBudget] = useState('12000');
  const [briefDelivery, setBriefDelivery] = useState('7 days');
  const [briefDesc, setBriefDesc] = useState('');

  // Proposal Modal State
  const [proposalBrief, setProposalBrief] = useState(null);
  const [propPrice, setPropPrice] = useState('');
  const [propDelivery, setPropDelivery] = useState('5 days');
  const [propMessage, setPropMessage] = useState('');
  const [propMilestones, setPropMilestones] = useState(true);

  const [expandedBriefId, setExpandedBriefId] = useState(projectBriefs[0]?.id || null);

  const filteredBriefs = projectBriefs.filter((b) => {
    if (catFilter && b.cat !== catFilter) return false;
    if (statusTab === 'open') return b.status === 'Open';
    if (statusTab === 'awarded') return b.status === 'Awarded';
    if (statusTab === 'mine') {
      return (
        currentUser &&
        b.buyerUsername?.toLowerCase() === currentUser.username?.toLowerCase()
      );
    }
    return true;
  });

  const handleOpenPostModal = () => {
    if (!currentUser) {
      setAuthMode('login');
      setAuthModalOpen(true);
      return;
    }
    setPostOpen(true);
  };

  const handleCreateBrief = (e) => {
    e.preventDefault();
    if (!briefTitle.trim() || !briefBudget || !briefDesc.trim()) return;
    const created = addBrief({
      title: briefTitle,
      cat: briefCat,
      budget: briefBudget,
      deliveryTime: briefDelivery,
      description: briefDesc
    });
    if (created) {
      setBriefTitle('');
      setBriefBudget('12000');
      setBriefDelivery('7 days');
      setBriefDesc('');
      setPostOpen(false);
      setExpandedBriefId(created.id);
    }
  };

  const openProposalForm = (brief) => {
    if (!currentUser) {
      setAuthMode('login');
      setAuthModalOpen(true);
      return;
    }
    setProposalBrief(brief);
    setPropPrice(String(brief.budget || 10000));
    setPropDelivery(brief.deliveryTime || '5 days');
    setPropMessage('');
    setPropMilestones(true);
  };

  const handleSendProposal = (e) => {
    e.preventDefault();
    if (!proposalBrief || !propPrice || !propMessage.trim()) return;
    const ok = submitProposal(proposalBrief.id, {
      price: propPrice,
      deliveryTime: propDelivery,
      message: propMessage,
      useMilestones: propMilestones
    });
    if (ok) {
      setExpandedBriefId(proposalBrief.id);
      setProposalBrief(null);
    }
  };

  const handleAcceptProposal = (briefId, proposalId) => {
    const res = acceptProposal(briefId, proposalId);
    if (res?.success) {
      navigate('orders');
    }
  };

  return (
    <div style={{ padding: '40px 0 80px', background: 'var(--bg-main)' }}>
      <div className="container">
        {/* Header */}
        <div className="catalog-header" style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <div className="badge badge-primary" style={{ marginBottom: '10px' }}>
                <Sparkles size={13} />
                <span>CUSTOM BUYER REQUESTS</span>
              </div>
              <h1 className="catalog-title">Project Briefs & Proposals</h1>
              <p className="catalog-subtitle">
                Post your project requirements and receive custom escrow-backed proposals from verified freelancers.
              </p>
            </div>

            <button className="btn-primary" onClick={handleOpenPostModal}>
              <PlusCircle size={18} />
              <span>Post a Project Brief</span>
            </button>
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="catalog-toolbar" style={{ marginBottom: '24px' }}>
          <div className="order-tabs-nav" style={{ margin: 0, borderBottom: 'none', paddingBottom: 0 }}>
            <button
              className={`order-tab-pill ${statusTab === 'all' ? 'active' : ''}`}
              onClick={() => setStatusTab('all')}
            >
              All Briefs ({projectBriefs.length})
            </button>
            <button
              className={`order-tab-pill ${statusTab === 'open' ? 'active' : ''}`}
              onClick={() => setStatusTab('open')}
            >
              Open ({projectBriefs.filter((b) => b.status === 'Open').length})
            </button>
            <button
              className={`order-tab-pill ${statusTab === 'awarded' ? 'active' : ''}`}
              onClick={() => setStatusTab('awarded')}
            >
              Awarded ({projectBriefs.filter((b) => b.status === 'Awarded').length})
            </button>
            {currentUser && (
              <button
                className={`order-tab-pill ${statusTab === 'mine' ? 'active' : ''}`}
                onClick={() => setStatusTab('mine')}
              >
                My Briefs (
                {
                  projectBriefs.filter(
                    (b) => b.buyerUsername?.toLowerCase() === currentUser.username?.toLowerCase()
                  ).length
                }
                )
              </button>
            )}
          </div>

          <select
            className="sort-select"
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value)}
          >
            <option value="">All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Briefs List */}
        {filteredBriefs.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {filteredBriefs.map((brief) => {
              const isOwner =
                currentUser &&
                brief.buyerUsername?.toLowerCase() === currentUser.username?.toLowerCase();
              const isOpen = brief.status === 'Open';
              const isExpanded = expandedBriefId === brief.id;
              const proposals = brief.proposals || [];

              return (
                <div key={brief.id} className="brief-card">
                  <div className="brief-card-top">
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: '800', color: 'var(--text-muted)' }}>
                          {brief.id}
                        </span>
                        <span className="badge badge-blue">{brief.cat}</span>
                        <span className={`badge ${isOpen ? 'badge-primary' : 'badge-gold'}`}>
                          {isOpen ? 'Open for Proposals' : `Awarded to ${brief.awardedTo || 'Seller'}`}
                        </span>
                      </div>

                      <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--dark)', marginBottom: '6px' }}>
                        {brief.title}
                      </h3>

                      <p style={{ fontSize: '0.92rem', color: 'var(--text-body)', lineHeight: 1.6, marginBottom: '12px' }}>
                        {brief.description}
                      </p>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        <span>
                          Posted by <strong style={{ color: 'var(--dark)' }}>{brief.buyerUsername}</strong>
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <Clock size={14} color="var(--primary)" />
                          Timeline: <strong style={{ color: 'var(--dark)' }}>{brief.deliveryTime}</strong>
                        </span>
                        <span>Date: {brief.createdAt}</span>
                      </div>
                    </div>

                    <div className="brief-budget-box">
                      <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: '700', color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
                        Target Budget
                      </div>
                      <div style={{ fontSize: '1.45rem', fontWeight: '800', fontFamily: 'var(--font-display)', color: 'var(--dark)', margin: '2px 0 10px' }}>
                        {formatPrice(brief.budget)}
                      </div>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                        <button
                          type="button"
                          className="btn-outline"
                          style={{ padding: '7px 14px', fontSize: '0.8rem' }}
                          onClick={() => setExpandedBriefId(isExpanded ? null : brief.id)}
                        >
                          <Users size={14} />
                          <span>Proposals ({proposals.length})</span>
                        </button>
                        {isOpen && !isOwner && (
                          <button
                            type="button"
                            className="btn-primary"
                            style={{ padding: '7px 14px', fontSize: '0.8rem' }}
                            onClick={() => openProposalForm(brief)}
                          >
                            <Send size={14} />
                            <span>Submit Proposal</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Proposals Drawer */}
                  {isExpanded && (
                    <div className="brief-proposals-section">
                      <div style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--dark)', marginBottom: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span>Freelancer Proposals ({proposals.length})</span>
                        {isOwner && isOpen && (
                          <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: '500' }}>
                            Accepting a proposal locks funds in Trust+ Escrow
                          </span>
                        )}
                      </div>

                      {proposals.length > 0 ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                          {proposals.map((prop) => (
                            <div key={prop.id} className="proposal-card">
                              <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '6px' }}>
                                  <strong
                                    style={{ color: 'var(--dark)', cursor: 'pointer' }}
                                    onClick={() => navigate('profile', { user: prop.sellerUsername })}
                                  >
                                    {prop.sellerUsername}
                                  </strong>
                                  <span className="badge badge-primary" style={{ fontSize: '0.72rem' }}>
                                    {formatPrice(prop.price)}
                                  </span>
                                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                                    Delivery: {prop.deliveryTime}
                                  </span>
                                  {prop.useMilestones && (
                                    <span className="badge badge-purple" style={{ fontSize: '0.7rem' }}>
                                      <Layers size={11} /> 3-Stage Milestone Escrow
                                    </span>
                                  )}
                                </div>
                                <p style={{ fontSize: '0.86rem', color: 'var(--text-body)', lineHeight: 1.5 }}>
                                  {prop.message}
                                </p>
                              </div>

                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                {prop.status === 'accepted' ? (
                                  <span style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                    <CheckCircle size={15} /> Accepted & Funded
                                  </span>
                                ) : isOpen && isOwner ? (
                                  <button
                                    type="button"
                                    className="btn-primary"
                                    style={{ padding: '8px 16px', fontSize: '0.82rem', whiteSpace: 'nowrap' }}
                                    onClick={() => handleAcceptProposal(brief.id, prop.id)}
                                  >
                                    <ShieldCheck size={15} />
                                    <span>Accept & Fund Escrow</span>
                                  </button>
                                ) : (
                                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                                    {prop.createdAt}
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', padding: '12px 0' }}>
                          No proposals submitted yet. {isOwner ? 'Check back soon!' : 'Be the first freelancer to submit an escrow proposal.'}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">
              <FileText size={36} />
            </div>
            <h3 className="empty-state-title">No project briefs found</h3>
            <p className="empty-state-text">
              Post a new project brief so skilled freelancers can send you custom escrow proposals.
            </p>
            <button className="btn-primary" onClick={handleOpenPostModal}>
              <PlusCircle size={16} />
              <span>Post Your First Brief</span>
            </button>
          </div>
        )}
      </div>

      {/* Post a Project Brief Modal */}
      {postOpen && (
        <div className="modal-overlay" onClick={() => setPostOpen(false)}>
          <div className="modal-card" style={{ maxWidth: '560px' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">
                <FileText size={22} color="var(--primary)" />
                <span>Post a Project Brief</span>
              </h2>
              <button className="modal-close-btn" onClick={() => setPostOpen(false)}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateBrief}>
              <div className="form-group">
                <label className="form-label">Project Title</label>
                <input
                  type="text"
                  required
                  className="form-input"
                  placeholder="e.g. Build an E-Commerce Store with React & Escrow Checkout"
                  value={briefTitle}
                  onChange={(e) => setBriefTitle(e.target.value)}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select
                    className="form-select"
                    value={briefCat}
                    onChange={(e) => setBriefCat(e.target.value)}
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Target Budget (₹)</label>
                  <input
                    type="number"
                    required
                    min="500"
                    className="form-input"
                    value={briefBudget}
                    onChange={(e) => setBriefBudget(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Expected Delivery Timeline</label>
                <select
                  className="form-select"
                  value={briefDelivery}
                  onChange={(e) => setBriefDelivery(e.target.value)}
                >
                  <option value="2 days">2 days (Urgent)</option>
                  <option value="5 days">5 days</option>
                  <option value="7 days">7 days (1 week)</option>
                  <option value="14 days">14 days (2 weeks)</option>
                  <option value="30 days">30 days (1 month)</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Detailed Requirements</label>
                <textarea
                  rows={4}
                  required
                  className="form-textarea"
                  placeholder="Describe deliverables, tech stack, design style, and milestone expectations..."
                  value={briefDesc}
                  onChange={(e) => setBriefDesc(e.target.value)}
                />
              </div>

              <button type="submit" className="btn-submit">
                <Sparkles size={17} />
                <span>Publish Project Brief</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Submit Proposal Modal */}
      {proposalBrief && (
        <div className="modal-overlay" onClick={() => setProposalBrief(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">
                <Send size={20} color="var(--primary)" />
                <span>Submit Escrow Proposal</span>
              </h2>
              <button className="modal-close-btn" onClick={() => setProposalBrief(null)}>
                <X size={20} />
              </button>
            </div>

            <div style={{ background: 'var(--bg-subtle)', padding: '12px 14px', borderRadius: 'var(--radius-md)', marginBottom: '18px', fontSize: '0.85rem' }}>
              <div style={{ fontWeight: '700', color: 'var(--dark)' }}>{proposalBrief.title}</div>
              <div style={{ color: 'var(--text-muted)', marginTop: '2px' }}>
                Client Budget: {formatPrice(proposalBrief.budget)} • Timeline: {proposalBrief.deliveryTime}
              </div>
            </div>

            <form onSubmit={handleSendProposal}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <div className="form-group">
                  <label className="form-label">Your Quote (₹)</label>
                  <input
                    type="number"
                    required
                    min="500"
                    className="form-input"
                    value={propPrice}
                    onChange={(e) => setPropPrice(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Delivery Time</label>
                  <input
                    type="text"
                    required
                    className="form-input"
                    value={propDelivery}
                    onChange={(e) => setPropDelivery(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Your Pitch & Approach</label>
                <textarea
                  rows={4}
                  required
                  className="form-textarea"
                  placeholder="Explain your relevant experience, deliverables, and why you're the best fit..."
                  value={propMessage}
                  onChange={(e) => setPropMessage(e.target.value)}
                />
              </div>

              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  background: 'var(--bg-subtle)',
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-md)',
                  marginBottom: '20px',
                  cursor: 'pointer',
                  fontSize: '0.86rem',
                  color: 'var(--dark)',
                  fontWeight: '600'
                }}
              >
                <input
                  type="checkbox"
                  checked={propMilestones}
                  onChange={(e) => setPropMilestones(e.target.checked)}
                  style={{ width: 17, height: 17, accentColor: 'var(--primary)' }}
                />
                <span>Use 3-Stage Milestone Escrow (30% / 40% / 30%)</span>
              </label>

              <button type="submit" className="btn-submit">
                Send Proposal to {proposalBrief.buyerUsername}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
