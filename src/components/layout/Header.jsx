import React, { useState, useEffect } from 'react';
import { Plus, Home, Shield, LogOut, Lock } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { adminApi } from '../../api/adminApi.js';

function AdminLoginModal({ isOpen, onClose, onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await adminApi.login(username, password);
      localStorage.setItem('localscore_admin_token', data.token);
      localStorage.setItem('localscore_admin_user', data.username);
      onLoginSuccess(data);
      onClose();
      toast.success('Admin logged in successfully');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      <div className="relative card w-full max-w-sm p-6" style={{ background: '#162119' }}>
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime-300/10">
            <Shield size={20} className="text-lime-300" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Admin Login</h3>
            <p className="text-xs text-slate-400">Sign in to manage matches</p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-400">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-black/20 px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-lime-300/50 focus:outline-none"
              placeholder="Enter username"
              required
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-400">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-black/20 px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-lime-300/50 focus:outline-none"
              placeholder="Enter password"
              required
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-white/10 bg-transparent py-2.5 text-sm font-semibold text-slate-300 hover:bg-white/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 rounded-lg bg-lime-500 py-2.5 text-sm font-semibold text-black hover:bg-lime-400 disabled:opacity-50"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function Header() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('localscore_admin_token');
    setIsAdminLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('localscore_admin_token');
    localStorage.removeItem('localscore_admin_user');
    setIsAdminLoggedIn(false);
    toast.success('Admin logged out');
  };

  const handleLoginSuccess = () => {
    setIsAdminLoggedIn(true);
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 backdrop-blur-xl" style={{ background: 'rgba(11,20,16,.92)' }}>
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link to="/" className="flex min-w-0 items-center gap-3 rounded-xl" aria-label="LocalScore home">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-xl shadow-glow" style={{ background: 'linear-gradient(135deg,#166534,#4d7c0f)' }}>🏏</div>
            <div className="min-w-0">
              <div className="truncate text-lg font-black tracking-tight text-white sm:text-xl">LocalScore</div>
              <div className="text-[10px] font-bold uppercase tracking-[.18em] text-lime-300">Cricket, live</div>
            </div>
          </Link>
          <nav className="flex items-center gap-2 sm:gap-3" aria-label="Main navigation">
            <Link to="/" className={`btn ${isHome ? 'btn-secondary' : 'text-slate-300 hover:text-white'} min-h-10 px-3 py-2 text-sm`} aria-current={isHome ? 'page' : undefined}><Home size={16}/><span className="hidden sm:inline">Home</span></Link>
            {isAdminLoggedIn ? (
              <>
                <div className="flex items-center gap-2 rounded-lg bg-lime-300/10 px-3 py-2 text-xs font-semibold text-lime-300 border border-lime-300/20">
                  <Shield size={14} />
                  <span className="hidden sm:inline">Admin Active</span>
                </div>
                <button onClick={handleLogout} className="btn min-h-10 px-3 py-2 text-sm text-red-400 hover:text-red-300" title="Logout">
                  <LogOut size={16} />
                </button>
              </>
            ) : (
              <button
                onClick={() => setShowLoginModal(true)}
                className="btn min-h-10 px-3 py-2 text-sm border border-white/20 text-slate-300 hover:text-white hover:border-white/40"
                title="Admin Login"
              >
                <Shield size={16} />
                <span className="hidden sm:inline">Admin</span>
              </button>
            )}
            <Link to="/create" className="btn btn-primary min-h-10 px-3 py-2 text-sm sm:px-4"><Plus size={16}/><span>Create match</span></Link>
          </nav>
        </div>
      </header>
      <AdminLoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </>
  );
}
