'use client'
import { useState } from 'react'
import Button from '@/components/Button'
import Card from '@/components/Card'
import Input from '@/components/Input'
import Counter from '@/components/Counter'
import UserList from '@/components/UserList'

export default function Home() {
  const [echo, setEcho] = useState('')
  return (
    <main className="page">
      <header className="hero">
        <h1>Component Test Lab</h1>
        <p>Five components, each covered by Jest and React Testing Library. Run <code>npm test -- --coverage</code> to see the report.</p>
      </header>

      <section className="grid">
        <div className="panel">
          <h2>Button</h2>
          <div className="row">
            <Button>Save changes</Button>
            <Button variant="ghost">Cancel</Button>
            <Button disabled>Disabled</Button>
          </div>
        </div>

        <div className="panel">
          <h2>Input</h2>
          <Input label="Project name" placeholder="e.g. Orbit" onChange={setEcho} />
          <p className="muted">You typed: <strong>{echo || '—'}</strong></p>
        </div>

        <div className="panel">
          <h2>Counter</h2>
          <Counter />
        </div>

        <div className="panel">
          <h2>Card</h2>
          <Card title="Test coverage" description="Every component renders, responds to input and handles network failure." footer="Target: 70%+" tone="accent" />
        </div>

        <div className="panel wide">
          <h2>UserList (mocked fetch in tests)</h2>
          <UserList />
        </div>
      </section>
    </main>
  )
}
