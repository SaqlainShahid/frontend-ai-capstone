import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('Interview Request Form', () => {
  it('exposes every field through its visible label', () => {
    render(<App />)
    expect(screen.getByLabelText('Full name')).toBeInTheDocument()
    expect(screen.getByLabelText('Email address')).toBeInTheDocument()
    expect(screen.getByLabelText('Company (optional)')).toBeInTheDocument()
    expect(screen.getByLabelText('Message')).toBeInTheDocument()
  })

  it('shows required errors on empty submission', async () => {
    render(<App />)
    await userEvent.click(screen.getByRole('button', { name: /send request/i }))
    expect(await screen.findByText('Full name is required.')).toBeInTheDocument()
    expect(screen.getByText('Email is required.')).toBeInTheDocument()
    expect(screen.getByText('Message is required.')).toBeInTheDocument()
  })

  it('rejects an invalid email', async () => {
    render(<App />)
    await userEvent.type(screen.getByLabelText('Email address'), 'not-an-email')
    await userEvent.click(screen.getByRole('button', { name: /send request/i }))
    expect(await screen.findByText('Enter a valid email address.')).toBeInTheDocument()
    expect(screen.getByLabelText('Email address')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByLabelText('Email address')).toHaveAttribute('aria-describedby', 'email-error')
  })

  it('rejects a message shorter than 20 characters', async () => {
    render(<App />)
    await userEvent.type(screen.getByLabelText('Message'), 'Too short')
    await userEvent.click(screen.getByRole('button', { name: /send request/i }))
    expect(await screen.findByText('Message must be at least 20 characters.')).toBeInTheDocument()
  })

  it('shows success and resets after valid submission', async () => {
    render(<App />)
    await userEvent.type(screen.getByLabelText('Full name'), 'Jane Smith')
    await userEvent.type(screen.getByLabelText('Email address'), 'jane@example.com')
    await userEvent.type(screen.getByLabelText('Message'), 'I would love to discuss an interview opportunity.')
    await userEvent.click(screen.getByRole('button', { name: /send request/i }))
    expect(await screen.findByText(/your request is ready/i)).toBeInTheDocument()
    expect(screen.getByLabelText('Full name')).toHaveValue('')
  })
})
