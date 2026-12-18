import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  INITIAL_GIGS,
  INITIAL_USERS,
  INITIAL_ORDERS,
  FALLBACK_EXCHANGE_RATES,
  formatPrice as formatPriceHelper
} from '../data/mockData';

const AppContext = createContext(null);

const STORAGE_PREFIX = 'encrow_';

function getStorage(key, fallback) {
  try {
    const item = localStorage.getItem(STORAGE_PREFIX + key);
    return item ? JSON.parse(item) : fallback;
  } catch (e) {
    return fallback;
  }
}

function setStorage(key, value) {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
  } catch (e) {
    console.error('Failed to save to localStorage:', e);
  }
}

const DEFAULT_REVIEWS = {
  '021': [
    {
      id: 'rev-1',
      author: 'Alex Robertson',
      country: 'United States',
      rating: 5,
      date: '2 weeks ago',
      comment:
        'Outstanding work! Exceeded all expectations. Communication was flawless and delivery was 2 days ahead of schedule. The escrow protection gave me total confidence.'
    },
    {
      id: 'rev-2',
      author: 'Sarah Chen',
      country: 'Singapore',
      rating: 5,
      date: '1 month ago',
      comment:
        'Extremely professional. Understood the brand guidelines immediately and delivered pixel-perfect assets. Will definitely order the premium package again!'
    }
  ],
  '022': [
    {
      id: 'rev-3',
      author: 'Rohan Mehta',
      country: 'India',
      rating: 5,
      date: '5 days ago',
      comment:
        'Delivered 4 sharp logo concepts within 24 hours. Fast revisions and clean vector source files!'
    }
  ]
};

const DEFAULT_CONVERSATIONS = [
  {
    id: 'conv-1',
    participants: ['demo_buyer', 'webdesigner_pro'],
    gigId: '021',
    gigTitle: 'I will design a stunning website design for your business',
    updatedAt: 'Today, 10:30 AM',
    messages: [
      {
        id: 'm-1',
        sender: 'webdesigner_pro',
        text: 'Hi! Thanks for checking out my web design gig. Let me know what kind of business website you have in mind and I can share a custom milestone plan.',
        timestamp: '10:25 AM'
      },
      {
        id: 'm-2',
        sender: 'demo_buyer',
        text: 'Hey! I need a modern landing page + dashboard UI for a fintech app. Can we do it with Trust+ Escrow?',
        timestamp: '10:30 AM'
      }
    ]
  },
  {
    id: 'conv-2',
    participants: ['demo_seller', 'demo_buyer'],
    gigId: '001',
    gigTitle: 'I will create a responsive modern web application',
    updatedAt: 'Yesterday',
    messages: [
      {
        id: 'm-3',
        sender: 'demo_buyer',
        text: 'Hi, is the React + Tailwind package available for a 5-day turnaround?',
        timestamp: 'Yesterday'
      },
      {
        id: 'm-4',
        sender: 'demo_seller',
        text: 'Yes! I can start right away. I can send you a custom escrow offer if you are ready.',
        timestamp: 'Yesterday'
      }
    ]
  }
];

const DEFAULT_TRANSACTIONS = [
  {
    id: 'TXN-9001',
    username: 'demo_buyer',
    type: 'Top-Up',
    amount: 15000,
    direction: 'credit',
    description: 'Wallet Top-Up via UPI',
    date: '2026-12-01'
  },
  {
    id: 'TXN-9002',
    username: 'demo_buyer',
    type: 'Escrow Lock',
    amount: 7500,
    direction: 'debit',
    description: 'Escrow funded for Order ORD-1001',
    date: '2026-12-04'
  }
];

const DEFAULT_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Welcome to Trust+ Escrow',
    message: 'All your orders are protected with milestone escrow until you inspect & approve.',
    time: 'Just now',
    read: false,
    route: 'orders'
  },
  {
    id: 'notif-2',
    title: 'New Message from webdesigner_pro',
    message: 'Check your Inbox to reply or accept custom escrow offers.',
    time: '1h ago',
    read: false,
    route: 'messages'
  }
];

const DEFAULT_BRIEFS = [
  {
    id: 'BRIEF-401',
    buyerUsername: 'demo_buyer',
    title: 'Fintech SaaS Landing Page & Interactive Dashboard UI',
    cat: 'Graphics & Design',
    budget: 15000,
    deliveryTime: '7 days',
    description:
      'Looking for an experienced UI/UX designer to craft a modern dark + light landing page and 4 core dashboard views in Figma with reusable components.',
    status: 'Open',
    createdAt: '2026-12-10',
    proposals: [
      {
        id: 'prop-101',
        sellerUsername: 'webdesigner_pro',
        price: 14000,
        deliveryTime: '6 days',
        useMilestones: true,
        message:
          'I have designed 20+ fintech dashboards. Happy to split this into 3 Trust+ escrow milestones: Wireframes (30%), Visual UI (40%), and Figma Design System (30%).',
        status: 'pending',
        createdAt: '2026-12-11'
      }
    ]
  },
  {
    id: 'BRIEF-402',
    buyerUsername: 'startup_founder',
    title: 'AI Customer Support Chatbot Integration for React App',
    cat: 'AI Services',
    budget: 22000,
    deliveryTime: '10 days',
    description:
      'Need a full-stack developer to integrate an LLM-powered support widget with RAG knowledge base, fallback handoff, and clean analytics.',
    status: 'Open',
    createdAt: '2026-12-12',
    proposals: []
  }
];

function buildMilestones(totalPrice) {
  const m1 = Math.round(totalPrice * 0.3);
  const m2 = Math.round(totalPrice * 0.4);
  const m3 = totalPrice - m1 - m2;
  return [
    {
      id: 'ms-1',
      title: 'Milestone 1: Discovery & Concept',
      percent: 30,
      amount: m1,
      status: 'pending',
      deliveryUrl: '',
      deliveryNote: '',
      revisionNote: '',
      submittedAt: '',
      releasedAt: ''
    },
    {
      id: 'ms-2',
      title: 'Milestone 2: Core Build & Draft',
      percent: 40,
      amount: m2,
      status: 'pending',
      deliveryUrl: '',
      deliveryNote: '',
      revisionNote: '',
      submittedAt: '',
      releasedAt: ''
    },
    {
      id: 'ms-3',
      title: 'Milestone 3: Final Delivery & Handover',
      percent: 30,
      amount: m3,
      status: 'pending',
      deliveryUrl: '',
      deliveryNote: '',
      revisionNote: '',
      submittedAt: '',
      releasedAt: ''
    }
  ];
}

export function AppProvider({ children }) {
  // Current user state
  const [currentUser, setCurrentUser] = useState(() => {
    const user = getStorage('currentUser', null);
    return user;
  });

  // Registered users
  const [users, setUsers] = useState(() => {
    const stored = getStorage('users', null);
    if (stored && stored.length > 0) return stored;
    return INITIAL_USERS;
  });

  // Gigs catalog
  const [gigs, setGigs] = useState(() => {
    const stored = getStorage('gigs', null);
    if (stored && stored.length > 0) return stored;
    return INITIAL_GIGS;
  });

  // Escrow Orders
  const [orders, setOrders] = useState(() => {
    const stored = getStorage('orders', null);
    if (stored && stored.length > 0) return stored;
    return INITIAL_ORDERS;
  });

  // Wishlist / Favorites
  const [favorites, setFavorites] = useState(() => getStorage('favorites', []));

  // Interactive Reviews (keyed by gigId)
  const [reviews, setReviews] = useState(() => getStorage('reviews', DEFAULT_REVIEWS));

  // Messaging / Conversations
  const [conversations, setConversations] = useState(() =>
    getStorage('conversations', DEFAULT_CONVERSATIONS)
  );

  // Wallet Transactions Ledger
  const [transactions, setTransactions] = useState(() =>
    getStorage('transactions', DEFAULT_TRANSACTIONS)
  );

  // Notifications
  const [notifications, setNotifications] = useState(() =>
    getStorage('notifications', DEFAULT_NOTIFICATIONS)
  );

  // Project Briefs (Buyer Job Requests)
  const [projectBriefs, setProjectBriefs] = useState(() =>
    getStorage('projectBriefs', DEFAULT_BRIEFS)
  );

  // Dark Mode
  const [darkMode, setDarkMode] = useState(() => getStorage('darkMode', false));

  // Global UI states
  const [walletModalOpen, setWalletModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register'
  const [activeCategory, setActiveCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [toasts, setToasts] = useState([]);

  // Currency & Live Exchange Rates (Frankfurter JSON REST API)
  const [currency, setCurrency] = useState(() => getStorage('currency', 'INR'));
  const [exchangeRates, setExchangeRates] = useState(FALLBACK_EXCHANGE_RATES);
  const [ratesStatus, setRatesStatus] = useState('loading'); // 'loading' | 'live' | 'fallback'
  const [ratesDate, setRatesDate] = useState('');

  // OTP / Registration state
  const [pendingRegistration, setPendingRegistration] = useState(null);
  const [generatedOtp, setGeneratedOtp] = useState('');

  // Fetch live exchange rates from Frankfurter REST API
  useEffect(() => {
    let active = true;
    const fetchRates = async () => {
      try {
        const res = await fetch('https://api.frankfurter.app/latest?from=INR&to=USD,EUR,GBP');
        if (!res.ok) throw new Error('Failed to fetch exchange rates');
        const data = await res.json();
        if (active && data?.rates) {
          setExchangeRates({ INR: 1, ...data.rates });
          setRatesDate(data.date || '');
          setRatesStatus('live');
        }
      } catch {
        if (active) setRatesStatus('fallback');
      }
    };
    fetchRates();
    return () => { active = false; };
  }, []);

  useEffect(() => { setStorage('currency', currency); }, [currency]);

  const formatPrice = useCallback(
    (amountInInr) => formatPriceHelper(amountInInr, currency, exchangeRates),
    [currency, exchangeRates]
  );

  // Sync to localStorage
  useEffect(() => { setStorage('currentUser', currentUser); }, [currentUser]);
  useEffect(() => { setStorage('users', users); }, [users]);
  useEffect(() => { setStorage('gigs', gigs); }, [gigs]);
  useEffect(() => { setStorage('orders', orders); }, [orders]);
  useEffect(() => { setStorage('favorites', favorites); }, [favorites]);
  useEffect(() => { setStorage('reviews', reviews); }, [reviews]);
  useEffect(() => { setStorage('conversations', conversations); }, [conversations]);
  useEffect(() => { setStorage('transactions', transactions); }, [transactions]);
  useEffect(() => { setStorage('notifications', notifications); }, [notifications]);
  useEffect(() => { setStorage('projectBriefs', projectBriefs); }, [projectBriefs]);

  useEffect(() => {
    setStorage('darkMode', darkMode);
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  // Toast notification helper
  const addToast = (message, type = 'success') => {
    const id = Date.now() + Math.random().toString(36).substring(2, 6);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Notification helper
  const pushNotification = (title, message, route = 'orders') => {
    const newNotif = {
      id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      title,
      message,
      time: 'Just now',
      read: false,
      route
    };
    setNotifications((prev) => [newNotif, ...prev].slice(0, 20));
  };

  const markNotificationRead = (id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  // Transaction helper
  const recordTransaction = ({ username, type, amount, direction, description }) => {
    const txn = {
      id: `TXN-${Math.floor(1000 + Math.random() * 9000)}`,
      username: username || currentUser?.username || 'guest',
      type,
      amount: Number(amount),
      direction, // 'credit' | 'debit'
      description,
      date: new Date().toISOString().split('T')[0]
    };
    setTransactions((prev) => [txn, ...prev]);
    return txn;
  };

  // Helper to update a user's wallet balance by username
  const adjustUserBalance = (username, delta) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.username?.toLowerCase() === username?.toLowerCase()) {
          return { ...u, walletBalance: Math.max(0, (u.walletBalance || 0) + delta) };
        }
        return u;
      })
    );
    setCurrentUser((prev) => {
      if (prev && prev.username?.toLowerCase() === username?.toLowerCase()) {
        return { ...prev, walletBalance: Math.max(0, (prev.walletBalance || 0) + delta) };
      }
      return prev;
    });
  };

  // Auth actions
  const login = (username, password) => {
    const found = users.find(
      (u) =>
        (u.username?.toLowerCase() === username.toLowerCase() ||
          u.email?.toLowerCase() === username.toLowerCase()) &&
        u.password === password
    );

    if (found) {
      setCurrentUser(found);
      setAuthModalOpen(false);
      addToast(`Welcome back, ${found.username}! 👋`);
      return { success: true };
    }

    return { success: false, message: 'Invalid username or password' };
  };

  const quickDemoLogin = (type = 'buyer') => {
    const targetUser = users.find((u) => (type === 'seller' ? u.isSeller : !u.isSeller)) || users[0];
    setCurrentUser(targetUser);
    setAuthModalOpen(false);
    addToast(`Signed in as ${targetUser.username} (${type})`);
  };

  // Step 1: Validate registration data and emit a mock OTP
  const initiateRegistration = (userData) => {
    const exists = users.find(
      (u) =>
        u.username?.toLowerCase() === userData.username.toLowerCase() ||
        u.email?.toLowerCase() === userData.email.toLowerCase()
    );
    if (exists) {
      return { success: false, message: 'Username or email already in use.' };
    }
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(otp);
    setPendingRegistration(userData);
    console.log(`%c[Mock OTP] Your verification code: ${otp}`, 'color:#10b981;font-size:16px;font-weight:bold;');
    return { success: true, otp };
  };

  // Step 2: Confirm OTP and finalise registration
  const confirmOtpAndRegister = (enteredOtp) => {
    if (enteredOtp !== generatedOtp) {
      return { success: false, message: 'Incorrect OTP. Please try again.' };
    }
    const userData = pendingRegistration;
    const newUser = {
      _id: Date.now().toString(),
      username: userData.username,
      email: userData.email,
      password: userData.password,
      country: userData.country || 'India',
      phone: userData.phone || '',
      desc: userData.desc || 'Passionate professional on Trust+.',
      isSeller: !!userData.isSeller,
      walletBalance: 0,
      memberSince: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      languages: 'English, Hindi',
      skills: userData.isSeller ? ['Communication', 'Consulting'] : [],
      rating: 5.0
    };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    setCurrentUser(newUser);
    setPendingRegistration(null);
    setGeneratedOtp('');
    addToast(`Account created successfully! Welcome to Trust+ 🎉`);
    return { success: true, user: newUser };
  };

  const register = initiateRegistration;

  const logout = () => {
    setCurrentUser(null);
    addToast('You have been signed out.');
  };

  // Profile editing
  const updateProfile = (updates) => {
    if (!currentUser) return false;
    const updatedUser = { ...currentUser, ...updates };
    setCurrentUser(updatedUser);
    setUsers((prev) =>
      prev.map((u) =>
        u._id === updatedUser._id || u.username === updatedUser.username ? updatedUser : u
      )
    );
    addToast('Profile updated successfully! ✨');
    return true;
  };

  // Wallet operations
  const topUpWallet = (amount, method = 'UPI / Card') => {
    const num = Number(amount);
    if (isNaN(num) || num <= 0) return false;

    if (!currentUser) {
      setAuthModalOpen(true);
      return false;
    }

    adjustUserBalance(currentUser.username, num);
    recordTransaction({
      username: currentUser.username,
      type: 'Top-Up',
      amount: num,
      direction: 'credit',
      description: `Wallet Top-Up via ${method}`
    });

    addToast(`₹${num.toLocaleString('en-IN')} added to your wallet! 💰`);
    return true;
  };

  const withdrawWallet = (amount, method = 'UPI', destination = '') => {
    const num = Number(amount);
    if (isNaN(num) || num <= 0) return { success: false, message: 'Enter a valid amount.' };
    if (!currentUser) return { success: false, message: 'Please sign in first.' };
    if ((currentUser.walletBalance || 0) < num) {
      return { success: false, message: 'Insufficient wallet balance for withdrawal.' };
    }

    adjustUserBalance(currentUser.username, -num);
    recordTransaction({
      username: currentUser.username,
      type: 'Withdrawal',
      amount: num,
      direction: 'debit',
      description: `Withdrawal to ${method}${destination ? ` (${destination})` : ''}`
    });

    pushNotification(
      'Withdrawal Initiated',
      `₹${num.toLocaleString('en-IN')} withdrawal to ${method} is being processed.`,
      'orders'
    );
    addToast(`₹${num.toLocaleString('en-IN')} withdrawn to ${method}! 🏦`);
    return { success: true };
  };

  // Escrow Orders
  const createOrder = (gig, packageType = 'Basic', packageInfo = null, options = {}) => {
    if (!currentUser) {
      setAuthMode('login');
      setAuthModalOpen(true);
      addToast('Please sign in or join to place an order', 'warning');
      return { success: false, reason: 'auth' };
    }

    const price = packageInfo?.price || gig.price;
    const useMilestones = !!options.useMilestones;

    if ((currentUser.walletBalance || 0) < price) {
      addToast(
        `Insufficient balance (Needs ₹${price.toLocaleString('en-IN')}). Please top up your wallet.`,
        'error'
      );
      setWalletModalOpen(true);
      return { success: false, reason: 'balance' };
    }

    adjustUserBalance(currentUser.username, -price);

    const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder = {
      id: orderId,
      gigId: gig.id,
      gigTitle: gig.title,
      gigCover: gig.img || gig.cover,
      sellerUsername: gig.username,
      buyerUsername: currentUser.username,
      packageType: packageType,
      price: price,
      releasedAmount: 0,
      milestones: useMilestones ? buildMilestones(price) : null,
      status: 'Escrow Funded - In Progress',
      orderedAt: new Date().toISOString().split('T')[0],
      deliveryDue: packageInfo?.delivery || '3 days',
      escrowLocked: true,
      delivery: null,
      revisionNote: '',
      disputeReason: '',
      reviewed: false
    };

    setOrders((prev) => [newOrder, ...prev]);
    recordTransaction({
      username: currentUser.username,
      type: 'Escrow Lock',
      amount: price,
      direction: 'debit',
      description: `Escrow funded for ${orderId} (${gig.title.slice(0, 32)}...)`
    });
    pushNotification(
      `Order ${orderId} Funded`,
      `₹${price.toLocaleString('en-IN')} locked in ${useMilestones ? '3-stage Milestone Escrow' : 'Trust+ Escrow'} for ${gig.username}.`,
      'orders'
    );
    addToast(
      `🎉 Order placed! ₹${price.toLocaleString('en-IN')} locked safely in ${useMilestones ? 'Milestone Escrow' : 'Trust+ Escrow'}.`,
      'success'
    );
    return { success: true, order: newOrder };
  };

  const deliverOrder = (orderId, deliverableUrl, note) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id === orderId) {
          return {
            ...o,
            status: 'Delivered - Awaiting Approval',
            delivery: {
              url: deliverableUrl || 'https://drive.google.com/file/d/deliverable-preview',
              note: note || 'All milestone deliverables are ready for your review.',
              deliveredAt: new Date().toISOString().split('T')[0]
            },
            revisionNote: ''
          };
        }
        return o;
      })
    );
    pushNotification(
      `Delivery Submitted (${orderId})`,
      'Review the submitted work and release escrow or request a revision.',
      'orders'
    );
    addToast(`Deliverables submitted for ${orderId}! Awaiting buyer approval. 📦`);
  };

  const requestRevision = (orderId, reason) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id === orderId) {
          return {
            ...o,
            status: 'Revision Requested',
            revisionNote: reason || 'Please review the feedback and update the deliverable.'
          };
        }
        return o;
      })
    );
    pushNotification(
      `Revision Requested (${orderId})`,
      reason || 'Buyer requested changes before releasing escrow.',
      'orders'
    );
    addToast(`Revision requested on ${orderId}. Funds remain safely locked in escrow.`, 'info');
  };

  const raiseDispute = (orderId, reason) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id === orderId) {
          return {
            ...o,
            status: 'Disputed',
            disputeReason: reason || 'Deliverable does not match agreed scope.'
          };
        }
        return o;
      })
    );
    pushNotification(
      `Dispute Opened (${orderId})`,
      'Escrow funds are frozen pending Trust+ dispute resolution.',
      'orders'
    );
    addToast(`Dispute opened for ${orderId}. Escrow funds are frozen for review. 🛡️`, 'warning');
  };

  const resolveDispute = (orderId, outcome = 'refund') => {
    const target = orders.find((o) => o.id === orderId);
    if (!target) return;

    const remainingLocked = Math.max(0, target.price - (target.releasedAmount || 0));

    if (outcome === 'refund') {
      if (remainingLocked > 0) {
        adjustUserBalance(target.buyerUsername, remainingLocked);
        recordTransaction({
          username: target.buyerUsername,
          type: 'Escrow Refund',
          amount: remainingLocked,
          direction: 'credit',
          description: `Dispute resolved: refund for ${orderId}`
        });
      }
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId
            ? {
                ...o,
                status: 'Refunded',
                escrowLocked: false,
                completedAt: new Date().toISOString().split('T')[0]
              }
            : o
        )
      );
      pushNotification(
        `Dispute Resolved (${orderId})`,
        `₹${remainingLocked.toLocaleString('en-IN')} refunded to buyer's Trust+ Wallet.`,
        'orders'
      );
      addToast(`Dispute resolved: ₹${remainingLocked.toLocaleString('en-IN')} refunded to buyer.`);
    } else {
      completeOrder(orderId);
    }
  };

  const submitMilestone = (orderId, milestoneId, deliverableUrl, note) => {
    const today = new Date().toISOString().split('T')[0];
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId || !o.milestones) return o;
        return {
          ...o,
          status: 'Delivered - Awaiting Approval',
          milestones: o.milestones.map((m) =>
            m.id === milestoneId
              ? {
                  ...m,
                  status: 'submitted',
                  deliveryUrl: deliverableUrl || 'https://drive.google.com/file/d/milestone-preview',
                  deliveryNote: note || 'Milestone deliverable ready for inspection.',
                  revisionNote: '',
                  submittedAt: today
                }
              : m
          )
        };
      })
    );
    pushNotification(
      `Milestone Submitted (${orderId})`,
      'Inspect the milestone deliverable and release its escrow payout.',
      'orders'
    );
    addToast(`Milestone submitted for ${orderId}! Awaiting buyer approval. 📦`);
  };

  const requestMilestoneRevision = (orderId, milestoneId, reason) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId || !o.milestones) return o;
        return {
          ...o,
          status: 'Revision Requested',
          milestones: o.milestones.map((m) =>
            m.id === milestoneId
              ? {
                  ...m,
                  status: 'pending',
                  revisionNote: reason || 'Please refine this milestone deliverable.'
                }
              : m
          )
        };
      })
    );
    pushNotification(
      `Milestone Revision Requested (${orderId})`,
      reason || 'Buyer requested updates on the submitted milestone.',
      'orders'
    );
    addToast(`Milestone revision requested on ${orderId}. Funds stay locked in escrow.`, 'info');
  };

  const approveMilestone = (orderId, milestoneId) => {
    const target = orders.find((o) => o.id === orderId);
    const ms = target?.milestones?.find((m) => m.id === milestoneId);
    if (!target || !ms || ms.status === 'released') return;

    const platformFee = Math.round(ms.amount * 0.05);
    const sellerPayout = ms.amount - platformFee;
    const today = new Date().toISOString().split('T')[0];

    adjustUserBalance(target.sellerUsername, sellerPayout);
    recordTransaction({
      username: target.sellerUsername,
      type: 'Milestone Payout',
      amount: sellerPayout,
      direction: 'credit',
      description: `${ms.title} released for ${orderId} (5% fee: ₹${platformFee.toLocaleString('en-IN')})`
    });

    const updatedMilestones = target.milestones.map((m) =>
      m.id === milestoneId ? { ...m, status: 'released', releasedAt: today } : m
    );
    const allReleased = updatedMilestones.every((m) => m.status === 'released');
    const newReleasedAmount = (target.releasedAmount || 0) + ms.amount;

    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        return {
          ...o,
          milestones: updatedMilestones,
          releasedAmount: newReleasedAmount,
          status: allReleased ? 'Completed' : 'Escrow Funded - In Progress',
          escrowLocked: !allReleased,
          completedAt: allReleased ? today : o.completedAt
        };
      })
    );

    pushNotification(
      `Milestone Released (${orderId})`,
      `₹${sellerPayout.toLocaleString('en-IN')} released for ${ms.title}.`,
      'orders'
    );
    addToast(
      allReleased
        ? `All milestones released! Order ${orderId} is now complete. 🤝`
        : `Released ₹${sellerPayout.toLocaleString('en-IN')} for ${ms.title}!`
    );
  };

  const completeOrder = (orderId) => {
    const target = orders.find((o) => o.id === orderId);
    if (!target) return;

    const remainingAmount = Math.max(0, target.price - (target.releasedAmount || 0));
    const platformFee = Math.round(remainingAmount * 0.05);
    const sellerPayout = remainingAmount - platformFee;
    const today = new Date().toISOString().split('T')[0];

    if (sellerPayout > 0) {
      adjustUserBalance(target.sellerUsername, sellerPayout);
      recordTransaction({
        username: target.sellerUsername,
        type: 'Escrow Payout',
        amount: sellerPayout,
        direction: 'credit',
        description: `Escrow released for ${orderId} (5% fee: ₹${platformFee.toLocaleString('en-IN')})`
      });
    }

    setOrders((prev) =>
      prev.map((o) => {
        if (o.id === orderId) {
          return {
            ...o,
            status: 'Completed',
            escrowLocked: false,
            releasedAmount: o.price,
            milestones: o.milestones
              ? o.milestones.map((m) =>
                  m.status === 'released' ? m : { ...m, status: 'released', releasedAt: today }
                )
              : null,
            sellerPayout: (o.sellerPayout || 0) + sellerPayout,
            platformFee: (o.platformFee || 0) + platformFee,
            completedAt: today
          };
        }
        return o;
      })
    );
    pushNotification(
      `Escrow Released (${orderId})`,
      `₹${sellerPayout.toLocaleString('en-IN')} credited to ${target.sellerUsername}.`,
      'orders'
    );
    addToast(
      `Order ${orderId} completed! ₹${sellerPayout.toLocaleString('en-IN')} released to ${target.sellerUsername}. 🤝`
    );
  };

  // Interactive Reviews
  const addReview = (gigId, { rating, comment, orderId = null }) => {
    if (!currentUser) {
      setAuthMode('login');
      setAuthModalOpen(true);
      return false;
    }

    const newRev = {
      id: `rev-${Date.now()}`,
      author: currentUser.username,
      country: currentUser.country || 'India',
      rating: Number(rating),
      date: 'Just now',
      comment: comment.trim()
    };

    setReviews((prev) => ({
      ...prev,
      [gigId]: [newRev, ...(prev[gigId] || [])]
    }));

    setGigs((prev) =>
      prev.map((g) => {
        if (g.id === gigId) {
          return {
            ...g,
            starNumber: (g.starNumber || 0) + 1,
            totalStars: (g.totalStars || 0) + Number(rating)
          };
        }
        return g;
      })
    );

    if (orderId) {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, reviewed: true } : o))
      );
    }

    pushNotification('New Review Published', `You rated this service ${rating}/5 stars.`, 'gigs');
    addToast('Thank you! Your verified review has been published. ⭐');
    return true;
  };

  // Messaging / Conversations
  const startOrGetConversation = (otherUsername, gigContext = null) => {
    if (!currentUser) {
      setAuthMode('login');
      setAuthModalOpen(true);
      addToast('Please sign in to message freelancers', 'warning');
      return null;
    }

    const existing = conversations.find(
      (c) =>
        c.participants.some((p) => p.toLowerCase() === currentUser.username.toLowerCase()) &&
        c.participants.some((p) => p.toLowerCase() === otherUsername.toLowerCase())
    );

    if (existing) return existing.id;

    const newConv = {
      id: `conv-${Date.now()}`,
      participants: [currentUser.username, otherUsername],
      gigId: gigContext?.id || null,
      gigTitle: gigContext?.title || 'Direct Inquiry',
      updatedAt: 'Just now',
      messages: [
        {
          id: `m-${Date.now()}`,
          sender: 'system',
          text: `Conversation started with ${otherUsername}. All custom offers are protected by Trust+ Escrow.`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]
    };

    setConversations((prev) => [newConv, ...prev]);
    return newConv.id;
  };

  const sendMessage = (conversationId, text, offer = null) => {
    if (!currentUser) return;
    if (!text?.trim() && !offer) return;

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMsg = {
      id: `m-${Date.now()}`,
      sender: currentUser.username,
      text: text?.trim() || '',
      timestamp,
      offer: offer
        ? {
            ...offer,
            status: 'pending'
          }
        : null
    };

    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === conversationId) {
          return {
            ...c,
            updatedAt: timestamp,
            messages: [...c.messages, newMsg]
          };
        }
        return c;
      })
    );

    if (offer) {
      addToast('Custom Escrow Offer sent in chat! 📩');
    }
  };

  const acceptOffer = (conversationId, messageId) => {
    const conv = conversations.find((c) => c.id === conversationId);
    const msg = conv?.messages.find((m) => m.id === messageId);
    if (!conv || !msg?.offer) return { success: false };

    const offer = msg.offer;
    const matchedGig = gigs.find((g) => g.id === conv.gigId) || {
      id: conv.gigId || 'custom',
      title: offer.title,
      username: msg.sender,
      img: 'https://picsum.photos/seed/customoffer/800/400',
      price: offer.price
    };

    const res = createOrder(matchedGig, 'Custom Offer', {
      price: Number(offer.price),
      delivery: offer.delivery || '5 days'
    });

    if (res.success) {
      setConversations((prev) =>
        prev.map((c) => {
          if (c.id === conversationId) {
            return {
              ...c,
              messages: c.messages.map((m) =>
                m.id === messageId
                  ? { ...m, offer: { ...m.offer, status: 'accepted' } }
                  : m
              )
            };
          }
          return c;
        })
      );
    }
    return res;
  };

  // Gig management
  const addGig = (newGigData) => {
    const newGig = {
      id: Date.now().toString().slice(-4),
      username: currentUser?.username || 'freelancer',
      rate: 'Level 1 Seller',
      starNumber: 1,
      totalStars: 5,
      ...newGigData
    };

    setGigs((prev) => [newGig, ...prev]);
    addToast('Your gig is now published and visible to buyers! 🚀');
    return newGig;
  };

  const updateGig = (gigId, updatedData) => {
    setGigs((prev) =>
      prev.map((g) => (g.id === gigId ? { ...g, ...updatedData } : g))
    );
    addToast('Gig updated successfully! ✅');
  };

  const deleteGig = (gigId) => {
    setGigs((prev) => prev.filter((g) => g.id !== gigId));
    addToast('Gig removed successfully.');
  };

  // Project Briefs (Buyer Job Requests)
  const addBrief = ({ title, cat, budget, deliveryTime, description }) => {
    if (!currentUser) {
      setAuthMode('login');
      setAuthModalOpen(true);
      addToast('Please sign in to post a project brief', 'warning');
      return null;
    }

    const newBrief = {
      id: `BRIEF-${Math.floor(100 + Math.random() * 900)}`,
      buyerUsername: currentUser.username,
      title: title.trim(),
      cat,
      budget: Number(budget),
      deliveryTime,
      description: description.trim(),
      status: 'Open',
      createdAt: new Date().toISOString().split('T')[0],
      proposals: []
    };

    setProjectBriefs((prev) => [newBrief, ...prev]);
    pushNotification(
      `Brief Posted (${newBrief.id})`,
      `Your project brief "${newBrief.title.slice(0, 36)}..." is now open for proposals.`,
      'briefs'
    );
    addToast('Project Brief published! Sellers can now submit escrow proposals. 📋');
    return newBrief;
  };

  const submitProposal = (briefId, { price, deliveryTime, message, useMilestones }) => {
    if (!currentUser) {
      setAuthMode('login');
      setAuthModalOpen(true);
      addToast('Please sign in to submit a proposal', 'warning');
      return false;
    }

    const newProp = {
      id: `prop-${Date.now()}`,
      sellerUsername: currentUser.username,
      price: Number(price),
      deliveryTime,
      useMilestones: !!useMilestones,
      message: message.trim(),
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0]
    };

    setProjectBriefs((prev) =>
      prev.map((b) =>
        b.id === briefId ? { ...b, proposals: [newProp, ...(b.proposals || [])] } : b
      )
    );
    pushNotification(
      'New Proposal Received',
      `${currentUser.username} submitted a ₹${Number(price).toLocaleString('en-IN')} proposal.`,
      'briefs'
    );
    addToast('Proposal submitted! The buyer can now accept & fund escrow. 🚀');
    return true;
  };

  const acceptProposal = (briefId, proposalId) => {
    const brief = projectBriefs.find((b) => b.id === briefId);
    const prop = brief?.proposals?.find((p) => p.id === proposalId);
    if (!brief || !prop) return { success: false };

    const syntheticGig = {
      id: brief.id,
      title: brief.title,
      username: prop.sellerUsername,
      img: 'https://picsum.photos/seed/projectbrief/800/400',
      price: prop.price
    };

    const res = createOrder(
      syntheticGig,
      prop.useMilestones ? 'Milestone Brief' : 'Project Brief',
      { price: prop.price, delivery: prop.deliveryTime },
      { useMilestones: prop.useMilestones }
    );

    if (res.success) {
      setProjectBriefs((prev) =>
        prev.map((b) =>
          b.id === briefId
            ? {
                ...b,
                status: 'Awarded',
                awardedTo: prop.sellerUsername,
                proposals: b.proposals.map((p) =>
                  p.id === proposalId ? { ...p, status: 'accepted' } : p
                )
              }
            : b
        )
      );
    }
    return res;
  };

  // Wishlist toggle
  const toggleFavorite = (gigId) => {
    setFavorites((prev) => {
      const exists = prev.includes(gigId);
      if (exists) {
        addToast('Removed from saved list', 'info');
        return prev.filter((id) => id !== gigId);
      } else {
        addToast('Saved to your favorites! ❤️');
        return [...prev, gigId];
      }
    });
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        users,
        gigs,
        orders,
        favorites,
        reviews,
        conversations,
        transactions,
        notifications,
        projectBriefs,
        darkMode,
        toggleDarkMode,
        currency,
        setCurrency,
        exchangeRates,
        ratesStatus,
        ratesDate,
        formatPrice,
        walletModalOpen,
        setWalletModalOpen,
        authModalOpen,
        setAuthModalOpen,
        authMode,
        setAuthMode,
        activeCategory,
        setActiveCategory,
        searchQuery,
        setSearchQuery,
        toasts,
        addToast,
        removeToast,
        markNotificationRead,
        markAllNotificationsRead,
        login,
        quickDemoLogin,
        register,
        initiateRegistration,
        confirmOtpAndRegister,
        pendingRegistration,
        generatedOtp,
        logout,
        updateProfile,
        topUpWallet,
        withdrawWallet,
        createOrder,
        deliverOrder,
        requestRevision,
        raiseDispute,
        resolveDispute,
        submitMilestone,
        requestMilestoneRevision,
        approveMilestone,
        completeOrder,
        addBrief,
        submitProposal,
        acceptProposal,
        addReview,
        startOrGetConversation,
        sendMessage,
        acceptOffer,
        addGig,
        updateGig,
        deleteGig,
        toggleFavorite
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
