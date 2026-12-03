import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('should render the heading', () => {
    render(<App />)
    expect(screen.getByText('JuraTempest Portfolio')).toBeInTheDocument()
  })
})
