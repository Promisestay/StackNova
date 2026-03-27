import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Navigation2, Mail, Lock, AlertCircle, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-bg-dark text-white flex items-center justify-center relative overflow-hidden">
      {/* Background styling to match landing page */}
      <div className="absolute inset-0 bg-map-pattern opacity-20" style={{ backgroundSize: '24px 24px' }}></div>
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-accent-primary/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent-warning/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-md z-10 px-6">
        {/* Brand Logo */}
        <div className="flex justify-center mb-8">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-12 h-12 rounded-xl bg-bg-solid border border-border-light flex items-center justify-center group-hover:border-accent-primary transition-colors">
              <Navigation2 size={24} className="text-accent-primary" />
            </div>
          </Link>
        </div>

        <div className="glass-panel p-8">
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold mb-2">Welcome Back</h1>
            <p className="text-sm text-slate-400">Log in to your Eco-Route dashboard</p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-lg bg-accent-danger/10 border border-accent-danger/20 flex items-start gap-3">
              <AlertCircle size={20} className="text-accent-danger shrink-0 mt-0.5" />
              <p className="text-sm text-accent-danger">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Email Address</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <Mail size={18} />
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-bg-solid border border-border-light rounded-xl py-3 pl-11 pr-4 text-white focus:outline-none focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-all placeholder:text-slate-600"
                  placeholder="name@company.com"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-slate-400">Password</label>
                <a href="#" className="text-xs text-accent-primary hover:text-accent-hover transition-colors">Forgot password?</a>
              </div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <Lock size={18} />
                </span>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-bg-solid border border-border-light rounded-xl py-3 pl-11 pr-4 text-white focus:outline-none focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-all placeholder:text-slate-600"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-accent-primary text-white font-bold py-3.5 px-4 rounded-xl shadow-glow flex items-center justify-center gap-2 transition-all hover:-translate-y-1 hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none border-none mt-4"
            >
              {isSubmitting ? 'Logging in...' : (
                <>Sign In <ArrowRight size={18} /></>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-400">
            Don't have an account?{' '}
            <Link to="/signup" className="text-accent-primary font-medium hover:text-accent-hover transition-colors">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
