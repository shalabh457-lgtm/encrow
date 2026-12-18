import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Wallet,
  X,
  ShieldCheck,
  ArrowDownLeft,
  ArrowUpRight,
  History,
  Landmark,
  QrCode,
  Copy,
  Check
} from 'lucide-react';

export default function WalletModal() {
  const {
    walletModalOpen,
    setWalletModalOpen,
    currentUser,
    topUpWallet,
    withdrawWallet,
    transactions,
    addToast
  } = useApp();

  const [activeTab, setActiveTab] = useState('topup'); // 'topup' | 'withdraw' | 'history'
  const [customAmount, setCustomAmount] = useState('');
  const [selectedPreset, setSelectedPreset] = useState(2000);
  const [paymentMethod, setPaymentMethod] = useState('UPI (GPay / PhonePe)');
  const [showUpiQr, setShowUpiQr] = useState(true);
  const [upiCopied, setUpiCopied] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawMethod, setWithdrawMethod] = useState('UPI');
  const [withdrawDest, setWithdrawDest] = useState('');
  const [withdrawError, setWithdrawError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!walletModalOpen) return null;

  const presets = [500, 1000, 2000, 5000, 10000];
  const effectiveAmount = Number(customAmount || selectedPreset || 0);
  const upiId = 'trustplus.escrow@upi';
  const upiUri = `upi://pay?pa=${upiId}&pn=TrustPlus%20Escrow&am=${effectiveAmount}&cu=INR&tn=TrustPlus%20Wallet%20TopUp`;
  const upiQrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=168x168&margin=8&data=${encodeURIComponent(upiUri)}`;

  const handleCopyUpi = () => {
    navigator.clipboard?.writeText(upiId);
    setUpiCopied(true);
    addToast('UPI ID copied to clipboard! 📋');
    setTimeout(() => setUpiCopied(false), 2000);
  };

  const handlePresetClick = (amt) => {
    setSelectedPreset(amt);
    setCustomAmount(amt.toString());
  };

  const handlePay = () => {
    const amount = Number(customAmount || selectedPreset);
    if (!amount || isNaN(amount) || amount <= 0) return;

    setLoading(true);
    setTimeout(() => {
      topUpWallet(amount, paymentMethod);
      setLoading(false);
      setCustomAmount('');
    }, 500);
  };

  const handleWithdraw = (e) => {
    e.preventDefault();
    setWithdrawError('');
    const res = withdrawWallet(withdrawAmount, withdrawMethod, withdrawDest);
    if (!res.success) {
      setWithdrawError(res.message);
    } else {
      setWithdrawAmount('');
      setWithdrawDest('');
      setActiveTab('history');
    }
  };

  const userTransactions = transactions.filter(
    (t) =>
      !currentUser ||
      t.username?.toLowerCase() === currentUser.username?.toLowerCase() ||
      currentUser.username === 'demo_buyer'
  );

  return (
    <div className="modal-overlay" onClick={() => setWalletModalOpen(false)}>
      <div className="modal-card" style={{ maxWidth: '520px' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">
            <Wallet size={22} color="var(--primary)" />
            <span>Trust+ Wallet & Ledger</span>
          </h2>
          <button className="modal-close-btn" onClick={() => setWalletModalOpen(false)}>
            <X size={20} />
          </button>
        </div>

        {/* Current Balance Banner */}
        <div
          style={{
            background: 'var(--bg-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '16px 20px',
            marginBottom: '18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: '600' }}>
              AVAILABLE BALANCE
            </div>
            <div style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--dark)' }}>
              ₹{(currentUser?.walletBalance || 0).toLocaleString('en-IN')}
            </div>
          </div>
          <div className="badge badge-primary">
            <ShieldCheck size={14} />
            <span>Escrow Ready</span>
          </div>
        </div>

        {/* Modal Tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
          {[
            { id: 'topup', label: 'Top Up', icon: <ArrowDownLeft size={14} /> },
            { id: 'withdraw', label: 'Withdraw', icon: <Landmark size={14} /> },
            { id: 'history', label: `History (${userTransactions.length})`, icon: <History size={14} /> }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`order-tab-pill ${activeTab === tab.id ? 'active' : ''}`}
              style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', padding: '8px 10px' }}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* TOP UP TAB */}
        {activeTab === 'topup' && (
          <>
            <div className="form-group">
              <label className="form-label">Select Amount</label>
              <div className="wallet-presets-grid">
                {presets.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    className={`preset-btn ${selectedPreset === amt ? 'active' : ''}`}
                    onClick={() => handlePresetClick(amt)}
                  >
                    ₹{amt.toLocaleString('en-IN')}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Or Custom Amount (₹)</label>
              <input
                type="number"
                className="form-input"
                placeholder="e.g. 3500"
                value={customAmount}
                onChange={(e) => {
                  setCustomAmount(e.target.value);
                  setSelectedPreset(null);
                }}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Payment Method</label>
              <select
                className="form-input"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <option value="UPI (GPay / PhonePe)">UPI (GPay / PhonePe / Paytm)</option>
                <option value="Credit / Debit Card">Credit / Debit Card</option>
                <option value="Net Banking">Net Banking</option>
              </select>
            </div>

            {/* Dynamic UPI QR Code Card */}
            {paymentMethod === 'UPI (GPay / PhonePe)' && effectiveAmount > 0 && (
              <div
                style={{
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border-light)',
                  borderRadius: 'var(--radius-md)',
                  padding: '14px',
                  marginBottom: '16px'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: showUpiQr ? '12px' : 0
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '700', fontSize: '0.86rem', color: 'var(--dark)' }}>
                    <QrCode size={16} color="var(--primary)" />
                    <span>Scan UPI QR for ₹{effectiveAmount.toLocaleString('en-IN')}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowUpiQr((prev) => !prev)}
                    style={{ fontSize: '0.76rem', fontWeight: '700', color: 'var(--primary)' }}
                  >
                    {showUpiQr ? 'Hide QR' : 'Show QR'}
                  </button>
                </div>

                {showUpiQr && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                    <div
                      style={{
                        background: '#ffffff',
                        padding: '8px',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border-light)',
                        flexShrink: 0
                      }}
                    >
                      <img
                        src={upiQrUrl}
                        alt={`UPI QR code for ₹${effectiveAmount}`}
                        width={136}
                        height={136}
                        style={{ display: 'block', borderRadius: '4px' }}
                      />
                    </div>
                    <div style={{ flex: 1, minWidth: '170px', fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                      <div style={{ fontWeight: '700', color: 'var(--dark)', marginBottom: '4px' }}>
                        GPay • PhonePe • Paytm • BHIM
                      </div>
                      <p style={{ marginBottom: '8px' }}>
                        Scan with any UPI app to pay <strong>₹{effectiveAmount.toLocaleString('en-IN')}</strong> into Trust+ Escrow Wallet.
                      </p>
                      <button
                        type="button"
                        onClick={handleCopyUpi}
                        className="btn-outline"
                        style={{ padding: '5px 10px', fontSize: '0.75rem' }}
                      >
                        {upiCopied ? <Check size={13} color="var(--primary)" /> : <Copy size={13} />}
                        <span>{upiCopied ? 'Copied!' : upiId}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            <button
              type="button"
              className="btn-submit"
              onClick={handlePay}
              disabled={loading || effectiveAmount <= 0}
              style={{ width: '100%' }}
            >
              {loading
                ? 'Processing...'
                : paymentMethod === 'UPI (GPay / PhonePe)' && showUpiQr
                ? `I've Paid — Credit ₹${effectiveAmount.toLocaleString('en-IN')} to Wallet`
                : `Add ₹${effectiveAmount.toLocaleString('en-IN')} to Wallet`}
            </button>
          </>
        )}

        {/* WITHDRAW TAB */}
        {activeTab === 'withdraw' && (
          <form onSubmit={handleWithdraw}>
            {withdrawError && (
              <div
                style={{
                  background: 'var(--danger-light)',
                  color: 'var(--danger-text)',
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.84rem',
                  marginBottom: '14px'
                }}
              >
                {withdrawError}
              </div>
            )}
            <div className="form-group">
              <label className="form-label">Withdrawal Amount (₹)</label>
              <input
                type="number"
                required
                min="100"
                className="form-input"
                placeholder="Enter amount to withdraw"
                value={withdrawAmount}
                onChange={(e) => setWithdrawAmount(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Payout Method</label>
              <select
                className="form-input"
                value={withdrawMethod}
                onChange={(e) => setWithdrawMethod(e.target.value)}
              >
                <option value="UPI">Instant UPI Transfer</option>
                <option value="Bank IMPS">Bank Account (IMPS / NEFT)</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">
                {withdrawMethod === 'UPI' ? 'UPI ID' : 'Account Number & IFSC'}
              </label>
              <input
                type="text"
                required
                className="form-input"
                placeholder={withdrawMethod === 'UPI' ? 'yourname@upi' : 'ACCT-XXXX / HDFC0001234'}
                value={withdrawDest}
                onChange={(e) => setWithdrawDest(e.target.value)}
              />
            </div>

            <button type="submit" className="btn-submit" style={{ width: '100%' }}>
              Withdraw to {withdrawMethod}
            </button>
          </form>
        )}

        {/* TRANSACTION HISTORY TAB */}
        {activeTab === 'history' && (
          <div style={{ maxHeight: '300px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {userTransactions.length > 0 ? (
              userTransactions.map((txn) => {
                const isCredit = txn.direction === 'credit';
                return (
                  <div
                    key={txn.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '12px',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border-light)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: isCredit ? 'var(--primary-light)' : 'var(--danger-light)',
                          color: isCredit ? 'var(--primary)' : 'var(--danger)'
                        }}
                      >
                        {isCredit ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
                      </div>
                      <div>
                        <div style={{ fontWeight: '700', fontSize: '0.88rem', color: 'var(--dark)' }}>
                          {txn.type}
                        </div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                          {txn.description} • {txn.date}
                        </div>
                      </div>
                    </div>
                    <div
                      style={{
                        fontWeight: '800',
                        fontSize: '0.92rem',
                        color: isCredit ? 'var(--primary)' : 'var(--danger)'
                      }}
                    >
                      {isCredit ? '+' : '-'}₹{Number(txn.amount).toLocaleString('en-IN')}
                    </div>
                  </div>
                );
              })
            ) : (
              <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '24px 0' }}>
                No wallet transactions yet.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
