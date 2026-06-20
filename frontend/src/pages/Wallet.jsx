import { useState, useEffect } from 'react';
import { ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import MobileLayout from '../components/MobileLayout';
import BackHeader from '../components/BackHeader';
import Toast from '../components/Toast';
import { Loader, ErrorMessage, EmptyState } from '../components/States';
import useToast from '../hooks/useToast';
import useAuth from '../hooks/useAuth';
import * as walletService from '../services/walletService';

export default function Wallet() {
  const { updateUserInState } = useAuth();
  const { toast, showToast, hideToast } = useToast();

  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showTopUpForm, setShowTopUpForm] = useState(false);
  const [amountInput, setAmountInput] = useState('');
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    loadWallet();
  }, []);

  async function loadWallet() {
    setLoading(true);
    setError('');
    try {
      const data = await walletService.getWallet();
      setBalance(data.balance);
      setTransactions(data.transactions);
    } catch {
      setError('Could not load your wallet.');
    } finally {
      setLoading(false);
    }
  }

  const handleTopUp = async (e) => {
    e.preventDefault();
    const amount = Number(amountInput);
    if (!amount || amount <= 0) {
      showToast('Please enter a valid amount', 'error');
      return;
    }

    setProcessing(true);
    try {
      const result = await walletService.topUp(amount);
      setBalance(result.balance);
      setTransactions((prev) => [result.transaction, ...prev]);
      updateUserInState({ walletBalance: result.balance });
      showToast('Wallet topped up successfully!');
      setShowTopUpForm(false);
      setAmountInput('');
    } catch (err) {
      showToast(err.response?.data?.message || 'Top up failed', 'error');
    } finally {
      setProcessing(false);
    }
  };

  const handleWithdraw = async () => {
    const amount = Number(amountInput);
    if (!amount || amount <= 0) {
      showToast('Please enter a valid amount', 'error');
      return;
    }

    setProcessing(true);
    try {
      const result = await walletService.withdraw(amount);
      setBalance(result.balance);
      setTransactions((prev) => [result.transaction, ...prev]);
      updateUserInState({ walletBalance: result.balance });
      showToast('Withdrawal successful!');
      setShowTopUpForm(false);
      setAmountInput('');
    } catch (err) {
      showToast(err.response?.data?.message || 'Withdrawal failed', 'error');
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <MobileLayout withNav={false}>
        <BackHeader title="My Wallet" />
        <Loader text="Loading wallet..." />
      </MobileLayout>
    );
  }

  return (
    <MobileLayout withNav={false}>
      <BackHeader title="My Wallet" />
      <Toast message={toast.message} type={toast.type} onClose={hideToast} />

      <div className="px-5 py-4">
        {error && <ErrorMessage message={error} onRetry={loadWallet} />}

        {!error && (
          <>
            <div className="bg-gradient-to-r from-brand-purple to-[#8a6ce8] rounded-2xl p-5 text-white mb-5">
              <p className="text-xs text-white/80">Balance</p>
              <p className="font-bold text-2xl mt-1">{balance.toLocaleString()} FCFA</p>
            </div>

            <div className="flex gap-2 mb-6">
              <button
                onClick={() => setShowTopUpForm(showTopUpForm === 'topup' ? false : 'topup')}
                className="flex-1 bg-brand-purple text-white font-semibold py-2.5 rounded-xl text-sm"
              >
                Top Up
              </button>
              <button
                onClick={() => setShowTopUpForm(showTopUpForm === 'withdraw' ? false : 'withdraw')}
                className="flex-1 bg-white border border-gray-200 text-gray-700 font-semibold py-2.5 rounded-xl text-sm"
              >
                Withdraw
              </button>
            </div>

            {showTopUpForm && (
              <form
                onSubmit={
                  showTopUpForm === 'topup'
                    ? handleTopUp
                    : (e) => {
                        e.preventDefault();
                        handleWithdraw();
                      }
                }
                className="bg-white border border-gray-100 rounded-2xl p-4 mb-6"
              >
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {showTopUpForm === 'topup' ? 'Amount to top up' : 'Amount to withdraw'}
                </label>
                <input
                  type="number"
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  placeholder="Enter amount"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none bg-gray-50 focus:bg-white focus:border-brand-purple mb-3"
                />
                <button
                  type="submit"
                  disabled={processing}
                  className="w-full bg-brand-purple text-white font-semibold py-3 rounded-xl text-sm disabled:opacity-60"
                >
                  {processing ? 'Processing...' : 'Confirm'}
                </button>
              </form>
            )}

            <h2 className="font-semibold text-gray-800 text-sm mb-3">Recent Transactions</h2>

            {transactions.length === 0 && (
              <EmptyState title="No transactions yet" subtitle="Your wallet activity will show up here" />
            )}

            {transactions.map((t) => (
              <div
                key={t._id}
                className="flex items-center justify-between bg-white rounded-2xl p-3.5 mb-2.5 border border-gray-100"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center ${
                      t.amount > 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-500'
                    }`}
                  >
                    {t.amount > 0 ? (
                      <ArrowDownLeft className="w-4 h-4" />
                    ) : (
                      <ArrowUpRight className="w-4 h-4" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">{t.description}</p>
                    <p className="text-gray-400 text-xs">
                      {new Date(t.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <span
                  className={`text-sm font-semibold ${t.amount > 0 ? 'text-green-600' : 'text-red-500'}`}
                >
                  {t.amount > 0 ? '+' : ''}
                  {t.amount.toLocaleString()} FCFA
                </span>
              </div>
            ))}
          </>
        )}
      </div>
    </MobileLayout>
  );
}
