import { useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

type FormFields = {
  name: string
  email: string
  subject: string
  message: string
}

const initialForm: FormFields = { name: '', email: '', subject: '', message: '' }

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h12m-5-5 5 5-5 5" />
    </svg>
  )
}

function App() {
  const [form, setForm] = useState<FormFields>(initialForm)
  const [submitted, setSubmitted] = useState(false)

  const updateField = (field: keyof FormFields, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
    if (submitted) setSubmitted(false)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!event.currentTarget.checkValidity()) {
      event.currentTarget.reportValidity()
      return
    }
    setSubmitted(true)
    setForm(initialForm)
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Alex Morgan home">
          <span className="brand-mark">AM</span>
          <span>Alex Morgan</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a className="nav-active" href="#contact">Let’s talk</a>
        </nav>
      </header>

      <section className="contact-section" id="contact">
        <div className="intro-panel">
          <p className="eyebrow"><span /> Get in touch</p>
          <h1>Let’s create<br />something <em>great.</em></h1>
          <p className="intro-copy">
            Have a project in mind, or just want to say hello? Drop me a line and I’ll get back to you soon.
          </p>

          <div className="contact-details">
            <a href="mailto:hello@alexmorgan.design">
              <span className="detail-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3zM3 7l9 7 9-7" /></svg>
              </span>
              <span><small>Email</small>hello@alexmorgan.design</span>
            </a>
            <div>
              <span className="detail-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
              </span>
              <span><small>Based in</small>San Francisco, CA</span>
            </div>
          </div>

          <div className="availability"><span /> Available for select projects · Q4 2026</div>
        </div>

        <div className="form-wrap">
          <div className="form-heading">
            <span>01</span>
            <div><h2>Tell me about your project</h2><p>All fields are required.</p></div>
          </div>

          {submitted ? (
            <div className="success" role="status">
              <div className="success-mark">✓</div>
              <h2>Message received!</h2>
              <p>Thanks for reaching out. I’ll be in touch within 1–2 business days.</p>
              <button type="button" onClick={() => setSubmitted(false)}>Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="field-row">
                <label>
                  <span>Your name</span>
                  <input required name="name" autoComplete="name" placeholder="Jane Smith" value={form.name} onChange={(e) => updateField('name', e.target.value)} />
                </label>
                <label>
                  <span>Email address</span>
                  <input required type="email" name="email" autoComplete="email" placeholder="jane@company.com" value={form.email} onChange={(e) => updateField('email', e.target.value)} />
                </label>
              </div>
              <label>
                <span>What can I help with?</span>
                <select required name="subject" value={form.subject} onChange={(e) => updateField('subject', e.target.value)}>
                  <option value="" disabled>Select a project type</option>
                  <option>Brand & identity</option>
                  <option>Website design</option>
                  <option>Product design</option>
                  <option>Creative direction</option>
                  <option>Something else</option>
                </select>
              </label>
              <label>
                <span>Tell me a little more</span>
                <textarea required name="message" minLength={20} placeholder="A few details about your project, goals, timeline, and budget…" value={form.message} onChange={(e) => updateField('message', e.target.value)} />
                <small className="hint">Minimum 20 characters</small>
              </label>
              <button className="submit-button" type="submit">Send message <ArrowIcon /></button>
              <p className="privacy">By submitting, you agree to the <a href="#privacy">privacy policy</a>.</p>
            </form>
          )}
        </div>
      </section>

      <footer>
        <p>© 2026 Alex Morgan</p>
        <div><a href="#linkedin">LinkedIn</a><a href="#dribbble">Dribbble</a><a href="#instagram">Instagram</a></div>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  )
}

export default App
