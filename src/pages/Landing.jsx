import React from 'react';
import { Link } from 'react-router-dom';
import { features, howItWorks } from '../data/mockData';
import { FeatureCard } from '../components/Card';

export default function Landing() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="hero-gradient hero-pattern min-h-screen flex items-center relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-white/5 rounded-full"></div>
          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-white/5 rounded-full"></div>
          <div className="absolute top-1/2 right-1/4 w-2 h-2 bg-white/30 rounded-full"></div>
          <div className="absolute top-1/3 right-1/3 w-1.5 h-1.5 bg-white/20 rounded-full"></div>
          <div className="absolute bottom-1/3 right-1/2 w-1 h-1 bg-white/20 rounded-full"></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-16 w-full">
          <div className="max-w-2xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 text-white/90 border border-white/20 rounded-full px-3 py-1 text-xs font-medium mb-6 fade-in">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse-slow"></span>
              BCA Final Year Project — 2026
            </div>

            {/* Title */}
            <h1 className="font-display text-5xl sm:text-6xl font-extrabold text-white leading-tight mb-4 animate-on-load">
              Medi<span className="text-teal-300">Desk</span>
            </h1>
            <p className="text-xl sm:text-2xl text-teal-100 font-medium mb-3 animate-on-load" style={{ animationDelay: '80ms' }}>
              Smart Clinic Management System
            </p>
            <p className="text-white/70 text-base leading-relaxed mb-8 max-w-lg animate-on-load" style={{ animationDelay: '160ms' }}>
              A modern digital platform for clinics to manage appointments, patients, and prescriptions — replacing paper queues with seamless digital workflows.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 animate-on-load" style={{ animationDelay: '240ms' }}>
              <Link
                to="/book"
                className="inline-flex items-center gap-2 bg-white text-teal-700 font-semibold px-6 py-3 rounded-xl hover:bg-teal-50 transition-all shadow-lg hover:shadow-xl active:scale-95"
              >
                📅 Book Appointment
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 bg-teal-500/20 text-white font-semibold px-6 py-3 rounded-xl border border-white/20 hover:bg-teal-500/30 transition-all active:scale-95"
              >
                Login →
              </Link>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-6 mt-12 animate-on-load" style={{ animationDelay: '320ms' }}>
              {[
                { num: '500+', label: 'Patients Served' },
                { num: '3', label: 'Specialist Doctors' },
                { num: '100%', label: 'Digital Records' },
              ].map(({ num, label }) => (
                <div key={label}>
                  <p className="font-display text-2xl font-bold text-white">{num}</p>
                  <p className="text-xs text-white/60">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold text-teal-600 tracking-widest uppercase">Why MediDesk</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mt-2">
              Everything a clinic needs
            </h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">
              Built for simplicity — doctors manage their day, patients book with ease.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f, i) => (
              <FeatureCard key={f.title} {...f} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold text-teal-600 tracking-widest uppercase">Simple Flow</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mt-2">How it works</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.map((step, i) => (
              <div key={step.step} className="relative">
                {i < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-6 left-full w-full h-px bg-teal-100 z-0" style={{ width: 'calc(100% - 2rem)', left: '3.5rem' }}></div>
                )}
                <div className="card relative z-10">
                  <div className="w-12 h-12 hero-gradient rounded-xl flex items-center justify-center mb-4">
                    <span className="font-display font-bold text-white text-sm">{step.step}</span>
                  </div>
                  <h3 className="font-display font-semibold text-gray-900 mb-1">{step.title}</h3>
                  <p className="text-sm text-gray-500">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="py-16 hero-gradient">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            Ready to experience digital healthcare?
          </h2>
          <p className="text-teal-100 mb-8">Login as a patient or doctor and explore the full system.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/login" className="bg-white text-teal-700 font-semibold px-8 py-3 rounded-xl hover:bg-teal-50 transition-all shadow-lg active:scale-95">
              Get Started
            </Link>
            <Link to="/about" className="text-white border border-white/30 font-semibold px-8 py-3 rounded-xl hover:bg-white/10 transition-all active:scale-95">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-800 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-teal-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs">M</span>
            </div>
            <span className="font-display font-bold text-white">MediDesk</span>
          </div>
          <p className="text-gray-400 text-sm">BCA Final Year Project — 2026. Built with React + Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
}
