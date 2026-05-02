import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState('patient');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name to continue.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const user = { name: name.trim(), role };
      localStorage.setItem('medidesk_user', JSON.stringify(user));
      navigate(role === 'doctor' ? '/doctor' : '/patient');
    }, 600);
  };

  const demoLogin = (demoRole, demoName) => {
    setRole(demoRole);
    setName(demoName);
    setTimeout(() => {
      const user = { name: demoName, role: demoRole };
      localStorage.setItem('medidesk_user', JSON.stringify(user));
      navigate(demoRole === 'doctor' ? '/doctor' : '/patient');
    }, 300);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-teal-50/30 flex items-center justify-center px-4 pt-16">
      <div className="w-full max-w-md animate-on-load">
        {/* Card */}
        <div className="card shadow-xl border-0">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-14 h-14 hero-gradient rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <span className="text-white font-display font-extrabold text-xl">M</span>
            </div>
            <h1 className="font-display text-2xl font-bold text-gray-900">Welcome to MediDesk</h1>
            <p className="text-gray-500 text-sm mt-1">Sign in to access your dashboard</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Role selector */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">I am a</label>
              <div className="grid grid-cols-2 gap-3">
                {['patient', 'doctor'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`p-3 rounded-xl border-2 font-semibold text-sm transition-all capitalize flex flex-col items-center gap-1.5 ${
                      role === r
                        ? 'border-teal-500 bg-teal-50 text-teal-700'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    <span className="text-2xl">{r === 'patient' ? '👤' : '👨‍⚕️'}</span>
                    <span>{r === 'patient' ? 'Patient' : 'Doctor'}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Name input */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Your Name</label>
              <input
                type="text"
                className="input-field"
                placeholder={role === 'doctor' ? 'Dr. Priya Sharma' : 'Rahul Verma'}
                value={name}
                onChange={(e) => { setName(e.target.value); setError(''); }}
              />
              {error && <p className="text-red-500 text-xs mt-1.5">{error}</p>}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-3 flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"></span>
                  Signing in...
                </>
              ) : (
                <>Continue as {role === 'doctor' ? 'Doctor' : 'Patient'} →</>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-gray-100"></div>
            <span className="text-xs text-gray-400">or try a demo</span>
            <div className="flex-1 h-px bg-gray-100"></div>
          </div>

          {/* Demo logins */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => demoLogin('patient', 'Rahul Verma')}
              className="p-3 rounded-xl border border-gray-200 hover:border-teal-300 hover:bg-teal-50 transition-all text-left"
            >
              <p className="text-xs font-semibold text-gray-700">👤 Demo Patient</p>
              <p className="text-xs text-gray-400 mt-0.5">Rahul Verma</p>
            </button>
            <button
              onClick={() => demoLogin('doctor', 'Dr. Priya Sharma')}
              className="p-3 rounded-xl border border-gray-200 hover:border-teal-300 hover:bg-teal-50 transition-all text-left"
            >
              <p className="text-xs font-semibold text-gray-700">👨‍⚕️ Demo Doctor</p>
              <p className="text-xs text-gray-400 mt-0.5">Dr. Priya Sharma</p>
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 mt-4">
          No account needed — data is stored locally in your browser.
        </p>
      </div>
    </div>
  );
}
