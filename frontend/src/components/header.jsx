import { useState } from 'react'

export default function Header({ scrolled }) {
  const [open, setOpen] = useState(false)

  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  const navItems = [
    { id: 'menu', label: 'OUR MENU' },
    { id: 'about', label: 'OUR STORY' },
    { id: 'specials', label: 'SPECIALS' },
    { id: 'contact', label: 'CONTACT' },
  ]

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        ...(scrolled
          ? {
              background: 'rgba(10,4,6,0.95)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid var(--border)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
            }
          : {}),
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '24px 48px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
        }}
      >
        {/* Logo - Left Side */}
        <button
          onClick={() => scrollTo('hero')}
          className="flex flex-col items-start gap-0.5 hover:opacity-80 transition"
        >
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              color: 'var(--cream)',
              fontSize: '26px',
              letterSpacing: '-0.5px',
              lineHeight: 1,
            }}
          >
            AMu
          </span>
          <span
            style={{
              color: 'var(--gold)',
              fontSize: '9px',
              fontWeight: 700,
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
            }}
          >
            Restaurant
          </span>
        </button>

        {/* Desktop Navigation - Right Side */}
        <nav className="hidden md:flex items-center" style={{ gap: '40px' }}>
          {navItems.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="transition-colors duration-200"
              style={{
                color: 'var(--cream-dim, rgba(245,240,232,0.75))',
                fontSize: '12px',
                fontWeight: 600,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--cream)')}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = 'var(--cream-dim, rgba(245,240,232,0.75))')
              }
            >
              {label}
            </button>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(!open)}
          style={{ color: 'var(--cream)' }}
        >
          <span
            className="block w-5 h-0.5 transition-all duration-300"
            style={{
              background: 'var(--cream)',
              transform: open ? 'rotate(45deg) translate(6px, 6px)' : '',
            }}
          />
          <span
            className="block w-5 h-0.5 transition-all duration-300"
            style={{ background: 'var(--cream)', opacity: open ? 0 : 1 }}
          />
          <span
            className="block w-5 h-0.5 transition-all duration-300"
            style={{
              background: 'var(--cream)',
              transform: open ? 'rotate(-45deg) translate(6px, -6px)' : '',
            }}
          />
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {open && (
        <div
          className="md:hidden flex flex-col gap-5 border-t"
          style={{
            background: 'rgba(10,4,6,0.98)',
            borderTopColor: 'var(--border)',
            padding: '0 48px 24px',
          }}
        >
          {navItems.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="text-xs tracking-widest uppercase text-left font-semibold transition hover:opacity-80"
              style={{ color: 'var(--cream-dim)' }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}