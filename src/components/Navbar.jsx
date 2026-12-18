import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import {
  Search,
  Wallet,
  Heart,
  ShoppingBag,
  PlusCircle,
  Briefcase,
  LogOut,
  User,
  ShieldCheck,
  ChevronDown,
  Menu,
  X,
  Sparkles,
  Bell,
  MessageSquare,
  Moon,
  Sun
} from 'lucide-react';

export default function Navbar({ currentRoute, navigate, isHero = false }) {
  const {
    currentUser,
    logout,
    favorites,
    orders,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    darkMode,
    toggleDarkMode,
    currency,
    setCurrency,
    ratesStatus,
    ratesDate,
    formatPrice,
    setWalletModalOpen,
    setAuthModalOpen,
    setAuthMode,
    quickDemoLogin,
    searchQuery,
    setSearchQuery
  } = useApp();

  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);
  const notifRef = useRef(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const userOrders = currentUser
    ? orders.filter(
        (o) =>
          o.buyerUsername?.toLowerCase() === currentUser.username?.toLowerCase() ||
          o.sellerUsername?.toLowerCase() === currentUser.username?.toLowerCase() ||
          currentUser.username === 'demo_buyer' ||
          currentUser.username === 'demo_seller'
      )
    : [];

  const [localSearch, setLocalSearch] = useState(searchQuery || '');

  // Keep local search input synchronized with global search query
  useEffect(() => {
    setLocalSearch(searchQuery || '');
  }, [searchQuery]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const query = localSearch.trim();
    setSearchQuery(query);
    setMobileMenuOpen(false);
    navigate('gigs', query ? { search: query } : {});
  };

  const handleMobileNav = (route, params = {}) => {
    setMobileMenuOpen(false);
    navigate(route, params);
  };

  const isTransparent = isHero && !scrolled;

  return (
    <header className={`navbar-wrapper ${isHero ? 'transparent-hero' : ''} ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="navbar-main">
          {/* Left: Brand & Mobile Menu */}
          <div className="nav-left">
            <button
              type="button"
              className="nav-link-btn mobile-menu-toggle"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleMobileNav('home');
              }}
              className="brand-logo"
            >
              <span>Trust+</span>
              <span className="dot">.</span>
            </a>

            <div className="brand-escrow-badge" title="All payments secured by Trust+ Escrow">
              <ShieldCheck size={13} />
              <span>Escrow Protected</span>
            </div>
          </div>

          {/* Center: Search (Visible on non-hero or when scrolled) */}
          {(!isHero || scrolled) && (
            <form onSubmit={handleSearchSubmit} className="navbar-search-compact">
              <input
                type="text"
                placeholder="Search gigs, services, skills..."
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
              />
              <button type="submit">
                <Search size={16} />
              </button>
            </form>
          )}

          {/* Right Actions */}
          <div className="nav-right">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigate('gigs');
              }}
              className="nav-link-btn nav-desktop-only"
            >
              Explore Gigs
            </a>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigate('briefs');
              }}
              className="nav-link-btn nav-desktop-only"
            >
              Project Briefs
            </a>

            {/* Live Currency Selector (Frankfurter REST API) */}
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              aria-label="Select display currency"
              title={
                ratesStatus === 'live'
                  ? `Live exchange rates via Frankfurter API (${ratesDate})`
                  : 'Display currency (fallback rates)'
              }
              style={{
                padding: '6px 10px',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--border-light)',
                background: 'var(--bg-card)',
                color: 'var(--dark)',
                fontSize: '0.78rem',
                fontWeight: '700',
                cursor: 'pointer'
              }}
            >
              <option value="INR">₹ INR</option>
              <option value="USD">$ USD</option>
              <option value="EUR">€ EUR</option>
              <option value="GBP">£ GBP</option>
            </select>

            {/* Dark Mode Toggle */}
            <button
              className="theme-toggle-btn"
              onClick={toggleDarkMode}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            {currentUser ? (
              <>
                {/* Wallet Balance Pill */}
                <div
                  className="wallet-pill nav-desktop-only"
                  onClick={() => setWalletModalOpen(true)}
                  title="Wallet, Withdrawals & Ledger"
                >
                  <Wallet size={16} />
                  <span>{formatPrice(currentUser.walletBalance || 0)}</span>
                  <span className="add-icon">+</span>
                </div>

                {/* Messages Shortcut */}
                <button
                  className="nav-link-btn nav-desktop-only"
                  onClick={() => navigate('messages')}
                  title="Messages & Custom Offers"
                >
                  <MessageSquare size={18} />
                </button>

                {/* Notifications Bell */}
                <div className="user-menu-wrapper" ref={notifRef}>
                  <button
                    className="nav-link-btn"
                    onClick={() => setNotifOpen(!notifOpen)}
                    title="Notifications"
                    style={{ position: 'relative' }}
                  >
                    <Bell size={18} />
                    {unreadCount > 0 && (
                      <span
                        style={{
                          position: 'absolute',
                          top: 4,
                          right: 4,
                          background: '#ef4444',
                          color: 'white',
                          fontSize: '0.62rem',
                          fontWeight: '800',
                          width: 16,
                          height: 16,
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        {unreadCount}
                      </span>
                    )}
                  </button>

                  {notifOpen && (
                    <div className="dropdown-menu notif-dropdown">
                      <div
                        style={{
                          padding: '10px 14px',
                          borderBottom: '1px solid var(--border-light)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center'
                        }}
                      >
                        <strong style={{ fontSize: '0.88rem', color: 'var(--dark)' }}>
                          Notifications
                        </strong>
                        {unreadCount > 0 && (
                          <button
                            type="button"
                            onClick={markAllNotificationsRead}
                            style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: '700' }}
                          >
                            Mark all read
                          </button>
                        )}
                      </div>
                      <div style={{ maxHeight: '280px', overflowY: 'auto' }}>
                        {notifications.length > 0 ? (
                          notifications.map((n) => (
                            <div
                              key={n.id}
                              onClick={() => {
                                markNotificationRead(n.id);
                                setNotifOpen(false);
                                if (n.route) navigate(n.route);
                              }}
                              style={{
                                padding: '10px 14px',
                                borderBottom: '1px solid var(--border-subtle)',
                                cursor: 'pointer',
                                background: n.read ? 'transparent' : 'var(--primary-light)'
                              }}
                            >
                              <div style={{ fontWeight: '700', fontSize: '0.82rem', color: 'var(--dark)' }}>
                                {n.title}
                              </div>
                              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                                {n.message}
                              </div>
                              <div style={{ fontSize: '0.7rem', color: 'var(--text-light)', marginTop: '4px' }}>
                                {n.time}
                              </div>
                            </div>
                          ))
                        ) : (
                          <div style={{ padding: '20px', textAlign: 'center', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                            You're all caught up!
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Orders Shortcut */}
                <button
                  className="nav-link-btn"
                  onClick={() => navigate('orders')}
                  title="My Orders & Escrow"
                  style={{ position: 'relative' }}
                >
                  <ShoppingBag size={18} />
                  {userOrders.length > 0 && (
                    <span
                      style={{
                        position: 'absolute',
                        top: 4,
                        right: 4,
                        background: 'var(--primary)',
                        color: 'white',
                        fontSize: '0.65rem',
                        fontWeight: '800',
                        width: 16,
                        height: 16,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      {userOrders.length}
                    </span>
                  )}
                </button>

                {/* Favorites Shortcut */}
                <button
                  className="nav-link-btn nav-desktop-only"
                  onClick={() => navigate('gigs', { favOnly: true })}
                  title="Saved Favorites"
                  style={{ position: 'relative' }}
                >
                  <Heart
                    size={18}
                    fill={favorites.length > 0 ? '#ef4444' : 'none'}
                    color={favorites.length > 0 ? '#ef4444' : 'currentColor'}
                  />
                  {favorites.length > 0 && (
                    <span
                      style={{
                        position: 'absolute',
                        top: 4,
                        right: 4,
                        background: '#ef4444',
                        color: 'white',
                        fontSize: '0.65rem',
                        fontWeight: '800',
                        width: 16,
                        height: 16,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      {favorites.length}
                    </span>
                  )}
                </button>

                {/* User Dropdown */}
                <div className="user-menu-wrapper" ref={dropdownRef}>
                  <button
                    className="user-avatar-btn"
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                  >
                    <div className="user-avatar-placeholder">
                      {currentUser.username?.[0]?.toUpperCase() || 'U'}
                    </div>
                    <span className="user-name-text">{currentUser.username}</span>
                    <ChevronDown size={14} color="var(--text-muted)" />
                  </button>

                  {dropdownOpen && (
                    <div className="dropdown-menu">
                      <div style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-light)' }}>
                        <div style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--dark)' }}>
                          {currentUser.username}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {currentUser.isSeller ? '🌟 Verified Seller' : 'Client Account'}
                        </div>
                      </div>

                      {currentUser.isSeller && (
                        <>
                          <a
                            href="#"
                            className="dropdown-item"
                            onClick={(e) => {
                              e.preventDefault();
                              setDropdownOpen(false);
                              navigate('my-gigs');
                            }}
                          >
                            <Briefcase size={16} />
                            <span>My Gigs</span>
                          </a>
                          <a
                            href="#"
                            className="dropdown-item"
                            onClick={(e) => {
                              e.preventDefault();
                              setDropdownOpen(false);
                              navigate('add-gig');
                            }}
                          >
                            <PlusCircle size={16} />
                            <span>Add New Gig</span>
                          </a>
                        </>
                      )}

                      <a
                        href="#"
                        className="dropdown-item"
                        onClick={(e) => {
                          e.preventDefault();
                          setDropdownOpen(false);
                          navigate('profile', { user: currentUser.username });
                        }}
                      >
                        <User size={16} />
                        <span>My Profile</span>
                      </a>

                      <a
                        href="#"
                        className="dropdown-item"
                        onClick={(e) => {
                          e.preventDefault();
                          setDropdownOpen(false);
                          navigate('messages');
                        }}
                      >
                        <MessageSquare size={16} />
                        <span>Messages & Offers</span>
                      </a>

                      <a
                        href="#"
                        className="dropdown-item"
                        onClick={(e) => {
                          e.preventDefault();
                          setDropdownOpen(false);
                          navigate('orders');
                        }}
                      >
                        <ShoppingBag size={16} />
                        <span>Orders & Escrow</span>
                      </a>

                      <a
                        href="#"
                        className="dropdown-item"
                        onClick={(e) => {
                          e.preventDefault();
                          setDropdownOpen(false);
                          setWalletModalOpen(true);
                        }}
                      >
                        <Wallet size={16} />
                        <span>Top Up Wallet</span>
                      </a>

                      <div className="dropdown-divider" />

                      <a
                        href="#"
                        className="dropdown-item"
                        style={{ color: 'var(--danger)' }}
                        onClick={(e) => {
                          e.preventDefault();
                          setDropdownOpen(false);
                          logout();
                        }}
                      >
                        <LogOut size={16} />
                        <span>Sign Out</span>
                      </a>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <button
                  className="nav-link-btn nav-desktop-only"
                  onClick={() => {
                    setAuthMode('login');
                    setAuthModalOpen(true);
                  }}
                >
                  Sign In
                </button>

                <button
                  className="btn-primary nav-desktop-only"
                  onClick={() => {
                    setAuthMode('register');
                    setAuthModalOpen(true);
                  }}
                >
                  Join
                </button>

                {/* Instant Demo Switcher for Evaluation */}
                <button
                  className="nav-link-btn nav-desktop-only"
                  style={{
                    fontSize: '0.8rem',
                    color: isTransparent ? '#6ee7b7' : 'var(--primary)',
                    border: '1px dashed currentColor',
                    padding: '4px 10px',
                    borderRadius: '20px'
                  }}
                  onClick={() => quickDemoLogin('buyer')}
                  title="Click to sign in with instant demo account"
                >
                  <Sparkles size={13} />
                  Demo User
                </button>
              </>
            )}
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="mobile-nav-drawer">
            <form onSubmit={handleSearchSubmit} className="mobile-nav-search">
              <input
                type="text"
                placeholder="Search gigs, services, skills..."
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
              />
              <button type="submit" aria-label="Search">
                <Search size={16} />
              </button>
            </form>

            <div className="mobile-nav-links">
              <button type="button" className="mobile-nav-item" onClick={() => handleMobileNav('gigs')}>
                <Search size={16} />
                <span>Explore Gigs</span>
              </button>
              <button type="button" className="mobile-nav-item" onClick={() => handleMobileNav('briefs')}>
                <ShieldCheck size={16} />
                <span>Project Briefs</span>
              </button>

              {currentUser ? (
                <>
                  <button
                    type="button"
                    className="mobile-nav-item"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setWalletModalOpen(true);
                    }}
                  >
                    <Wallet size={16} />
                    <span>Wallet (₹{(currentUser.walletBalance || 0).toLocaleString('en-IN')})</span>
                  </button>
                  <button type="button" className="mobile-nav-item" onClick={() => handleMobileNav('messages')}>
                    <MessageSquare size={16} />
                    <span>Messages & Offers</span>
                  </button>
                  <button type="button" className="mobile-nav-item" onClick={() => handleMobileNav('orders')}>
                    <ShoppingBag size={16} />
                    <span>Orders & Escrow ({userOrders.length})</span>
                  </button>
                  <button
                    type="button"
                    className="mobile-nav-item"
                    onClick={() => handleMobileNav('gigs', { favOnly: true })}
                  >
                    <Heart size={16} />
                    <span>Saved Favorites ({favorites.length})</span>
                  </button>
                </>
              ) : (
                <div className="mobile-nav-auth">
                  <button
                    type="button"
                    className="btn-outline"
                    style={{ flex: 1 }}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setAuthMode('login');
                      setAuthModalOpen(true);
                    }}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    className="btn-primary"
                    style={{ flex: 1 }}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setAuthMode('register');
                      setAuthModalOpen(true);
                    }}
                  >
                    Join
                  </button>
                  <button
                    type="button"
                    className="btn-outline"
                    style={{ width: '100%' }}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      quickDemoLogin('buyer');
                    }}
                  >
                    <Sparkles size={14} />
                    <span>Quick Demo User</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
