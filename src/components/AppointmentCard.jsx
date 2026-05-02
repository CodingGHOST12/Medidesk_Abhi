import React from 'react';

const statusConfig = {
  confirmed: { label: 'Confirmed', cls: 'bg-green-100 text-green-700' },
  pending:   { label: 'Pending',   cls: 'bg-amber-100 text-amber-700' },
  cancelled: { label: 'Cancelled', cls: 'bg-red-100 text-red-700' },
  done:      { label: 'Done',      cls: 'bg-gray-100 text-gray-600' },
  waiting:   { label: 'Waiting',   cls: 'bg-blue-100 text-blue-700' },
  'in-progress': { label: 'In Progress', cls: 'bg-teal-100 text-teal-700' },
};

export function AppointmentCard({ appointment, showActions, onCancel }) {
  const s = statusConfig[appointment.status] || statusConfig.pending;

  return (
    <div className="card-hover animate-on-load">
      <div className="flex items-start justify-between gap-3">
        {/* Doctor avatar */}
        <div className="w-10 h-10 bg-teal-100 rounded-xl flex items-center justify-center text-teal-700 font-bold text-sm flex-shrink-0">
          {appointment.doctor?.split(' ').filter(w => w.startsWith('Dr') === false).slice(0,2).map(w => w[0]).join('') || '👨‍⚕️'}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <p className="font-semibold text-gray-900 text-sm">{appointment.doctor}</p>
            <span className={`badge ${s.cls}`}>{s.label}</span>
          </div>
          <p className="text-xs text-gray-500 mt-0.5">{appointment.specialty}</p>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-xs text-gray-600 flex items-center gap-1">
              <span>📅</span> {appointment.date}
            </span>
            <span className="text-xs text-gray-600 flex items-center gap-1">
              <span>🕐</span> {appointment.time}
            </span>
          </div>
          {appointment.reason && (
            <p className="text-xs text-gray-400 mt-1">Reason: {appointment.reason}</p>
          )}
        </div>
      </div>
      {showActions && appointment.status !== 'done' && appointment.status !== 'cancelled' && (
        <div className="mt-3 pt-3 border-t border-gray-100 flex gap-2">
          <button
            onClick={() => onCancel?.(appointment.id)}
            className="text-xs text-red-500 hover:text-red-700 font-medium transition-colors"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}

export function PatientQueueCard({ patient, isActive, onClick }) {
  const s = statusConfig[patient.status] || statusConfig.waiting;

  return (
    <div
      onClick={onClick}
      className={`p-4 rounded-xl border cursor-pointer transition-all duration-150 ${
        isActive
          ? 'border-teal-400 bg-teal-50 shadow-sm'
          : 'border-gray-100 bg-white hover:border-teal-200 hover:bg-teal-50/30'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-teal-600 rounded-xl flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
          {patient.name.split(' ').map(w => w[0]).join('')}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <p className="font-semibold text-sm text-gray-900 truncate">{patient.name}</p>
            <span className={`badge ${s.cls} flex-shrink-0`}>{s.label}</span>
          </div>
          <p className="text-xs text-gray-500 mt-0.5">{patient.time} · {patient.reason}</p>
        </div>
      </div>
    </div>
  );
}

export default AppointmentCard;
