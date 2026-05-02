import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { mockDoctors, timeSlots } from '../data/mockData';

const today = new Date().toISOString().split('T')[0];

export default function BookAppointment() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [step, setStep] = useState(1); // 1: details, 2: success
  const [form, setForm] = useState({
    doctor: '',
    date: today,
    time: '',
    reason: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('medidesk_user');
    if (!stored) { navigate('/login'); return; }
    setUser(JSON.parse(stored));
  }, []);

  const validate = () => {
    const e = {};
    if (!form.doctor) e.doctor = 'Please select a doctor.';
    if (!form.date) e.date = 'Please select a date.';
    if (!form.time) e.time = 'Please select a time slot.';
    if (!form.reason.trim()) e.reason = 'Please enter the reason for visit.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      const docObj = mockDoctors.find(d => d.id === parseInt(form.doctor));
      const appointment = {
        id: `A${Date.now()}`,
        doctor: docObj?.name || 'Unknown',
        specialty: docObj?.specialty || '',
        date: form.date,
        time: form.time,
        reason: form.reason,
        status: 'confirmed',
        patient: user?.name,
      };
      const existing = JSON.parse(localStorage.getItem('medidesk_appointments') || '[]');
      localStorage.setItem('medidesk_appointments', JSON.stringify([...existing, appointment]));
      setLoading(false);
      setStep(2);
    }, 800);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6 animate-on-load">
          <Link to="/patient" className="text-sm text-gray-400 hover:text-teal-600 flex items-center gap-1 mb-3">
            ← Back to Dashboard
          </Link>
          <h1 className="font-display text-2xl font-bold text-gray-900">Book Appointment</h1>
          <p className="text-gray-500 text-sm mt-1">Fill in the details to confirm your slot.</p>
        </div>

        {step === 1 && (
          <div className="card animate-on-load shadow-md space-y-5">
            {/* Doctor selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Select Doctor *</label>
              <div className="space-y-2">
                {mockDoctors.map(doc => (
                  <label
                    key={doc.id}
                    className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                      form.doctor === String(doc.id)
                        ? 'border-teal-500 bg-teal-50'
                        : 'border-gray-100 hover:border-gray-300'
                    } ${!doc.available ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <input
                      type="radio"
                      name="doctor"
                      value={doc.id}
                      disabled={!doc.available}
                      checked={form.doctor === String(doc.id)}
                      onChange={e => { setForm({ ...form, doctor: e.target.value }); setErrors({ ...errors, doctor: '' }); }}
                      className="sr-only"
                    />
                    <div className="w-9 h-9 bg-teal-100 rounded-lg flex items-center justify-center text-teal-700 font-bold text-xs flex-shrink-0">
                      {doc.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-gray-800">{doc.name}</p>
                      <p className="text-xs text-gray-500">{doc.specialty}</p>
                    </div>
                    <span className={`badge text-xs ${doc.available ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                      {doc.available ? 'Available' : 'Unavailable'}
                    </span>
                  </label>
                ))}
              </div>
              {errors.doctor && <p className="text-red-500 text-xs mt-1">{errors.doctor}</p>}
            </div>

            {/* Date */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Select Date *</label>
              <input
                type="date"
                className="input-field"
                min={today}
                value={form.date}
                onChange={e => { setForm({ ...form, date: e.target.value }); setErrors({ ...errors, date: '' }); }}
              />
              {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
            </div>

            {/* Time slots */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Select Time Slot *</label>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {timeSlots.map(slot => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => { setForm({ ...form, time: slot }); setErrors({ ...errors, time: '' }); }}
                    className={`py-2 px-2 rounded-xl border text-xs font-semibold transition-all ${
                      form.time === slot
                        ? 'border-teal-500 bg-teal-600 text-white shadow-sm'
                        : 'border-gray-200 text-gray-600 hover:border-teal-300 hover:text-teal-600'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
              {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time}</p>}
            </div>

            {/* Reason */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Reason for Visit *</label>
              <input
                className="input-field"
                placeholder="e.g. Fever, Back pain, Routine checkup..."
                value={form.reason}
                onChange={e => { setForm({ ...form, reason: e.target.value }); setErrors({ ...errors, reason: '' }); }}
              />
              {errors.reason && <p className="text-red-500 text-xs mt-1">{errors.reason}</p>}
            </div>

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full btn-primary py-3 flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"></span>
                  Confirming...
                </>
              ) : (
                '✅ Confirm Appointment'
              )}
            </button>
          </div>
        )}

        {/* Success state */}
        {step === 2 && (
          <div className="card text-center py-10 animate-on-load shadow-md">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">✅</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-2">Appointment Confirmed!</h2>
            <p className="text-gray-500 text-sm mb-6">Your appointment has been successfully booked.</p>

            <div className="bg-gray-50 rounded-xl p-4 text-left space-y-2 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Doctor</span>
                <span className="font-semibold text-gray-800">{mockDoctors.find(d => d.id === parseInt(form.doctor))?.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Date</span>
                <span className="font-semibold text-gray-800">{form.date}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Time</span>
                <span className="font-semibold text-gray-800">{form.time}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Reason</span>
                <span className="font-semibold text-gray-800">{form.reason}</span>
              </div>
            </div>

            <div className="flex gap-3 justify-center flex-wrap">
              <Link to="/patient" className="btn-primary text-sm">
                Go to Dashboard
              </Link>
              <button
                onClick={() => { setStep(1); setForm({ doctor: '', date: today, time: '', reason: '' }); }}
                className="btn-secondary text-sm"
              >
                Book Another
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
