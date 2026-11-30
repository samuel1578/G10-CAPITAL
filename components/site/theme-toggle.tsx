'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { Monitor, Moon, Sun } from 'lucide-react'

const options = [
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark', Icon: Moon },
  { value: 'system', label: 'System', Icon: Monitor },
] as const

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  return (
    <div className={`theme-toggle${compact ? ' theme-toggle--compact' : ''}`} aria-label="Theme">
      {options.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          aria-label={label}
          aria-pressed={mounted && theme === value}
          title={label}
          onClick={() => setTheme(value)}
          className={mounted && theme === value ? 'is-active' : ''}
        >
          <Icon size={15} strokeWidth={1.7} />
          {!compact && <span>{label}</span>}
        </button>
      ))}
    </div>
  )
}
