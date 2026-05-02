import React from 'react';

// Generic stat card
export function StatCard({ icon, label, value, color = 'teal', sub }) {
  const colors = {
    teal: 'bg-teal-50 text-teal-700 border-teal-100',
    blue: 'bg-blue-50 text-blue-700 border-blue-100',
    green: 'bg-green-50 text-green-700 border-green-100',
    amber: 'bg-amber-50 text-amber-700 border-amber-100',
    red: 'bg-red-50 text-red-700 border-red-100',
  };

  return (
    <div className={`card stat-card ${colors[color]}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium opacity-70">{label}</p>
          <p className="text-3xl font-display font-bold mt-1">{value}</p>
          {sub && <p className="text-xs mt-1 opacity-60">{sub}</p>}
        </div>
        <span className="text-2xl">{icon}</span>
      </div>
    </div>
  );
}

// Feature card for landing page
export function FeatureCard({ icon, title, desc, delay = 0 }) {
  return (
    <div
      className="card-hover animate-on-load group"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:bg-teal-100 transition-colors">
        {icon}
      </div>
      <h3 className="font-display font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
    </div>
  );
}

// Medicine item in prescription
export function MedicineRow({ medicine, index }) {
  return (
    <div className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100">
      <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
        {index + 1}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-gray-900">{medicine.name}</p>
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
          <span className="text-xs text-gray-500">💊 {medicine.dosage}</span>
          <span className="text-xs text-gray-500">🔁 {medicine.frequency}</span>
          <span className="text-xs text-gray-500">📅 {medicine.duration}</span>
          <span className="text-xs text-gray-500">🕐 {medicine.timing}</span>
        </div>
      </div>
    </div>
  );
}

// Default export
export default function Card({ children, className = '' }) {
  return (
    <div className={`card ${className}`}>
      {children}
    </div>
  );
}
