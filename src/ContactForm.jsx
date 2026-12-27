import { useState } from 'react';
import { profile } from './data.js';

// EmailJS public identifiers, carried over from the previous site.
const EMAILJS = { service_id: 'service_rfd05zg', template_id: 'template_176evqa', user_id: 'sIY1d9ALoqDRyU_eO' };

export default function ContactForm() {
  const [status, setStatus] = useState('idle');

  async function send(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setStatus('sending');
    try {
      const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...EMAILJS, template_params: fields }),
      });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  }

  return (
    <form onSubmit={send}>
      <label>Name<input name="name" required autoComplete="name" /></label>
      <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      <label>Message<textarea name="message" rows="5" required /></label>
      <button className="btn primary" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending message' : 'Send message'}
      </button>
      <p role="status" className="form-status">
        {status === 'sent' && 'Message sent. Thank you.'}
        {status === 'failed' && <>The message did not send. Email <a href={`mailto:${profile.email}`}>{profile.email}</a> instead.</>}
      </p>
    </form>
  );
}
