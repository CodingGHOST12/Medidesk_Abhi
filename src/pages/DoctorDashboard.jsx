import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { mockPatients } from '../data/mockData';
import { PatientQueueCard } from '../components/AppointmentCard';
import { StatCard } from '../components/Card';

const defaultRx = { medicine: '', dosage: '', frequency: '', duration: '', notes: '' };

export default function DoctorDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [patients, setPatients] = useState(mockPatients);
  const [selected, setSelected] = useState(mockPatients[0]);
  const [rx, setRx] = useState(defaultRx);
  const [rxSaved, setRxSaved] = useState(false);
  const [savedRxs, setSavedRxs] = useState({});
  const [activeTab, setActiveTab] = useState('queue');

  useEffect(() => {
    const stored = localStorage.getItem('medidesk_user');
    if (!stored) { navigate('/login'); return; }
    const u = JSON.parse(stored);
    if (u.role !== 'doctor') { navigate('/patient'); return; }
    setUser(u);

    const existing = JSON.parse(localStorage.getItem('medidesk_rxs') || '{}');
    setSavedRxs(existing);
  }, []);

  const handlePatientClick = (p) => {
    setSelected(p);
    setRxSaved(false);
    const existing = JSON.parse(localStorage.getItem('medidesk_rxs') || '{}');
    setRx(existing[p.id] || defaultRx);
  };

  const handleGenerateRx = () => {
    if (!rx.medicine.trim()) return;
    const updated = { ...savedRxs, [selected.id]: { ...rx, patient: selected.name, doctor: user.name, date: new Date().toISOString().split('T')[0] } };
    localStorage.setItem('medidesk_rxs', JSON.stringify(updated));
    setSavedRxs(updated);

    // Mark patient as done
    setPatients(prev => prev.map(p => p.id === selected.id ? { ...p, status: 'done' } : p));
    setSelected(prev => ({ ...prev, status: 'done' }));
    setRxSaved(true);
  };

  const waiting = patients.filter(p => p.status === 'waiting').length;
  const inProgress = patients.filter(p => p.status === 'in-progress').length;
  const done = patients.filter(p => p.status === 'done').length;

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="page-container">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="animate-on-load">
            <p className="text-sm text-teal-600 font-semibold">Doctor Portal</p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-gray-900 mt-0.5">
              {user.name}
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <div className="animate-on-load" style={{ animationDelay: '80ms' }}>
            <span className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-sm font-semibold">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse-slow"></span>
              On Duty
            </span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { icon: '👥', label: "Today's Patients", value: patients.length, color: 'teal' },
            { icon: '⏳', label: 'Waiting', value: waiting, color: 'amber' },
            { icon: '🩺', label: 'In Progress', value: inProgress, color: 'blue' },
            { icon: '✅', label: 'Completed', value: done, color: 'green' },
          ].map((s, i) => (
            <div key={s.label} className="animate-on-load" style={{ animationDelay: `${i * 60}ms` }}>
              <StatCard {...s} />
            </div>
          ))}
        </div>

        {/* Tabs (mobile) */}
        <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit mb-6 lg:hidden">
          {['queue', 'prescription'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all capitalize ${
                activeTab === tab ? 'bg-white text-teal-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab === 'queue' ? '👥 Queue' : '💊 Prescription'}
            </button>
          ))}
        </div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Patient queue */}
          <div className={`lg:col-span-2 ${activeTab === 'prescription' ? 'hidden lg:block' : ''}`}>
            <div className="card h-full">
              <h2 className="font-display font-bold text-gray-900 mb-4 flex items-center justify-between">
                Patient Queue
                <span className="text-sm font-normal text-gray-400">{patients.length} total</span>
              </h2>
              <div className="space-y-2">
                {patients.map(p => (
                  <PatientQueueCard
                    key={p.id}
                    patient={p}
                    isActive={selected?.id === p.id}
                    onClick={() => handlePatientClick(p)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right panel */}
          <div className={`lg:col-span-3 ${activeTab === 'queue' ? 'hidden lg:block' : ''}`}>
            {selected ? (
              <div className="space-y-4">
                {/* Patient details */}
                <div className="card animate-on-load">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 hero-gradient rounded-2xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                      {selected.name.split(' ').map(w => w[0]).join('')}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2 flex-wrap">
                        <div>
                          <h3 className="font-display text-xl font-bold text-gray-900">{selected.name}</h3>
                          <p className="text-gray-500 text-sm">ID: {selected.id} · Age {selected.age} · Blood {selected.blood}</p>
                        </div>
                        <span className={`badge ${
                          selected.status === 'done' ? 'bg-gray-100 text-gray-600' :
                          selected.status === 'in-progress' ? 'bg-teal-100 text-teal-700' :
                          'bg-amber-100 text-amber-700'
                        }`}>
                          {selected.status === 'in-progress' ? 'In Progress' : selected.status.charAt(0).toUpperCase() + selected.status.slice(1)}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-4 mt-3">
                        <div>
                          <p className="text-xs text-gray-400">Appointment</p>
                          <p className="text-sm font-semibold text-gray-700">{selected.time}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-400">Reason</p>
                          <p className="text-sm font-semibold text-gray-700">{selected.reason}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-400">Contact</p>
                          <p className="text-sm font-semibold text-gray-700">{selected.phone}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Prescription form */}
                <div className="card animate-on-load" style={{ animationDelay: '80ms' }}>
                  <h3 className="font-display font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span>💊</span> Write Prescription
                  </h3>

                  {rxSaved && (
                    <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-xl flex items-center gap-2">
                      <span className="text-green-500">✅</span>
                      <p className="text-sm text-green-700 font-medium">Prescription saved successfully!</p>
                      <Link to="/prescription" className="ml-auto text-xs text-teal-600 font-semibold hover:underline">View →</Link>
                    </div>
                  )}

                  <div className="space-y-3">
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1.5">Medicine Name *</label>
                        <input
                          className="input-field text-sm"
                          placeholder="e.g. Paracetamol 500mg"
                          value={rx.medicine}
                          onChange={e => setRx({ ...rx, medicine: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1.5">Dosage</label>
                        <input
                          className="input-field text-sm"
                          placeholder="e.g. 1 tablet"
                          value={rx.dosage}
                          onChange={e => setRx({ ...rx, dosage: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1.5">Frequency</label>
                        <select
                          className="input-field text-sm"
                          value={rx.frequency}
                          onChange={e => setRx({ ...rx, frequency: e.target.value })}
                        >
                          <option value="">Select frequency</option>
                          <option>Once daily</option>
                          <option>Twice daily</option>
                          <option>Three times daily</option>
                          <option>As needed</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1.5">Duration</label>
                        <input
                          className="input-field text-sm"
                          placeholder="e.g. 5 days"
                          value={rx.duration}
                          onChange={e => setRx({ ...rx, duration: e.target.value })}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">Doctor's Notes</label>
                      <textarea
                        className="input-field text-sm resize-none"
                        rows={3}
                        placeholder="Additional instructions, diet, follow-up..."
                        value={rx.notes}
                        onChange={e => setRx({ ...rx, notes: e.target.value })}
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleGenerateRx}
                    disabled={!rx.medicine.trim()}
                    className="mt-4 btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    ✅ Generate Prescription
                  </button>
                </div>
              </div>
            ) : (
              <div className="card flex items-center justify-center h-48 text-center">
                <div>
                  <p className="text-3xl mb-2">👈</p>
                  <p className="text-gray-500">Select a patient from the queue</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
