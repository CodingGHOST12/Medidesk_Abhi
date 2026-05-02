import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('medidesk_user');
    if (stored) setUser(JSON.parse(stored));
  }, [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('medidesk_user');
    setUser(null);
    navigate('/');
  };

  const isLanding = location.pathname === '/';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isLanding && !scrolled
        ? 'bg-transparent'
        : 'bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100'
    }`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center shadow-sm group-hover:bg-teal-700 transition-colors">
              <span className="text-white font-display font-bold text-sm">M</span>
            </div>
            <span className={`font-display font-bold text-lg tracking-tight ${
              isLanding && !scrolled ? 'text-white' : 'text-gray-900'
            }`}>
              Medi<span className="text-teal-500">Desk</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {[
              { to: '/', label: 'Home' },
              { to: '/about', label: 'About' },
            ].map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === to
                    ? 'text-teal-600 bg-teal-50'
                    : isLanding && !scrolled
                    ? 'text-white/80 hover:text-white hover:bg-white/10'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                {label}
              </Link>
            ))}

            {user ? (
              <>
                <Link
                  to={user.role === 'doctor' ? '/doctor' : '/patient'}
                  className="px-3 py-1.5 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                >
                  Dashboard
                </Link>
                <div className="flex items-center gap-2 ml-2 pl-3 border-l border-gray-200">
                  <div className="w-7 h-7 bg-teal-100 rounded-full flex items-center justify-center">
                    <span className="text-teal-700 font-semibold text-xs">
                      {user.name?.[0]?.toUpperCase()}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-gray-700">{user.name}</span>
                  <button onClick={handleLogout} className="ml-1 text-xs text-gray-400 hover:text-red-500 transition-colors">
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <Link to="/login" className="ml-2 btn-primary text-sm py-2 px-4">
                Login
              </Link>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className={`md:hidden p-2 rounded-lg ${isLanding && !scrolled ? 'text-white' : 'text-gray-700'}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <span className={`block h-0.5 bg-current transition-all ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
              <span className={`block h-0.5 bg-current transition-all ${menuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block h-0.5 bg-current transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 py-3 space-y-1 animate-on-load">
            <Link to="/" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/about" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg" onClick={() => setMenuOpen(false)}>About</Link>
            {user ? (
              <>
                <Link to={user.role === 'doctor' ? '/doctor' : '/patient'} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg" onClick={() => setMenuOpen(false)}>Dashboard</Link>
                <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 rounded-lg">Logout</button>
              </>
            ) : (
              <Link to="/login" className="block px-4 py-2 text-sm font-semibold text-teal-600" onClick={() => setMenuOpen(false)}>Login →</Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
