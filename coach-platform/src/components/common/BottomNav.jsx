import React from 'react'

// Floating, Instagram-style bottom navigation for signed-in account pages.
export function BottomNav({ items, active, onChange }) {
  return (
    <nav className="bottom-nav" aria-label="Account sections">
      {items.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          className={active === id ? 'active' : ''}
          aria-label={label}
          aria-current={active === id ? 'page' : undefined}
          title={label}
          onClick={() => onChange(id)}
        >
          <Icon size={24} strokeWidth={active === id ? 2.4 : 1.8} />
        </button>
      ))}
    </nav>
  )
}
