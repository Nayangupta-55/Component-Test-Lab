import { render, screen } from '@testing-library/react'
import UserList from '@/components/UserList'

const fakeUsers = [
  { id: 1, name: 'Ada Lovelace', email: 'ada@example.com' },
  { id: 2, name: 'Alan Turing', email: 'alan@example.com' },
]

describe('UserList (network mocked, no internet needed)', () => {
  afterEach(() => jest.restoreAllMocks())

  it('shows loading, then renders users from the mocked fetch', async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => fakeUsers })
    render(<UserList url="/api/users" />)
    expect(screen.getByText(/loading users/i)).toBeInTheDocument()
    expect(await screen.findByText('Ada Lovelace')).toBeInTheDocument()
    expect(screen.getByText('alan@example.com')).toBeInTheDocument()
    expect(global.fetch).toHaveBeenCalledWith('/api/users')
  })

  it('shows an error message when the server responds with an error', async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: false, json: async () => ({}) })
    render(<UserList />)
    expect(await screen.findByRole('alert')).toHaveTextContent(/could not load users/i)
  })

  it('shows an error message when the network request rejects', async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error('offline'))
    render(<UserList />)
    expect(await screen.findByRole('alert')).toBeInTheDocument()
  })
})
