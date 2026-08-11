'use client';

import { useState } from 'react';
import { anton, mono } from '@/commonComponents/fonts';

const initialForm = {
  fullName: '',
  email: '',
  subject: '',
  orderNumber: '',
  message: '',
};

const fieldClass = `${mono.className} w-full rounded-lg border border-white/10 bg-black/30 px-4 py-3.5 text-sm text-white placeholder-white/50 outline-none transition focus:border-white/40`;

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle'); // idle | submitting | sent

  function handleChange(field) {
    return (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('submitting');
    // TODO: wire this up to your actual contact/email endpoint.
    await new Promise((resolve) => setTimeout(resolve, 600));
    setStatus('sent');
    setForm(initialForm);
  }

  return (
    <div className="rounded-3xl bg-[#5C3A22]/70 p-6 backdrop-blur-sm sm:p-10">
      <h2 className={`${anton.className} text-center text-2xl leading-snug tracking-wide text-white sm:text-3xl`}>
        DON&apos;T BE SHY.
        <br className="sm:hidden" /> HIT US UP AND WE&apos;LL GET BACK TO YOU!
      </h2>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            type="text"
            required
            placeholder="Full name"
            value={form.fullName}
            onChange={handleChange('fullName')}
            className={fieldClass}
          />
          <input
            type="email"
            required
            placeholder="Email address"
            value={form.email}
            onChange={handleChange('email')}
            className={fieldClass}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <input
            type="text"
            required
            placeholder="Subject"
            value={form.subject}
            onChange={handleChange('subject')}
            className={fieldClass}
          />
          <input
            type="text"
            placeholder="Order number ( optional )"
            value={form.orderNumber}
            onChange={handleChange('orderNumber')}
            className={fieldClass}
          />
        </div>

        <textarea
          required
          placeholder="Message"
          rows={5}
          value={form.message}
          onChange={handleChange('message')}
          className={`${fieldClass} resize-none`}
        />

        <div className="flex justify-center pt-2">
          <button
            type="submit"
            disabled={status === 'submitting'}
            className={`${anton.className} rounded-full bg-[#BD966E] px-10 py-3.5 text-sm tracking-wide text-[#2A1608] transition hover:opacity-90 disabled:opacity-60`}
          >
            {status === 'submitting' ? 'SENDING...' : status === 'sent' ? 'SENT!' : 'SUBMIT'}
          </button>
        </div>
      </form>
    </div>
  );
}