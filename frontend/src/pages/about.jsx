import { useRef, useState, useEffect } from 'react'

// ─── Reveal Helper ──────────────────────────────────────────────────────────

function useReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { threshold: 0.12 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return { ref, visible }
}

function Reveal({ children, className = '', delay = 0 }) {
  const { ref, visible } = useReveal()
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(28px)',
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

// ─── About Section ──────────────────────────────────────────────────────────

export function About() {
  return (
    <section id="about" className="py-28 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <Reveal>
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden" style={{ border: '1px solid var(--border)' }}>
              <img
                src="https://images.unsplash.com/photo-1771285119318-b342c3ecc51c?w=800&h=1000&fit=crop&auto=format"
                alt="Amu Restaurant signature grilled meat platter"
                className="w-full h-full object-cover"
                style={{ filter: 'saturate(0.9) brightness(0.85)' }}
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,4,6,0.6) 0%, transparent 50%)' }} />
            </div>
            <div className="absolute -bottom-6 -right-4 md:-right-10 px-6 py-4 rounded-xl" style={{ background: 'var(--crimson)', color: 'var(--cream)' }}>
              <div className="text-3xl font-bold" style={{ fontFamily: 'Playfair Display' }}>15+</div>
              <div className="text-xs tracking-widest uppercase mt-0.5" style={{ color: 'rgba(240,228,204,0.75)' }}>Years of<br />Tradition</div>
            </div>
            <div className="absolute -top-3 -left-3 w-16 h-16 rounded-tl-2xl" style={{ border: '2px solid var(--gold)', borderRight: 'none', borderBottom: 'none' }} />
          </div>
        </Reveal>

        <div className="flex flex-col gap-6">
          <Reveal><p className="section-label">Our Story</p></Reveal>
          <Reveal delay={100}>
            <h2
              className="leading-tight"
              style={{ fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: 'var(--cream)' }}
            >
              A Table Set with{' '}
              <em style={{ color: 'var(--gold)' }}>Generations</em>{' '}
              of Flavor
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <div className="gold-line" />
          </Reveal>
          <Reveal delay={200}>
            <p className="text-base leading-relaxed" style={{ color: 'var(--cream-dim)' }}>
              AMu Restaurant was born from a deep love of Afghan hospitality, the belief that every guest deserves to be treated like family. Our recipes have been passed down through generations, rooted in the fragrant kitchens of Kabul and the high plains of Central Asia.
            </p>
          </Reveal>
          <Reveal delay={250}>
            <p className="text-base leading-relaxed" style={{ color: 'var(--cream-dim)' }}>
              We slow-cook our karahis for hours, hand-shape every mantu dumpling, and fire our kebabs over real charcoal. From our signature Qabuli Palaw to the sizzle of fresh lamb tikka, every plate carries the soul of Afghanistan.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="flex gap-10 mt-2">
              {[['100%', 'Halal Certified'], ['Fresh', 'Daily Ingredients'], ['Open', '7 Days a Week']].map(([val, label]) => (
                <div key={label}>
                  <div className="text-xl font-bold" style={{ fontFamily: 'Playfair Display', color: 'var(--gold)' }}>{val}</div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--cream-dim)' }}>{label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

// ─── Featured Dish Section ──────────────────────────────────────────────────

export function FeaturedDish() {
  return (
    <section id="specials" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1777891257717-6a83ac8e0bac?w=1920&h=900&fit=crop&auto=format"
          alt="AMu Restaurant kebab and bread"
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(0.2) saturate(0.6)' }}
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(10,4,6,0.9) 40%, rgba(139,26,44,0.3) 100%)' }} />
      </div>
      <div className="pattern-overlay absolute inset-0 opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="max-w-xl">
          <Reveal><p className="section-label mb-4">Weekly Special</p></Reveal>
          <Reveal delay={100}>
            <h2
              className="leading-tight mb-4"
              style={{ fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 'clamp(2rem, 5vw, 4rem)', color: 'var(--cream)' }}
            >
              Amu Family Platter
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <p className="text-4xl font-bold mb-6" style={{ fontFamily: 'Playfair Display', fontStyle: 'italic', color: 'var(--gold)' }}>
              $85 <span className="text-base font-normal" style={{ color: 'var(--cream-dim)' }}>· Serves 4</span>
            </p>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-sm leading-relaxed mb-8" style={{ color: 'var(--cream-dim)' }}>
              Afghan grilled specialties for the whole table. Chicken Tikka, Beef Tikka, Chicken Seekh, Beef Seekh Kebab, 2 Racks of Lamb, and 2 Chapli Kebabs. Served with 3 freshly baked naans, your choice of Qaboli or white rice, fresh salad, crispy fries, and our signature house sauce.
            </p>
          </Reveal>
          <Reveal delay={250}>
            <div className="flex gap-4">
              <button
                onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-7 py-3 rounded-full text-sm tracking-widest uppercase font-medium transition-all duration-300 hover:scale-105 hover:brightness-110"
                style={{ background: 'var(--gold)', color: 'var(--bg)' }}
              >
                View Full Menu
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
