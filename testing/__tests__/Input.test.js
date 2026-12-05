import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Input from '@/components/Input'

describe('Input', () => {
  it('renders its label and placeholder', () => {
    render(<Input label="Project name" placeholder="e.g. Orbit" />)
    expect(screen.getByLabelText('Project name')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('e.g. Orbit')).toBeInTheDocument()
  })

  it('updates its value and character count on keystrokes', async () => {
    render(<Input label="Name" maxLength={10} />)
    const field = screen.getByLabelText('Name')
    await userEvent.type(field, 'Orbit')
    expect(field).toHaveValue('Orbit')
    expect(screen.getByText('5/10 characters')).toBeInTheDocument()
  })

  it('reports each change to the parent via onChange', async () => {
    const onChange = jest.fn()
    render(<Input label="Name" onChange={onChange} />)
    await userEvent.type(screen.getByLabelText('Name'), 'ab')
    expect(onChange).toHaveBeenLastCalledWith('ab')
  })
})
