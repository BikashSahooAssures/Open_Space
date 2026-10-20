import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, LoaderCircle, MapPin } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { SocialLinks } from '../components/SocialLinks';
import { sendContact } from '../services/api';
import { portfolio } from '../data/portfolio';
import type { ContactInput } from '../types/contact';

type Errors = Partial<Record<keyof ContactInput, string>>;
const emptyForm: ContactInput = { name: '', email: '', subject: '', message: '', website: '' };

function validate(values: ContactInput): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = 'Please enter at least 2 characters.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (values.subject.trim().length < 3) errors.subject = 'Please enter a subject of at least 3 characters.';
  if (values.message.trim().length < 20) errors.message = 'Please write at least 20 characters.';
  return errors;
}

export function Contact() {
  const [values, setValues] = useState<ContactInput>(emptyForm);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  function update(field: keyof ContactInput, value: string) {
    setValues(current => ({ ...current, [field]: value }));
    setErrors(current => ({ ...current, [field]: undefined }));
    if (status !== 'sending') { setStatus('idle'); setFeedback(''); }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      document.getElementById(`contact-${Object.keys(nextErrors)[0]}`)?.focus();
      return;
    }
    setStatus('sending');
    setFeedback('');
    try {
      const response = await sendContact(values);
      setFeedback(response.message);
      setStatus('success');
      setValues(emptyForm);
    } catch (error) {
      setStatus('error');
      setFeedback(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
    }
  }

  const fields = [
    { key: 'name' as const, label: 'Your name', placeholder: 'Enter your full name', type: 'text', max: 100, autocomplete: 'name' },
    { key: 'email' as const, label: 'Email address', placeholder: 'you@example.com', type: 'email', max: 254, autocomplete: 'email' },
    { key: 'subject' as const, label: 'What’s on your mind?', placeholder: 'e.g. QA Engineer opportunity or project inquiry', type: 'text', max: 150, autocomplete: 'off' },
  ];

  return <section id="contact" className="section contact-section">
    <div className="container contact-layout">
      <div className="contact-copy">
        <SectionHeading number="07" label="START A CONVERSATION" title={<>Good software<br />starts with a<br /><span className="accent">good conversation.</span></>} />
        <p>Hiring for a QA or automation role? Have a testing challenge in mind? I’d be happy to connect.</p>
        <SocialLinks /><p className="contact-location"><MapPin size={16} />{portfolio.location}</p>
      </div>
      <form className="contact-form" onSubmit={submit} noValidate aria-label="Contact Bikash">
        <div className="form-heading"><h3>Let’s build something reliable.</h3><p>Tell me a little about what you have in mind.</p></div>
        <fieldset disabled={status === 'sending'}>
          <div className="form-grid">{fields.map(field => <div className={`field ${field.key === 'subject' ? 'full-width' : ''}`} key={field.key}>
            <label htmlFor={`contact-${field.key}`}>{field.label} <span aria-hidden="true">*</span></label>
            <input id={`contact-${field.key}`} name={field.key} type={field.type} autoComplete={field.autocomplete} placeholder={field.placeholder}
              required maxLength={field.max} value={values[field.key]} aria-invalid={!!errors[field.key]}
              aria-describedby={errors[field.key] ? `${field.key}-error` : undefined} onChange={e => update(field.key, e.target.value)} />
            {errors[field.key] && <p className="field-error" id={`${field.key}-error`}>{errors[field.key]}</p>}
          </div>)}
          <div className="field full-width">
            <label htmlFor="contact-message">Your message <span aria-hidden="true">*</span></label>
            <textarea id="contact-message" name="message" placeholder="Tell me about the role, project, or testing challenge and how I can help." rows={5} required maxLength={5000}
              value={values.message} onChange={e => update('message', e.target.value)} aria-invalid={!!errors.message}
              aria-describedby={errors.message ? 'message-error' : 'message-hint'} />
            {errors.message ? <p className="field-error" id="message-error">{errors.message}</p> : <p className="field-hint" id="message-hint">20–5,000 characters</p>}
          </div></div>
          <div className="honeypot" aria-hidden="true"><label htmlFor="contact-website">Leave this empty</label><input id="contact-website" name="website"
            tabIndex={-1} autoComplete="off" value={values.website} onChange={e => update('website', e.target.value)} /></div>
          <p className="contact-privacy-note">Your details are used to respond to your message. Read the <a href="#privacy">privacy notice</a>.</p>
          <button className="button primary send-button" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? <><LoaderCircle size={18} className="spin" /> Sending…</> : <>Send message <ArrowUpRight size={19} /></>}
          </button>
        </fieldset>
        <div role="status" aria-live="polite" className={`form-feedback ${status}`}>
          {feedback && <>{status === 'success' && <CheckCircle2 size={18} />}<p>{feedback}</p></>}
        </div>
      </form>
    </div>
  </section>;
}
