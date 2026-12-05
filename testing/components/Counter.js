'use client'
import { useState } from 'react'
import Button from './Button'

export default function Counter({ initial = 0 }) {
  const [count, setCount] = useState(initial)
  return (
    <div className="counter">
      <p role="status" aria-live="polite" className="count">{count}</p>
      <div className="row">
        <Button variant="ghost" onClick={() => setCount((c) => c - 1)}>Decrement</Button>
        <Button onClick={() => setCount((c) => c + 1)}>Increment</Button>
        <Button variant="ghost" onClick={() => setCount(initial)} disabled={count === initial}>Reset</Button>
      </div>
    </div>
  )
}
