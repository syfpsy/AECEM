import { useState } from 'react';
import { IconMail, IconLock, IconBrandGoogle } from '@tabler/icons-react';
import useAuthStore from '../../stores/useAuthStore';

export default function SignupForm({ onToggle }) {
  const { signUp, signInWithGoogle } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      await signUp(email, password);
      setSuccess(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="text-center space-y-4">
        <h2 className="text-2xl font-bold text-white">Check your email</h2>
        <p className="text-surface-400 text-sm">
          We've sent a confirmation link to <strong className="text-white">{email}</strong>.
          Please check your inbox and verify your account.
        </p>
        <button
          onClick={onToggle}
          className="text-primary-400 hover:text-primary-300 bg-transparent border-none cursor-pointer text-sm"
        >
          Back to sign in
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-2xl font-bold text-white text-center">Create account</h2>
      <p className="text-surface-400 text-center text-sm">Start building your storyboards</p>

      {error && (
        <div className="bg-red-600/20 border border-red-600/50 text-red-300 px-4 py-2 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div className="space-y-3">
        <div className="relative">
          <IconMail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            required
            className="w-full pl-10 pr-4 py-2.5 bg-surface-800 border border-surface-700 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500 transition-colors"
          />
        </div>
        <div className="relative">
          <IconLock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500" />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
            className="w-full pl-10 pr-4 py-2.5 bg-surface-800 border border-surface-700 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500 transition-colors"
          />
        </div>
        <div className="relative">
          <IconLock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500" />
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm password"
            required
            className="w-full pl-10 pr-4 py-2.5 bg-surface-800 border border-surface-700 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500 transition-colors"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 bg-primary-600 hover:bg-primary-500 disabled:opacity-50 text-white rounded-lg text-sm font-medium transition-colors cursor-pointer border-none"
      >
        {loading ? 'Creating account...' : 'Create Account'}
      </button>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-surface-700" />
        </div>
        <div className="relative flex justify-center text-xs">
          <span className="bg-surface-900 px-2 text-surface-500">or</span>
        </div>
      </div>

      <button
        type="button"
        onClick={signInWithGoogle}
        className="w-full py-2.5 bg-surface-800 hover:bg-surface-700 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer border border-surface-700"
      >
        <IconBrandGoogle size={18} />
        Continue with Google
      </button>

      <p className="text-center text-sm text-surface-400">
        Already have an account?{' '}
        <button
          type="button"
          onClick={onToggle}
          className="text-primary-400 hover:text-primary-300 bg-transparent border-none cursor-pointer text-sm"
        >
          Sign in
        </button>
      </p>
    </form>
  );
}
