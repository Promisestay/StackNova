import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Navigation2, Mail, Lock, User, Building2, AlertCircle, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const navigate = useNavigate();
  const { signup } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      setIsSubmitting(false);
      return;
    }

    try {
      await signup(name, email, password, companyName);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-bg-dark text-white flex items-center justify-center relative overflow-hidden py-12">
      {/* Background styling */}
      <div className="absolute inset-0 bg-map-pattern opacity-20" style={{ backgroundSize: '24px 24px' }}></div>
      <div className="absolute -top-60 -right-60 w-[500px] h-[500px] bg-accent-primary/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/2 -left-40 w-80 h-80 bg-accent-warning/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-lg z-10 px-6">
        {/* Brand Logo */}
        <div className="flex justify-center mb-8">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-12 h-12 rounded-xl bg-bg-solid border border-border-light flex items-center justify-center group-hover:border-accent-primary transition-colors">
              <Navigation2 size={24} className="text-accent-primary" />
            </div>
            <span className="text-xl font-bold tracking-tight mt-1 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300">Eco-Route</span>
          </Link>
        </div>

        <div className="glass-panel p-8 md:p-10">
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold mb-2">Create your account</h1>
            <p className="text-sm text-slate-400">Start optimizing your fleet routes today</p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-lg bg-accent-danger/10 border border-accent-danger/20 flex items-start gap-3">
              <AlertCircle size={20} className="text-accent-danger shrink-0 mt-0.5" />
              <p className="text-sm text-accent-danger">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Full Name</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                    <User size={18} />
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-bg-solid border border-border-light rounded-xl py-3 pl-11 pr-4 text-white focus:outline-none focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-all placeholder:text-slate-600"
                    placeholder="Jane Doe"
                  />
                </div>
              </div>

              {/* Company (Optional) */}
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Fleet / Company</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                    <Building2 size={18} />
                  </span>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full bg-bg-solid border border-border-light rounded-xl py-3 pl-11 pr-4 text-white focus:outline-none focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-all placeholder:text-slate-600"
                    placeholder="Optional"
                  />
                </div>
              </div>
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2 mt-4">Work Email</label>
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

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2 mt-4">Secure Password</label>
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
                  placeholder="At least 6 characters"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-accent-primary text-white font-bold py-3.5 px-4 rounded-xl shadow-glow flex items-center justify-center gap-2 transition-all hover:-translate-y-1 hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none border-none mt-6"
            >
              {isSubmitting ? 'Creating account...' : (
                <>Get Started <ArrowRight size={18} /></>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="text-accent-primary font-medium hover:text-accent-hover transition-colors">
              Log in instead
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
