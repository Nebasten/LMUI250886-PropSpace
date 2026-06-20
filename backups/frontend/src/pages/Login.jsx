import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import MobileLayout from '../components/MobileLayout';
import FormInput from '../components/FormInput';
import useAuth from '../hooks/useAuth';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  // simple frontend validation before we even hit the api
  const validate = () => {
    const newErrors = {};
    if (!email.trim()) newErrors.email = 'Email or phone is required';
    if (!password) newErrors.password = 'Password is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    if (!validate()) return;

    setLoading(true);
    try {
      await login(email, password);
      navigate('/home');
    } catch (err) {
      // show whatever message the backend gave us, or a generic fallback
      setApiError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <MobileLayout withNav={false}>
      <div className="px-6 pt-14 pb-8">
        <h1 className="text-2xl font-bold text-gray-800">Welcome Back 👋</h1>
        <p className="text-gray-400 text-sm mt-1">Login to continue to PropSpace</p>

        {/* tab switcher between login and signup */}
        <div className="flex gap-6 mt-6 mb-6 border-b border-gray-100">
          <button className="text-brand-purple font-semibold pb-2 border-b-2 border-brand-purple text-sm">
            Login
          </button>
          <Link to="/signup" className="text-gray-400 font-semibold pb-2 text-sm">
            Sign Up
          </Link>
        </div>

        {apiError && (
          <div className="bg-red-50 text-red-600 text-sm px-4 py-2.5 rounded-xl mb-4">
            {apiError}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <FormInput
            placeholder="Email or Phone Number"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
          />

          <div className="relative">
            <FormInput
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-3.5 text-gray-400"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          <div className="text-right mb-5">
            <span className="text-brand-purple text-sm font-medium">Forgot Password?</span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand-purple text-white font-semibold py-3.5 rounded-2xl disabled:opacity-60"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="text-center text-gray-400 text-xs my-5">Or continue with</p>

        {/* these social buttons are just for show, matching the design - not wired to real OAuth */}
        <div className="flex justify-center gap-4">
          {['G', 'f', '🍎'].map((label, i) => (
            <button
              key={i}
              type="button"
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 font-semibold"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </MobileLayout>
  );
}
