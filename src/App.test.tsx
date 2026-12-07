import { describe, it, expect } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import App from './App'

describe('Tempest opening experience', () => {
  it('renders the title screen and its main action', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /tempest/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /iniciar jornada/i })).toBeInTheDocument()
  })

  it('enters the world when the visitor starts the journey', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: /iniciar jornada/i }))

    expect(screen.getByRole('heading', { name: /a jornada começa aqui/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /voltar ao início/i })).toBeInTheDocument()
  })
})
