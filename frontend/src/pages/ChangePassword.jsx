import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Check } from 'lucide-react';
import MobileLayout from '../components/MobileLayout';
import BackHeader from '../components/BackHeader';
import FormInput from '../components/FormInput';
import Toast from '../components/Toast';
import useToast from '../hooks/useToast';
import * as authService from '../services/authService';

export default function ChangePassword() {
  const navigate = useNavigate();
  const { toast, showToast, hideToast } = useToast();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [show, setShow] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // these checks just give the user a visual checklist as they type,
  // matching the rules shown in the design mockup
  const checks = [
    { label: 'At least 8 characters', valid: newPassword.length >= 8 },
    { label: 'One uppercase letter', valid: /[A-Z]/.test(newPassword) },
    { label: 'One number', valid: /[0-9]/.test(newPassword) },
    { label: 'One special character', valid: /[^A-Za-z0-9]/.test(newPassword) },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!currentPassword || !newPassword) {
      showToast('Please fill in all fields', 'error');
      return;
    }
    if (newPassword !== confirmPassword) {
      showToast('New passwords do not match', 'error');
      return;
    }
    if (newPassword.length < 6) {
      showToast('New password must be at least 6 characters', 'error');
      return;
    }

    setSubmitting(true);
    try {
      await authService.changePassword({ currentPassword, newPassword });
      showToast('Password updated successfully!');
      setTimeout(() => navigate('/profile'), 1200);
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not update password', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <MobileLayout withNav={false}>
      <BackHeader title="Change Password" />
      <Toast message={toast.message} type={toast.type} onClose={hideToast} />

      <form onSubmit={handleSubmit} className="px-5 py-6">
        <FormInput
          label="Current Password"
          type={show ? 'text' : 'password'}
          placeholder="Enter current password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
        />
        <FormInput
          label="New Password"
          type={show ? 'text' : 'password'}
          placeholder="Enter new password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
        <FormInput
          label="Confirm New Password"
          type={show ? 'text' : 'password'}
          placeholder="Confirm new password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <button
          type="button"
          onClick={() => setShow(!show)}
          className="flex items-center gap-1.5 text-gray-400 text-xs mb-4"
        >
          {show ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          {show ? 'Hide passwords' : 'Show passwords'}
        </button>

        <p className="text-xs font-medium text-gray-600 mb-2">Password must contain:</p>
        <div className="space-y-1.5 mb-6">
          {checks.map((check) => (
            <div key={check.label} className="flex items-center gap-2">
              <div
                className={`w-4 h-4 rounded-full flex items-center justify-center ${
                  check.valid ? 'bg-green-500' : 'bg-gray-200'
                }`}
              >
                {check.valid && <Check className="w-2.5 h-2.5 text-white" />}
              </div>
              <span className={`text-xs ${check.valid ? 'text-gray-700' : 'text-gray-400'}`}>
                {check.label}
              </span>
            </div>
          ))}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-brand-purple text-white font-semibold py-3.5 rounded-2xl disabled:opacity-60"
        >
          {submitting ? 'Updating...' : 'Update Password'}
        </button>
      </form>
    </MobileLayout>
  );
}
