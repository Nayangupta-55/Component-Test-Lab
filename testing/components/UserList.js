'use client'
import { useEffect, useState } from 'react'

export default function UserList({ url = 'https://jsonplaceholder.typicode.com/users' }) {
  const [users, setUsers] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let cancelled = false
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error('Request failed')
        return res.json()
      })
      .then((data) => {
        if (cancelled) return
        setUsers(data.slice(0, 5))
        setStatus('ready')
      })
      .catch(() => !cancelled && setStatus('error'))
    return () => { cancelled = true }
  }, [url])

  if (status === 'loading') return <p className="muted">Loading users…</p>
  if (status === 'error') return <p role="alert" className="error">Could not load users. Check your connection and reload.</p>

  return (
    <ul className="users">
      {users.map((u) => (
        <li key={u.id}><strong>{u.name}</strong><span>{u.email}</span></li>
      ))}
    </ul>
  )
}
