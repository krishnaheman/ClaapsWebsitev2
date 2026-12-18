'use client';

import { useState } from 'react';
import { publicSolutions } from '@/content/registry';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [solution, setSolution] = useState('');
  const [message, setMessage] = useState('');
  const [previewed, setPreviewed] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPreviewed(true);
  }

  return (
    <>
      <section className="bg-navy-950 py-14 text-white lg:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-widest text-navy-100/70 uppercase">
            Contact
          </p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
            Request a demo or ask a question
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-navy-100/85">
            Tell us about your organisation and what you would like to discuss.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1400px] gap-12 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:py-20">
        <form onSubmit={handleSubmit} className="space-y-5 lg:col-span-7">
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-navy-950">
              Your name
            </label>
            <input
              id="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-line-strong px-4 py-2.5 text-sm"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-navy-950">
              Work email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-line-strong px-4 py-2.5 text-sm"
            />
          </div>

          <div>
            <label htmlFor="solution" className="block text-sm font-semibold text-navy-950">
              Area of interest
            </label>
            <select
              id="solution"
              value={solution}
              onChange={(e) => setSolution(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-line-strong bg-surface px-4 py-2.5 text-sm"
            >
              <option value="">General enquiry</option>
              {publicSolutions.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-semibold text-navy-950">
              How can we help?
            </label>
            <textarea
              id="message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-line-strong px-4 py-2.5 text-sm"
            />
          </div>

          <button
            type="submit"
            className="rounded-md bg-navy-900 px-6 py-3 text-sm font-semibold text-white hover:bg-navy-800"
          >
            Preview Enquiry
          </button>

          {previewed && (
            <div className="rounded-lg border border-navy-100 bg-navy-50 p-5 text-sm text-navy-950">
              <p className="font-bold">Local preview only — nothing was sent</p>
              <p className="mt-1 text-ink-muted">
                Backend enquiry delivery is not connected yet. Your message for{' '}
                <strong>{name || 'your team'}</strong> ({email}) is shown locally only.
              </p>
            </div>
          )}
        </form>

        <aside className="lg:col-span-5">
          <div className="rounded-lg border border-line bg-paper p-7">
            <h2 className="text-lg font-bold text-navy-950">Helpful to include</h2>
            <ul className="mt-4 space-y-3 text-sm text-ink">
              <li>• The task you have in mind and who does it today.</li>
              <li>• The documents, calls, or systems involved.</li>
              <li>• What a better result would look like for your team.</li>
            </ul>
            <p className="mt-6 border-t border-line pt-4 text-xs text-ink-muted">
              Please do not include personal details about customers or staff, passwords, or
              confidential documents.
            </p>
          </div>
        </aside>
      </section>
    </>
  );
}
