import { render, screen } from '@testing-library/react'
import Card from '@/components/Card'

describe('Card', () => {
  it('renders title, description and footer from props', () => {
    render(<Card title="Coverage" description="All green" footer="70%+" />)
    expect(screen.getByRole('heading', { name: 'Coverage' })).toBeInTheDocument()
    expect(screen.getByText('All green')).toBeInTheDocument()
    expect(screen.getByText('70%+')).toBeInTheDocument()
  })

  it('omits optional sections when not provided', () => {
    const { container } = render(<Card title="Only title" />)
    expect(container.querySelector('p')).toBeNull()
    expect(container.querySelector('footer')).toBeNull()
  })

  it('applies the tone class', () => {
    const { container } = render(<Card title="Tone" tone="accent" />)
    expect(container.firstChild).toHaveClass('card-accent')
  })
})
