import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { mockAppointments, mockMedicalHistory } from '../data/mockData';
import { AppointmentCard } from '../components/AppointmentCard';
import { StatCard } from '../components/Card';

export default function PatientDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [activeTab, setActiveTab] = useState('appointments');

  useEffect(() => {
    const stored = localStorage.getItem('medidesk_user');
    if (!stored) { navigate('/login'); return; }
    const u = JSON.parse(stored);
    if (u.role !== 'patient') { navigate('/doctor'); return; }
    setUser(u);

    // Merge mock + localStorage appointments
    const saved = JSON.parse(localStorage.getItem('medidesk_appointments') || '[]');
    setAppointments([...mockAppointments, ...saved]);
  }, []);

  const cancelAppointment = (id) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'cancelled' } : a));
  };

  const upcoming = appointments.filter(a => a.status !== 'cancelled' && a.status !== 'done');
  const past = appointments.filter(a => a.status === 'done' || a.status === 'cancelled');

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="page-container">
        {/* Welcome header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="animate-on-load">
            <p className="text-sm text-teal-600 font-semibold">Good morning 👋</p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-gray-900 mt-0.5">
              {user.name}
            </h1>
            <p className="text-gray-500 text-sm mt-1">Here's your health overview for today.</p>
          </div>
          <div className="flex gap-2 animate-on-load" style={{ animationDelay: '80ms' }}>
            <Link to="/book" className="btn-primary flex items-center gap-2 text-sm">
              📅 Book Appointment
            </Link>
            <Link to="/prescription" className="btn-secondary flex items-center gap-2 text-sm">
              💊 Prescription
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { icon: '📅', label: 'Total Appointments', value: appointments.length, color: 'teal' },
            { icon: '✅', label: 'Upcoming', value: upcoming.length, color: 'green' },
            { icon: '📋', label: 'Medical Records', value: mockMedicalHistory.length, color: 'blue' },
            { icon: '💊', label: 'Prescriptions', value: 2, color: 'amber' },
          ].map((s, i) => (
            <div key={s.label} className="animate-on-load" style={{ animationDelay: `${i * 60}ms` }}>
              <StatCard {...s} />
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit mb-6">
          {['appointments', 'history'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all capitalize ${
                activeTab === tab
                  ? 'bg-white text-teal-700 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab === 'appointments' ? '📅 Appointments' : '📋 Medical History'}
            </button>
          ))}
        </div>

        {/* Appointments tab */}
        {activeTab === 'appointments' && (
          <div className="space-y-6">
            {upcoming.length > 0 && (
              <div>
                <h2 className="font-display text-lg font-bold text-gray-800 mb-3">
                  Upcoming Appointments
                  <span className="ml-2 text-sm font-normal text-gray-400">({upcoming.length})</span>
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {upcoming.map(a => (
                    <AppointmentCard key={a.id} appointment={a} showActions onCancel={cancelAppointment} />
                  ))}
                </div>
              </div>
            )}

            {past.length > 0 && (
              <div>
                <h2 className="font-display text-lg font-bold text-gray-800 mb-3">Past Appointments</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {past.map(a => (
                    <AppointmentCard key={a.id} appointment={a} />
                  ))}
                </div>
              </div>
            )}

            {appointments.length === 0 && (
              <div className="card text-center py-12">
                <p className="text-4xl mb-3">📅</p>
                <p className="font-semibold text-gray-700">No appointments yet</p>
                <p className="text-gray-400 text-sm mt-1">Book your first appointment to get started.</p>
                <Link to="/book" className="btn-primary inline-block mt-4 text-sm">Book Now</Link>
              </div>
            )}
          </div>
        )}

        {/* Medical history tab */}
        {activeTab === 'history' && (
          <div>
            <h2 className="font-display text-lg font-bold text-gray-800 mb-4">Medical History</h2>
            <div className="card overflow-hidden p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      {['Date', 'Doctor', 'Diagnosis', 'Treatment', 'Status'].map(h => (
                        <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {mockMedicalHistory.map((record) => (
                      <tr key={record.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-5 py-4 text-gray-600 font-mono text-xs">{record.date}</td>
                        <td className="px-5 py-4 font-medium text-gray-800">{record.doctor}</td>
                        <td className="px-5 py-4 text-gray-600">{record.diagnosis}</td>
                        <td className="px-5 py-4 text-gray-500 max-w-[160px] truncate">{record.treatment}</td>
                        <td className="px-5 py-4">
                          <span className={`badge ${
                            record.status === 'Recovered'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-amber-100 text-amber-700'
                          }`}>
                            {record.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-6 card bg-teal-50 border-teal-100">
              <div className="flex items-start gap-3">
                <span className="text-2xl">💊</span>
                <div>
                  <p className="font-semibold text-teal-800">View Latest Prescription</p>
                  <p className="text-sm text-teal-600 mt-0.5">Your most recent prescription from Dr. Priya Sharma is ready.</p>
                  <Link to="/prescription" className="inline-block mt-3 btn-primary text-xs py-1.5 px-4">
                    View Prescription
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
