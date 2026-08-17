import { useEffect, useRef, useState } from 'react'

const address = '44 Harwood Ave S, Ajax, ON L1S 1R9'
const mapsQuery = encodeURIComponent(address)

function useReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return undefined

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { threshold: 0.12 })

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return { ref, visible }
}

function Reveal({ children, delay = 0 }) {
  const { ref, visible } = useReveal()

  return (
    <div
      ref={ref}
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

export default function Contact() {
  return (
    <section id="contact" className="py-28 px-6 relative overflow-hidden">
      <div className="pattern-overlay absolute inset-0 opacity-30" />
      <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-start">
        <div>
          <Reveal>
            <p className="section-label mb-3">Visit Us</p>
            <h2 className="leading-tight mb-4" style={{ fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--cream)' }}>
              A Table Awaits You
            </h2>
            <div className="gold-line mb-8" />
          </Reveal>

          <Reveal delay={80}>
            <div className="flex gap-4 mb-8">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 text-base" style={{ background: 'rgba(139,26,44,0.3)', border: '1px solid var(--border)' }}>
                📍
              </div>
              <div>
                <div className="text-[10px] tracking-widest uppercase mb-0.5" style={{ color: 'var(--gold)' }}>Address</div>
                <address className="text-sm not-italic" style={{ color: 'var(--cream-dim)' }}>{address}</address>
              </div>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="p-5 rounded-xl" style={{ background: 'rgba(139,26,44,0.15)', border: '1px solid var(--border)' }}>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--cream-dim)' }}>
                Walk-ins are welcome. For large parties and catering inquiries, please contact the restaurant before your visit.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <div className="flex flex-col gap-4">
            <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid var(--border)', aspectRatio: '4/3' }}>
              <iframe
                title="AMu Restaurant location in Ajax"
                src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
                width="100%"
                height="100%"
                style={{ filter: 'invert(90%) hue-rotate(180deg) saturate(0.6) brightness(0.85)', border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="rounded-2xl p-6" style={{ background: 'rgba(19,8,9,0.8)', border: '1px solid var(--border)' }}>
              <p className="text-[10px] tracking-widest uppercase mb-3" style={{ color: 'var(--gold)' }}>Find Us</p>
              <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--cream-dim)' }}>
                Located in Ajax at {address}.
              </p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex px-5 py-2.5 rounded-full text-xs tracking-widest uppercase font-medium transition-all duration-300 hover:brightness-110"
                style={{ background: 'var(--gold)', color: 'var(--bg)' }}
              >
                Open in Maps ↗
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
