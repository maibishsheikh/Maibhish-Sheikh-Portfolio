import { useState } from 'react';
import { Check, Copy, Download, Mail, MessageCircle, Send } from 'lucide-react';
import { Github, Linkedin } from '../components/BrandIcons';
import { profile } from '../data/profile';
import { SectionHead } from '../components/SectionHead';
import { useLocalTime } from '../hooks';
import { gmailUrl, mailtoUrl, openGmail } from '../lib/mail';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const time = useLocalTime(profile.timezone);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      openGmail();
    }
  };

  /** Reads and validates the form. Returns null (and sets an error) when something is missing. */
  const readDraft = (form: HTMLFormElement) => {
    const f = new FormData(form);
    const name = String(f.get('name') ?? '').trim();
    const email = String(f.get('email') ?? '').trim();
    const msg = String(f.get('message') ?? '').trim();
    if (!name || !email || !msg) { setError('Fill in your name, email and a short message.'); return null; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('That email address does not look right.'); return null; }
    setError('');
    return {
      subject: `Portfolio enquiry from ${name}`,
      body: `Hi ${profile.firstName},\n\n${msg}\n\nRegards,\n${name}\n${email}`,
    };
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const draft = readDraft(e.currentTarget);
    if (draft) openGmail(draft);
  };

  const onOtherApp = (e: React.MouseEvent<HTMLButtonElement>) => {
    const form = e.currentTarget.form;
    const draft = form ? readDraft(form) : null;
    if (draft) window.location.href = mailtoUrl(draft);
  };

  return (
    <section className="section" id="contact" aria-labelledby="contact-h">
      <div className="wrap">
        <SectionHead id="contact-h" title="Contact" lede="Hiring for an internship or a junior role, or want to build something together? Write to me." />
        <div className="contact-grid">
          <div className="contact-left">
            <div className="glass mail-card">
              <p className="mail-label">Email</p>
              <p className="mail-addr">{profile.email}</p>
              <div className="mail-actions">
                <a className="btn btn-primary" href={gmailUrl()} target="_blank" rel="noopener noreferrer"><Send size={16} /> Write an email</a>
                <button className="btn btn-ghost" onClick={copy} aria-live="polite">
                  {copied ? <><Check size={16} /> Copied</> : <><Copy size={16} /> Copy address</>}
                </button>
              </div>
            </div>
            <ul className="contact-links">
              <li><a className="glass" href={profile.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /><span>WhatsApp<small>{profile.phoneDisplay}</small></span></a></li>
              <li><a className="glass" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={18} /><span>LinkedIn<small>Connect with me</small></span></a></li>
              <li><a className="glass" href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={18} /><span>GitHub<small>Code and projects</small></span></a></li>
              {profile.resume && <li><a className="glass" href={profile.resume} download><Download size={18} /><span>Résumé<small>PDF</small></span></a></li>}
            </ul>
            <p className="tz">It is {time} in {profile.location.split(',')[0]} (IST).</p>
          </div>

          <form className="terminal glass" onSubmit={onSubmit} noValidate>
            <div className="cockpit-bar">
              <span className="dots" aria-hidden="true"><i /><i /><i /></span>
              <span className="cockpit-title">new-message</span>
            </div>
            <div className="term-body">
              <label>
                <span>Your name</span>
                <input name="name" type="text" autoComplete="name" placeholder="Priya Sharma" required />
              </label>
              <label>
                <span>Your email</span>
                <input name="email" type="email" autoComplete="email" placeholder="priya@company.com" required />
              </label>
              <label>
                <span>Message</span>
                <textarea name="message" rows={5} placeholder="Tell me about the role or project." required />
              </label>
              {error && <p className="form-error" role="alert">{error}</p>}
              <div className="form-actions">
                <button className="btn btn-primary" type="submit"><Send size={16} /> Open in Gmail</button>
                <button className="btn btn-ghost" type="button" onClick={onOtherApp}><Mail size={16} /> Use another mail app</button>
              </div>
              <p className="form-note">Gmail opens with your message already written and addressed to me. Review it and press Send there. Nothing is sent from this page.</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
