import { useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { EMAIL, LINKS } from '../data/links';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

type Status = 'idle' | 'sending' | 'sent' | 'mail-app' | 'failed';

const STATUS_TEXT: Record<Status, string> = {
  idle: '',
  sending: '',
  sent: 'Message sent. I will reply by email.',
  'mail-app': 'Your email app should open with the message ready to send.',
  failed: `The message was not sent. Please email me at ${EMAIL}.`,
};

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || 'Visitor');
    const email = String(data.get('email'));
    const message = String(data.get('message'));

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      const subject = encodeURIComponent(`Portfolio message from ${name}`);
      const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
      setStatus('mail-app');
      return;
    }

    setStatus('sending');
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        { user_name: name, user_email: email, message, to_email: EMAIL },
        PUBLIC_KEY,
      );
      form.reset();
      setStatus('sent');
    } catch (error) {
      console.error('EmailJS could not send the message', error);
      setStatus('failed');
    }
  };

  return (
    <footer id="contact" className="contact">
      <div>
        <h2>Have a role or a project?</h2>
        <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <ul className="socials">
          <li><a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
          <li><a href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
          <li><a href={LINKS.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
          <li><a href={LINKS.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
        </ul>
      </div>
      <form onSubmit={submit}>
        <label htmlFor="name">Name (optional)</label>
        <input id="name" name="name" autoComplete="name" />
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required />
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={5} required />
        <button className="button" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending' : 'Send message'}
        </button>
        <p role="status">{STATUS_TEXT[status]}</p>
      </form>
      <p className="legal">© {new Date().getFullYear()} Yousef Salman</p>
    </footer>
  );
}
