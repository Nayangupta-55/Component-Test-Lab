'use client'
import { useId, useState } from 'react'

export default function Input({ label, placeholder = '', maxLength = 40, onChange }) {
  const id = useId()
  const [value, setValue] = useState('')

  const handleChange = (e) => {
    setValue(e.target.value)
    onChange?.(e.target.value)
  }

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} value={value} placeholder={placeholder} maxLength={maxLength} onChange={handleChange} />
      <small>{value.length}/{maxLength} characters</small>
    </div>
  )
}
