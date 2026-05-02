import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { mockPrescription } from '../data/mockData';
import { MedicineRow } from '../components/Card';

export default function Prescription() {
  const [user, setUser] = useState(null);
  const [rx, setRx] = useState(mockPrescription);

  useEffect(() => {
    const stored = localStorage.getItem('medidesk_user');
    if (stored) setUser(JSON.parse(stored));

    // Check if there's a doctor-generated prescription
    const rxs = JSON.parse(localStorage.getItem('medidesk_rxs') || '{}');
    const first = Object.values(rxs)[0];
    if (first && first.medicine) {
      setRx({
        ...mockPrescription,
        patient: first.patient || mockPrescription.patient,
        doctor: first.doctor || mockPrescription.doctor,
        date: first.date || mockPrescription.date,
        medicines: [{
          name: first.medicine,
          dosage: first.dosage || 'As directed',
          frequency: first.frequency || 'As directed',
          duration: first.duration || 'As directed',
          timing: 'After meals',
        }],
        notes: first.notes || mockPrescription.notes,
      });
    }
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Nav */}
        <div className="flex items-center justify-between mb-6 animate-on-load">
          <Link to={user?.role === 'doctor' ? '/doctor' : '/patient'} className="text-sm text-gray-400 hover:text-teal-600 flex items-center gap-1">
            ← Back
          </Link>
          <div className="flex gap-2">
            <button
              onClick={handlePrint}
              className="btn-secondary text-sm flex items-center gap-1.5 print:hidden"
            >
              🖨️ Print
            </button>
            <button
              onClick={() => alert('In a real system, this would generate and download a PDF file.')}
              className="btn-primary text-sm flex items-center gap-1.5 print:hidden"
            >
              ⬇️ Download PDF
            </button>
          </div>
        </div>

        {/* Prescription card */}
        <div className="card shadow-xl border-0 animate-on-load" style={{ animationDelay: '80ms' }} id="prescription-card">
          {/* Header band */}
          <div className="hero-gradient -mx-6 -mt-6 px-6 pt-6 pb-5 mb-6 rounded-t-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                    <span className="text-white font-display font-bold text-sm">M</span>
                  </div>
                  <span className="font-display text-white font-bold text-lg">MediDesk</span>
                </div>
                <p className="text-teal-100 text-xs">{rx.clinic}</p>
              </div>
              <div className="text-right">
                <p className="text-teal-200 text-xs">Prescription ID</p>
                <p className="font-mono text-white font-semibold text-sm">{rx.id}</p>
                <p className="text-teal-200 text-xs mt-1">{rx.date}</p>
              </div>
            </div>
          </div>

          {/* Patient & Doctor info */}
          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Patient</p>
              <p className="font-display font-bold text-gray-900 text-lg">{rx.patient}</p>
              <div className="flex gap-3 mt-1">
                <span className="text-xs text-gray-500">Age: {rx.patientAge}</span>
                <span className="text-xs text-gray-500">Blood: {rx.patientBlood}</span>
              </div>
            </div>
            <div className="bg-teal-50 rounded-xl p-4">
              <p className="text-xs font-semibold text-teal-500 uppercase tracking-wider mb-2">Prescribed By</p>
              <p className="font-display font-bold text-teal-900 text-lg">{rx.doctor}</p>
              <p className="text-xs text-teal-600 mt-1">{rx.doctorSpecialty}</p>
            </div>
          </div>

          {/* Diagnosis */}
          <div className="mb-5">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Diagnosis</p>
            <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3">
              <p className="text-amber-800 font-semibold">{rx.diagnosis}</p>
            </div>
          </div>

          {/* Medicines */}
          <div className="mb-5">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
              Medicines ({rx.medicines.length})
            </p>
            <div className="space-y-2">
              {rx.medicines.map((med, i) => (
                <MedicineRow key={i} medicine={med} index={i} />
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="mb-5">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Doctor's Notes</p>
            <div className="border-l-4 border-teal-400 bg-teal-50 pl-4 py-3 rounded-r-xl">
              <p className="text-teal-800 text-sm leading-relaxed">{rx.notes}</p>
            </div>
          </div>

          {/* Follow-up */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div>
              <p className="text-xs text-gray-400">Follow-up Visit</p>
              <p className="font-semibold text-gray-800">{rx.followUp}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-400">Status</p>
              <span className="badge bg-green-100 text-green-700">Valid</span>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
            <p className="text-xs text-gray-400">Digitally issued via MediDesk · Not valid without system verification</p>
            <div className="w-16 h-8 border-2 border-dashed border-gray-200 rounded flex items-center justify-center">
              <p className="text-xs text-gray-300">Seal</p>
            </div>
          </div>
        </div>

        {/* Info note */}
        <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-xl text-sm text-blue-700 animate-on-load" style={{ animationDelay: '160ms' }}>
          ℹ️ In the full production version, the "Download PDF" button would generate a proper PDF with the clinic's letterhead and doctor's digital signature.
        </div>
      </div>
    </div>
  );
}
