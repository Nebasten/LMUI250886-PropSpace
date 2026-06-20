import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '../components/MobileLayout';
import BackHeader from '../components/BackHeader';
import FormInput from '../components/FormInput';
import Toast from '../components/Toast';
import useAuth from '../hooks/useAuth';
import useToast from '../hooks/useToast';
import * as authService from '../services/authService';

export default function EditProfile() {
  const navigate = useNavigate();
  const { user, updateUserInState } = useAuth();
  const { toast, showToast, hideToast } = useToast();

  const [username, setUsername] = useState(user?.username || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username.trim()) {
      showToast('Username cannot be empty', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const updated = await authService.updateProfile({ username, phone, avatar });
      updateUserInState(updated);
      showToast('Profile updated successfully!');
      setTimeout(() => navigate('/profile'), 1000);
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not update profile', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <MobileLayout withNav={false}>
      <BackHeader title="Edit Profile" />
      <Toast message={toast.message} type={toast.type} onClose={hideToast} />

      <div className="px-5 py-6">
        <div className="flex flex-col items-center mb-6">
          <div className="w-20 h-20 rounded-full bg-brand-purple-light flex items-center justify-center text-brand-purple font-bold text-2xl mb-2 overflow-hidden">
            {avatar ? (
              <img src={avatar} alt="avatar" className="w-full h-full object-cover" />
            ) : (
              username?.[0]?.toUpperCase() || 'U'
            )}
          </div>
          <span className="text-brand-purple text-sm font-medium">Change Photo</span>
        </div>

        <form onSubmit={handleSubmit}>
          <FormInput label="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
          <FormInput
            label="Email"
            value={user?.email || ''}
            disabled
            onChange={() => {}}
          />
          <FormInput
            label="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+237 6XX XXX XXX"
          />
          <FormInput
            label="Avatar URL"
            value={avatar}
            onChange={(e) => setAvatar(e.target.value)}
            placeholder="https://example.com/photo.jpg"
          />

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-brand-purple text-white font-semibold py-3.5 rounded-2xl mt-2 disabled:opacity-60"
          >
            {submitting ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </MobileLayout>
  );
}
