import { useState, useEffect } from 'react'
import Header from '../components/header'
import Footer from '../components/footer'
import { About, FeaturedDish } from './about'
import MenuSection from './menu'
import Contact from './contact'

// ─── Helpers ─────────────────────────────────────────────────────────────────

function OrnamentDivider() {
  return (
    <div className="ornament my-2">
      <span style={{ color: 'var(--gold)', fontSize: '1rem' }}>&#10022;</span>
    </div>
  )
}

// ─── Navigation ──────────────────────────────────────────────────────────────

// Moved to components/header.jsx

// ─── Hero Section ────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1595007163136-82fb6da20c05?w=1920&h=1080&fit=crop&auto=format"
          alt="AMu Restaurant dining room"
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(0.35) saturate(0.8)' }}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at center, rgba(139,26,44,0.2) 0%, rgba(10,4,6,0.7) 60%, rgba(10,4,6,0.95) 100%)' }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-48" style={{ background: 'linear-gradient(to bottom, transparent, var(--bg))' }} />
      </div>
      <div className="absolute inset-0 pattern-overlay opacity-40" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <p className="section-label mb-6 opacity-0 animate-fade-up delay-300" style={{ animationFillMode: 'forwards' }}>
          Authentic Afghan Cuisine
        </p>
        <h1
          className="opacity-0 animate-fade-up delay-400 leading-none mb-4"
          style={{ 
            fontFamily: "'Playfair Display', serif", 
            fontWeight: 900, 
            fontSize: 'clamp(3.5rem, 10vw, 8rem)', 
            letterSpacing: '-0.02em', 
            color: 'var(--cream)', 
            animationFillMode: 'forwards' 
          }}
        >
          AMu
        </h1>
        <p
          className="opacity-0 animate-fade-up delay-500 text-xl md:text-2xl font-light tracking-[0.2em] uppercase mb-6"
          style={{ color: 'var(--gold)', fontFamily: "'Outfit', sans-serif", animationFillMode: 'forwards' }}
        >
          Restaurant
        </p>
        <div className="opacity-0 animate-fade-up delay-700 mb-12" style={{ animationFillMode: 'forwards' }}>
          <OrnamentDivider />
          <p className="mt-6 text-base md:text-lg font-light leading-relaxed max-w-2xl mx-auto" style={{ color: 'var(--cream-dim)' }}>
            Where the ancient flavors of Afghanistan come alive. Every dish a journey through spice, tradition, and the warmth of hospitality.
          </p>
        </div>
        <div className="opacity-0 animate-fade-up delay-900 flex flex-col sm:flex-row gap-6 justify-center mb-12" style={{ animationFillMode: 'forwards' }}>
          <button
            onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-10 py-4 rounded-full font-semibold text-sm tracking-widest uppercase transition-all duration-300 hover:scale-105 hover:brightness-110 active:scale-95"
            style={{ 
              background: 'var(--crimson)', 
              color: 'var(--cream)',
              border: 'none',
              fontFamily: "'Outfit', sans-serif",
              letterSpacing: '0.15em'
            }}
          >
            Explore Menu
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-10 py-4 rounded-full font-semibold text-sm tracking-widest uppercase transition-all duration-300 hover:scale-105 active:scale-95"
            style={{ 
              border: '2px solid var(--cream)',
              color: 'var(--cream)',
              background: 'transparent',
              fontFamily: "'Outfit', sans-serif",
              letterSpacing: '0.15em'
            }}
          >
            Find Us
          </button>
        </div>
      </div>

      <div
        className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 animate-fade-in delay-900"
        style={{ animationFillMode: 'forwards', bottom: '32px' }}
      >
        <span className="text-[9px] tracking-[0.3em] uppercase" style={{ color: 'var(--cream-dim)' }}>Scroll</span>
        <div className="w-px h-10 animate-float" style={{ background: 'linear-gradient(to bottom, var(--crimson), transparent)' }} />
      </div>
    </section>
  )
}

// ─── Main Component ──────────────────────────────────────────────────────────

export default function Home() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div style={{ background: 'var(--bg)' }}>
      <Header scrolled={scrolled} />
      <Hero />
      <About />
      <FeaturedDish />

      <MenuSection />

      <Contact />
      <Footer />
    </div>
  )
}
