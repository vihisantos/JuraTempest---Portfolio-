import { describe, it, expect } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { vi } from 'vitest'

vi.mock('./PhaserWorld', async () => {
  const React = await import('react')
  return {
    default: ({ onReady }: { onReady?: () => void }) => {
      React.useEffect(() => { onReady?.() }, [onReady])
      return null
    },
  }
})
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
    expect(screen.getByRole('button', { name: /pausar jogo/i })).toBeInTheDocument()
  })

  it('moves the player with the keyboard', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /iniciar jornada/i }))

    fireEvent.keyDown(window, { key: 'ArrowUp' })

    expect(screen.getByText('001 PASSOS')).toBeInTheDocument()
  })

  it('opens and closes the character menu without leaving the world', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /iniciar jornada/i }))
    fireEvent.click(screen.getByRole('button', { name: /personagem/i }))

    expect(screen.getByRole('dialog', { name: /personagem/i })).toBeInTheDocument()
    expect(screen.getByText('Aventureiro iniciante')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /fechar menu/i }))
    expect(screen.queryByRole('dialog', { name: /personagem/i })).not.toBeInTheDocument()
  })

  it('locks movement while a menu is open and resumes after closing it', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /iniciar jornada/i }))
    fireEvent.click(screen.getByRole('button', { name: /inventário/i }))
    fireEvent.keyDown(window, { key: 'ArrowUp' })
    expect(screen.getByText('000 PASSOS')).toBeInTheDocument()

    fireEvent.keyDown(window, { key: 'Escape' })
    fireEvent.keyDown(window, { key: 'ArrowUp' })
    expect(screen.getByText('001 PASSOS')).toBeInTheDocument()
  })

  it('pauses and resumes the world with Escape', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /iniciar jornada/i }))
    fireEvent.keyDown(window, { key: 'Escape' })

    expect(screen.getByRole('dialog', { name: /respire, viajante/i })).toBeInTheDocument()
    fireEvent.keyDown(window, { key: 'ArrowUp' })
    expect(screen.getByText('000 passos percorridos no Bosque do Limiar')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /retomar jornada/i }))
    fireEvent.keyDown(window, { key: 'ArrowUp' })
    expect(screen.getByText('001 PASSOS')).toBeInTheDocument()
  })

  it('toggles the audio setting from the settings menu', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /iniciar jornada/i }))
    fireEvent.click(screen.getByRole('button', { name: /configurações/i }))

    const audioToggle = screen.getByRole('button', { name: 'Ligado' })
    expect(audioToggle).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(audioToggle)
    expect(screen.getByRole('button', { name: 'Desligado' })).toHaveAttribute('aria-pressed', 'false')
  })
})


describe('quest journal progression', () => {
  it('tracks the forest guide conversation and completes the first quest', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /iniciar jornada/i }))
    fireEvent.keyDown(window, { key: 'ArrowUp' })
    fireEvent.click(screen.getByRole('button', { name: /falar com guardião do bosque/i }))
    fireEvent.click(screen.getByRole('button', { name: /diário de missões/i }))

    expect(screen.getByText('Converse com o Guardião do Bosque')).toBeInTheDocument()
    expect(screen.getByText('1 / 1')).toBeInTheDocument()
    expect(screen.getByText('Pergunte sobre o marco ao norte')).toBeInTheDocument()

    fireEvent.keyDown(window, { key: 'Escape' })
    fireEvent.click(screen.getByRole('button', { name: /o que há ao norte/i }))
    fireEvent.keyDown(window, { key: 'Enter' })
    fireEvent.click(screen.getByRole('button', { name: /até mais/i }))
    fireEvent.click(screen.getByRole('button', { name: /encerrar/i }))

    fireEvent.keyDown(window, { key: 'ArrowLeft' })
    for (let step = 0; step < 7; step += 1) {
      fireEvent.keyDown(window, { key: 'ArrowUp' })
    }
    fireEvent.click(screen.getByRole('button', { name: /inspecionar marco antigo/i }))
    fireEvent.click(screen.getByRole('button', { name: /diário de missões/i }))

    expect(screen.getByText('MISSÃO CONCLUÍDA')).toBeInTheDocument()
    expect(screen.getByText('Investigue o marco antigo')).toBeInTheDocument()
    expect(screen.getByText('Todas as etapas foram concluídas.')).toBeInTheDocument()
  })
})
