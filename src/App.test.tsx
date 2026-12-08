import { describe, it, expect } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { vi } from 'vitest'

vi.mock('./PhaserWorld', () => ({ default: () => null }))
import App from './App'

describe('Tempest opening experience', () => {
  it('renders the title screen and its main action', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /tempest/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /iniciar jornada/i })).toBeInTheDocument()
  })

  it('opens the isometric world when the visitor starts the journey', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: /iniciar jornada/i }))

    expect(screen.getByLabelText(/área explorável do bosque do limiar/i)).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /personagem do jogador/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /voltar ao menu/i })).toBeInTheDocument()
  })

  it('moves the player with the keyboard', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /iniciar jornada/i }))

    fireEvent.keyDown(window, { key: 'ArrowUp' })

    expect(screen.getByText(/001\s+PASSOS/)).toBeInTheDocument()
  })
})
