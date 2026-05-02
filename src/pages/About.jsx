import React from 'react';
import { Link } from 'react-router-dom';

const techStack = [
  { name: 'React.js', icon: '⚛️', desc: 'Frontend UI library for building component-based interfaces.' },
  { name: 'Vite', icon: '⚡', desc: 'Lightning-fast build tool and dev server.' },
  { name: 'Tailwind CSS', icon: '🎨', desc: 'Utility-first CSS framework for rapid UI development.' },
  { name: 'React Router', icon: '🔀', desc: 'Client-side routing between pages.' },
  { name: 'localStorage', icon: '💾', desc: 'Browser storage for persisting appointments and prescriptions.' },
];

const problems = [
  { icon: '📄', title: 'Paper-based records', desc: 'Patient files get lost, damaged, or are difficult to access quickly during emergencies.' },
  { icon: '⏳', title: 'Long waiting queues', desc: 'Patients wait hours without any visibility into their position in the queue.' },
  { icon: '💊', title: 'Handwritten prescriptions', desc: 'Illegible handwriting causes medical errors and prescription misuse.' },
  { icon: '📞', title: 'Phone-only booking', desc: 'Appointments require calling during clinic hours, causing missed opportunities.' },
];

const solutions = [
  { icon: '🗂️', title: 'Digital Records', desc: 'Every visit, diagnosis, and prescription stored digitally and instantly accessible.' },
  { icon: '📅', title: 'Online Booking', desc: 'Patients book from anywhere at any time — no phone calls needed.' },
  { icon: '💻', title: 'Doctor Dashboard', desc: 'Doctors see their full queue, manage patients, and issue digital prescriptions.' },
  { icon: '🔒', title: 'Secure & Private', desc: 'Role-based access ensures patients and doctors only see what they should.' },
];

export default function About() {
  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 to-teal-900 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center animate-on-load">
          <span className="inline-block bg-teal-400/20 text-teal-300 border border-teal-500/30 rounded-full px-3 py-1 text-xs font-semibold mb-4">
            BCA Final Year Project — 2026
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-4">
            About <span className="text-teal-400">MediDesk</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
            A smart, digital clinic management system built to replace manual paper-based workflows with a clean, fast, and reliable web application.
          </p>
        </div>
      </section>

      {/* Project overview */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="animate-on-load">
              <span className="text-xs font-semibold text-teal-600 tracking-widest uppercase">The Project</span>
              <h2 className="font-display text-3xl font-bold text-gray-900 mt-2 mb-4">
                What is MediDesk?
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                MediDesk is a frontend-only web application that demonstrates how a modern clinic management system should work. It simulates appointment booking, patient management, prescription generation, and medical history tracking.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Built as a BCA final year project, it showcases full-stack thinking with React.js, component architecture, state management, and client-side data persistence.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 animate-on-load" style={{ animationDelay: '100ms' }}>
              {[
                { num: '7', label: 'Pages' },
                { num: '4', label: 'Core Features' },
                { num: '100%', label: 'Frontend Only' },
                { num: '0', label: 'Backend Needed' },
              ].map(({ num, label }) => (
                <div key={label} className="card text-center">
                  <p className="font-display text-3xl font-extrabold text-teal-600">{num}</p>
                  <p className="text-sm text-gray-500 mt-1">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="py-16 bg-red-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold text-red-500 tracking-widest uppercase">The Problem</span>
            <h2 className="font-display text-3xl font-bold text-gray-900 mt-2">What's wrong with current clinics?</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {problems.map((p, i) => (
              <div key={p.title} className="bg-white rounded-2xl p-5 border border-red-100 animate-on-load" style={{ animationDelay: `${i * 60}ms` }}>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{p.icon}</span>
                  <div>
                    <p className="font-semibold text-gray-900">{p.title}</p>
                    <p className="text-sm text-gray-500 mt-1">{p.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="py-16 bg-teal-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold text-teal-600 tracking-widest uppercase">The Solution</span>
            <h2 className="font-display text-3xl font-bold text-gray-900 mt-2">How MediDesk solves it</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {solutions.map((s, i) => (
              <div key={s.title} className="bg-white rounded-2xl p-5 border border-teal-100 animate-on-load" style={{ animationDelay: `${i * 60}ms` }}>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{s.icon}</span>
                  <div>
                    <p className="font-semibold text-gray-900">{s.title}</p>
                    <p className="text-sm text-gray-500 mt-1">{s.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech stack */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold text-teal-600 tracking-widest uppercase">Technologies Used</span>
            <h2 className="font-display text-3xl font-bold text-gray-900 mt-2">Tech Stack</h2>
          </div>
          <div className="space-y-3">
            {techStack.map((t, i) => (
              <div key={t.name} className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100 animate-on-load" style={{ animationDelay: `${i * 60}ms` }}>
                <span className="text-2xl">{t.icon}</span>
                <div>
                  <p className="font-semibold text-gray-900">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* System flow */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold text-teal-600 tracking-widest uppercase">System Architecture</span>
            <h2 className="font-display text-3xl font-bold text-gray-900 mt-2">Application Flow</h2>
          </div>
          <div className="card">
            <div className="space-y-4">
              {[
                { from: 'Landing Page (/)', to: 'Login Page (/login)', desc: 'User clicks Login or Book Appointment' },
                { from: 'Login Page', to: 'Patient Dashboard (/patient)', desc: 'Patient logs in → sees appointments + history' },
                { from: 'Login Page', to: 'Doctor Dashboard (/doctor)', desc: 'Doctor logs in → sees queue + prescription form' },
                { from: 'Patient Dashboard', to: 'Book Appointment (/book)', desc: 'Patient selects doctor, date, time slot' },
                { from: 'Doctor Dashboard', to: 'Prescription (/prescription)', desc: 'Doctor generates → patient views digital prescription' },
              ].map((flow, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                  <span className="w-6 h-6 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap text-sm">
                      <span className="font-mono text-xs bg-gray-100 px-2 py-0.5 rounded text-gray-700">{flow.from}</span>
                      <span className="text-gray-400">→</span>
                      <span className="font-mono text-xs bg-teal-50 px-2 py-0.5 rounded text-teal-700">{flow.to}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{flow.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 hero-gradient">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="font-display text-2xl font-bold text-white mb-3">Explore the System</h2>
          <p className="text-teal-100 text-sm mb-6">Login as a patient or doctor to see the full functionality.</p>
          <Link to="/login" className="bg-white text-teal-700 font-semibold px-6 py-3 rounded-xl hover:bg-teal-50 transition-all shadow-lg inline-block">
            Try MediDesk →
          </Link>
        </div>
      </section>
    </div>
  );
}
