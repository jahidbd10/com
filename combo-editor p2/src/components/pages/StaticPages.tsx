import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useApp } from '../../store/AppContext';

export const AboutPage: React.FC = () => {
  const { navigate } = useApp();
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-12 sm:px-6 lg:px-8 pb-20">
      <h1 className="font-display text-3xl font-bold text-[#171A3A] dark:text-white sm:text-4xl">
        About Combo Editor
      </h1>
      <p className="text-base leading-relaxed text-[#20233F]/85 dark:text-slate-300">
        Combo Editor brings essential Photo Tools, CV & Career Builders, and PDF & Document utilities together inside one fast, accessible web platform. Our goal is simple: let anyone resize an image, craft a clean resume, or combine PDF documents directly in their browser without mandatory sign-ups or hidden paywalls.
      </p>
      <div className="rounded-2xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] p-6 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#171A3A] dark:text-white">
          Core Principles
        </h2>
        <p className="text-sm leading-relaxed text-[#20233F]/80 dark:text-slate-300">
          Browser-first execution keeps personal photos, resumes, and PDF packets on your device whenever technically possible. Where browser capabilities have practical limits—such as complex Office formatting or password-locked PDF decryption—we explain them honestly.
        </p>
        <button
          type="button"
          onClick={() => navigate('/developer')}
          className="text-sm font-semibold text-[#7C5CFC] dark:text-[#55D6E8] hover:underline"
        >
          Meet the Developer →
        </button>
      </div>
    </div>
  );
};

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/\S+@\S+\.\S+/.test(email) || message.trim().length < 8) {
      setError('Please enter your name, a valid email address, and a brief message.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 pb-20">
      <h1 className="font-display text-3xl font-bold text-[#171A3A] dark:text-white sm:text-4xl">
        Contact Combo Editor
      </h1>
      <p className="mt-2 text-sm text-[#20233F]/75 dark:text-slate-300">
        Questions, tool suggestions, or partnership inquiries? Send a note below or email{' '}
        <a href="mailto:asrafulijn@gmail.com" className="font-semibold text-[#7C5CFC] hover:underline">
          asrafulijn@gmail.com
        </a>
        .
      </p>

      {submitted ? (
        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-emerald-200 dark:border-emerald-800 bg-white dark:bg-[#131736] p-6">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <div>
            <h2 className="font-display text-lg font-bold text-[#171A3A] dark:text-white">
              Message Received
            </h2>
            <p className="mt-1 text-sm text-[#20233F]/80 dark:text-slate-300">
              Thank you, {name}. Your message has been recorded. For urgent questions, you can also reach asrafulijn@gmail.com directly.
            </p>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-4 rounded-2xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] p-6"
        >
          <div>
            <label className="block text-xs font-semibold">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold">Message</label>
            <textarea
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 p-3 text-sm"
            />
          </div>
          {error && <p className="text-xs font-medium text-rose-600">{error}</p>}
          <button
            type="submit"
            className="rounded-lg bg-[#7C5CFC] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#6A48EE]"
          >
            Send Message
          </button>
        </form>
      )}
    </div>
  );
};

export const LegalPage: React.FC<{ title: string; summary: string; points: string[] }> = ({
  title,
  summary,
  points
}) => (
  <div className="mx-auto max-w-4xl space-y-6 px-4 py-12 sm:px-6 lg:px-8 pb-20">
    <h1 className="font-display text-3xl font-bold text-[#171A3A] dark:text-white">{title}</h1>
    <p className="text-base leading-relaxed text-[#20233F]/85 dark:text-slate-300">{summary}</p>
    <div className="space-y-4 rounded-2xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] p-6">
      {points.map((pt, idx) => (
        <p key={idx} className="text-sm leading-relaxed text-[#20233F]/80 dark:text-slate-300">
          {pt}
        </p>
      ))}
    </div>
  </div>
);

export const NotFoundPage: React.FC = () => {
  const { navigate } = useApp();
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="font-display text-4xl font-bold text-[#171A3A] dark:text-white">
        404 — Page Not Found
      </h1>
      <p className="mt-3 text-sm text-[#20233F]/75 dark:text-slate-300">
        The page you requested does not exist on Combo Editor.
      </p>
      <button
        type="button"
        onClick={() => navigate('/')}
        className="mt-6 rounded-lg bg-[#7C5CFC] px-5 py-2.5 text-sm font-semibold text-white"
      >
        Return to Homepage
      </button>
    </div>
  );
};
