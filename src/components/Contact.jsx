import { useRef, useState } from 'react'
import { useGSAP } from '../lib/gsap'
import { revealSplitWords, revealChildren } from '../animations/reveal'
import SplitText from './SplitText'
import Icon from './Icons'
import { brand, socials } from '../data/content'
import { useMagnetic } from '../hooks/useMagnetic'
import { api } from '../lib/api'
import './Contact.css'

export default function Contact() {
  const ref = useRef(null)
  const emailRef = useRef(null)
  const btnRef = useRef(null)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('')
  async function submitMessage(e) { e.preventDefault(); setStatus('Sending…'); try { const result = await api('/contact', { method: 'POST', body: form }); setStatus(result.message); setForm({ name: '', email: '', subject: '', message: '' }) } catch (error) { setStatus(error.message) } }

  useMagnetic(btnRef, 0.35)
  useMagnetic(emailRef, 0.12)

  useGSAP(
    () => {
      revealSplitWords(ref.current, '.contact-title')
      revealChildren('.contact-reveal', '.contact-inner', { y: 30, stagger: 0.12, duration: 1, start: 'top 80%' })
    },
    { scope: ref },
  )

  return (
    <section id="contact" className="section contact" ref={ref}>
      <div className="contact-glow" data-parallax="80" aria-hidden="true" />
      <div className="contact-ring" aria-hidden="true" />

      <div className="container contact-inner">
        <span className="eyebrow contact-reveal">Get in touch</span>

        <h2 className="display contact-title">
          <SplitText lines={['Let’s build', 'something legendary.']} as="span" />
        </h2>

        <p className="contact-lede contact-reveal">
          Have a project, an idea or a bold experiment in mind? Tell us about it and we’ll shape it into something
          unforgettable.
        </p>

        <a
          ref={emailRef}
          href={`mailto:${brand.email}`}
          className="contact-email display contact-reveal"
        >
          {brand.email}
        </a>

        <form className="vv-contact-form contact-reveal" onSubmit={submitMessage}>
          <input aria-label="Your name" placeholder="Your name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <input aria-label="Email address" type="email" placeholder="Email address" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          <input aria-label="Subject" placeholder="Project / subject" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} />
          <textarea aria-label="Message" placeholder="Tell us about your idea…" required value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
          <button className="btn btn-primary" type="submit">Send message ↗</button>
          {status && <p role="status">{status}</p>}
        </form>

        <div className="contact-actions contact-reveal">
          <a
            ref={btnRef}
            href={`mailto:${brand.email}?subject=${encodeURIComponent('Project inquiry')}`}
            className="btn btn-primary contact-btn"
          >
            <span className="contact-btn-sheen" aria-hidden="true" />
            <span className="contact-btn-label">Start a project</span>
            <Icon name="arrow" size={16} className="arrow" />
          </a>

          <ul className="contact-socials" aria-label="Social profiles">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                  aria-label={s.label}
                  title={s.label}
                >
                  <Icon name={s.icon} size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
