import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import './App.css'
import { interviewRequestSchema, type InterviewRequest } from './validation/interviewRequestSchema'

type FieldProps = {
  id: keyof InterviewRequest
  label: string
  error?: string
  children: React.ReactNode
}

function FormField({ id, label, error, children }: FieldProps) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <p className="field-error" id={`${id}-error`} role="alert">{error}</p>}
    </div>
  )
}

function App() {
  const [submitted, setSubmitted] = useState(false)
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<InterviewRequest>({
    resolver: zodResolver(interviewRequestSchema),
    mode: 'onSubmit',
    defaultValues: { fullName: '', email: '', company: '', message: '' },
  })

  const onSubmit = (data: InterviewRequest) => {
    void data
    setSubmitted(true)
    reset()
  }

  const errorProps = (name: keyof InterviewRequest) => ({
    'aria-invalid': errors[name] ? true as const : false as const,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  })

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Maya Chen home"><span>MC</span>Maya Chen</a>
        <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#about">About</a><a className="active" href="#contact">Contact</a></nav>
      </header>

      <section className="contact" id="contact">
        <div className="contact-intro">
          <p className="kicker">Interview requests</p>
          <h1>Let’s make your next idea <em>matter.</em></h1>
          <p className="lede">I’m always interested in thoughtful teams, ambitious products, and conversations about the future of design.</p>
          <div className="email-block"><span>Email me directly</span><a href="mailto:hello@mayachen.design">hello@mayachen.design ↗</a></div>
          <p className="availability"><i /> Currently open to conversations</p>
        </div>

        <div className="form-card">
          <div className="form-header"><p>Start a conversation</p><span>Usually replies within 2 days</span></div>
          <form noValidate onSubmit={handleSubmit(onSubmit)}>
            <FormField id="fullName" label="Full name" error={errors.fullName?.message}>
              <input id="fullName" type="text" autoComplete="name" placeholder="Your name" maxLength={60} {...register('fullName')} {...errorProps('fullName')} />
            </FormField>
            <div className="split-fields">
              <FormField id="email" label="Email address" error={errors.email?.message}>
                <input id="email" type="email" autoComplete="email" placeholder="you@company.com" {...register('email')} {...errorProps('email')} />
              </FormField>
              <FormField id="company" label="Company (optional)" error={errors.company?.message}>
                <input id="company" type="text" autoComplete="organization" placeholder="Company name" maxLength={80} {...register('company')} {...errorProps('company')} />
              </FormField>
            </div>
            <FormField id="message" label="Message" error={errors.message?.message}>
              <textarea id="message" placeholder="Tell me about the role, team, and what you're building…" maxLength={500} {...register('message')} {...errorProps('message')} />
            </FormField>
            <div className="form-footer"><p>By sending, you agree to my <a href="#privacy">privacy policy</a>.</p><button type="submit" disabled={isSubmitting}>Send request <span aria-hidden="true">→</span></button></div>
          </form>
          <div className="success-message" aria-live="polite" aria-atomic="true">
            {submitted && <p><strong>Thanks — your request is ready!</strong> I’ll get back to you within two business days.</p>}
          </div>
        </div>
      </section>

      <footer><p>© 2026 Maya Chen</p><p>Product designer · San Francisco</p></footer>
    </main>
  )
}

export default App
