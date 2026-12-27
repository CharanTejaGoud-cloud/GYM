'use client';

import { useEffect, useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { brand } from '@/lib/data';

const initial = {
  name: '',
  email: '',
  phone: '',
  interest: '',
  message: '',
};

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Full name is required.';
  else if (values.name.trim().length < 2) errors.name = 'Please enter a valid name.';

  if (!values.email.trim()) errors.email = 'Email address is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Please enter a valid email address.';

  if (!values.phone.trim()) errors.phone = 'Phone number is required.';
  else if (!/^[0-9+\-\s()]{8,20}$/.test(values.phone.trim())) errors.phone = 'Please enter a valid phone number.';

  if (!values.message.trim()) errors.message = 'Please enter a message.';
  else if (values.message.trim().length < 10) errors.message = 'Message should be at least 10 characters.';

  return errors;
}

export default function ContactForm({ defaultInterest = '' }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success

  useEffect(() => {
    if (defaultInterest) {
      setValues((v) => ({ ...v, interest: defaultInterest }));
    }
  }, [defaultInterest]);

  const onChange = (e) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) {
      setErrors(validate(next));
    }
  };

  const onBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors(validate(values));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, phone: true, interest: true, message: true });
    if (Object.keys(nextErrors).length > 0) return;

    setStatus('submitting');
    // Demo submission: no backend configured. Show a clear demo success state.
    window.setTimeout(() => {
      setStatus('success');
    }, 700);
  };

  const mailtoHref = () => {
    const subject = encodeURIComponent(`Gym Enquiry${values.interest ? ' - ' + values.interest : ''} | ${brand.name}`);
    const body = encodeURIComponent(
      `Name: ${values.name}\nEmail: ${values.email}\nPhone: ${values.phone}\nInterest: ${values.interest || 'General'}\n\nMessage:\n${values.message}`
    );
    return `mailto:${brand.email}?subject=${subject}&body=${body}`;
  };

  if (status === 'success') {
    return (
      <div className="border border-accent/30 bg-[#14110F] p-8 md:p-10">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-accent">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-6 font-display text-3xl font-semibold uppercase tracking-tight text-white">
          Enquiry Ready
        </h3>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Thanks, <span className="text-white">{values.name.split(' ')[0]}</span>. Your enquiry details have been
          validated successfully. This is a <span className="text-white">demo website form</span> (no backend is
          connected), so your message was not sent automatically.
        </p>
        <div className="mt-6 border border-white/10 bg-black/20 p-5 text-sm text-white/75">
          <p><span className="text-white/50">Interest:</span> {values.interest || 'General enquiry'}</p>
          <p className="mt-2"><span className="text-white/50">Contact:</span> {values.email} &middot; {values.phone}</p>
        </div>
        <p className="mt-6 text-sm text-muted">
          To make this form live, connect a form service (like Formspree) or a backend endpoint. For now, you can send
          your enquiry directly by email.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href={mailtoHref()} className="btn-primary">
            Send via Email
            <Send className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => {
              setValues(initial);
              setErrors({});
              setTouched({});
              setStatus('idle');
            }}
            className="btn-outline"
          >
            New Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label-text">Full Name *</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={onChange}
            onBlur={onBlur}
            className={`input-field ${errors.name && touched.name ? 'border-red-500/70' : ''}`}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name && touched.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && touched.name && <p id="name-error" className="mt-2 flex items-center gap-2 text-xs text-red-400"><AlertCircle className="h-3.5 w-3.5" />{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="phone" className="label-text">Phone Number *</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={onChange}
            onBlur={onBlur}
            className={`input-field ${errors.phone && touched.phone ? 'border-red-500/70' : ''}`}
            placeholder="+91 98765 43210"
            aria-invalid={Boolean(errors.phone && touched.phone)}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
          />
          {errors.phone && touched.phone && <p id="phone-error" className="mt-2 flex items-center gap-2 text-xs text-red-400"><AlertCircle className="h-3.5 w-3.5" />{errors.phone}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="label-text">Email Address *</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={onChange}
            onBlur={onBlur}
            className={`input-field ${errors.email && touched.email ? 'border-red-500/70' : ''}`}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email && touched.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && touched.email && <p id="email-error" className="mt-2 flex items-center gap-2 text-xs text-red-400"><AlertCircle className="h-3.5 w-3.5" />{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="interest" className="label-text">I&apos;m Interested In</label>
          <select
            id="interest"
            name="interest"
            value={values.interest}
            onChange={onChange}
            onBlur={onBlur}
            className="input-field"
          >
            <option value="">Select an option</option>
            <option value="Basic Membership">Basic Membership (₹999/month)</option>
            <option value="Pro Membership">Pro Membership (₹1,499/month)</option>
            <option value="Premium Membership">Premium Membership (₹2,499/month)</option>
            <option value="Strength Training">Strength Training</option>
            <option value="Weight Loss">Weight Loss</option>
            <option value="Muscle Building">Muscle Building</option>
            <option value="Cardio Training">Cardio Training</option>
            <option value="Personal Training">Personal Training</option>
            <option value="Functional Fitness">Functional Fitness</option>
            <option value="General Enquiry">General Enquiry</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="label-text">Message *</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={onChange}
          onBlur={onBlur}
          className={`input-field resize-y min-h-[140px] ${errors.message && touched.message ? 'border-red-500/70' : ''}`}
          placeholder="Tell us about your fitness goal..."
          aria-invalid={Boolean(errors.message && touched.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && touched.message && <p id="message-error" className="mt-2 flex items-center gap-2 text-xs text-red-400"><AlertCircle className="h-3.5 w-3.5" />{errors.message}</p>}
      </div>

      <p className="text-xs leading-relaxed text-white/40">
        * Required fields. This is a demo form — submissions are validated on the front end and not sent to a server.
      </p>

      <button type="submit" className="btn-primary w-full sm:w-auto" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Validating...' : 'Submit Enquiry'}
        <Send className="h-4 w-4" />
      </button>
    </form>
  );
}
