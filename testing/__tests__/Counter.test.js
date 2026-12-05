import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Counter from '@/components/Counter'

describe('Counter', () => {
  it('starts at the initial value', () => {
    render(<Counter initial={5} />)
    expect(screen.getByRole('status')).toHaveTextContent('5')
  })

  it('increments and decrements the rendered integer', async () => {
    render(<Counter />)
    await userEvent.click(screen.getByRole('button', { name: 'Increment' }))
    await userEvent.click(screen.getByRole('button', { name: 'Increment' }))
    expect(screen.getByRole('status')).toHaveTextContent('2')
    await userEvent.click(screen.getByRole('button', { name: 'Decrement' }))
    expect(screen.getByRole('status')).toHaveTextContent('1')
  })

  it('resets to the initial value and disables Reset when unchanged', async () => {
    render(<Counter initial={3} />)
    const reset = screen.getByRole('button', { name: 'Reset' })
    expect(reset).toBeDisabled()
    await userEvent.click(screen.getByRole('button', { name: 'Increment' }))
    expect(reset).toBeEnabled()
    await userEvent.click(reset)
    expect(screen.getByRole('status')).toHaveTextContent('3')
  })
})
