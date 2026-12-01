import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import Counter from './Counter.jsx'

const renderCounter = () =>
  render(
    <MemoryRouter>
      <Counter />
    </MemoryRouter>,
  )

const text = (container) => container.textContent

describe('Counter', () => {
  it('renders one button and an initial count of 0', () => {
    const { container } = renderCounter()
    expect(screen.getAllByRole('button')).toHaveLength(1)
    expect(text(container)).toMatch(/\b0\b/)
  })

  it('increments the counter by one on each click', async () => {
    const user = userEvent.setup()
    const { container } = renderCounter()
    const button = screen.getByRole('button')
    for (const n of [1, 2, 3]) {
      await user.click(button)
      expect(text(container)).toMatch(new RegExp(`\\b${n}\\b`))
      expect(text(container)).not.toMatch(new RegExp(`\\b${n + 1}\\b`))
    }
    expect(text(container)).not.toMatch(/\b0\b/)
  })

  it('centers the button', () => {
    const { container } = renderCounter()
    const button = screen.getByRole('button')
    let el = button.parentElement
    let centered = false
    while (el && el !== container.parentElement) {
      const s = el.style
      if (
        s.textAlign === 'center' ||
        (s.display === 'flex' && s.justifyContent === 'center' && s.alignItems === 'center')
      ) {
        centered = true
        break
      }
      el = el.parentElement
    }
    expect(centered).toBe(true)
  })
})
