import { useEffect, useMemo, useRef, useState } from 'react'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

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

function OrnamentDivider() {
  return (
    <div className="ornament my-2">
      <span style={{ color: 'var(--gold)', fontSize: '1rem' }}>&#10022;</span>
    </div>
  )
}

function MenuCard({ item, index }) {
  const hasPriceOptions = Array.isArray(item.priceOptions) && item.priceOptions.length > 0

  return (
    <article
      className="menu-card rounded-2xl overflow-hidden"
      style={{ animation: `scaleIn 0.4s ease ${index * 45}ms both` }}
    >
      <div className="aspect-[16/9] overflow-hidden" style={{ background: 'var(--surface)' }}>
        {item.imageUrl ? (
          <img
            src={item.imageUrl}
            alt={item.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs tracking-widest uppercase" style={{ color: 'var(--cream-dim)' }}>
            Image coming soon
          </div>
        )}
      </div>

      <div className="p-5">
        <h4 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Playfair Display', color: 'var(--cream)' }}>
          {item.name}
        </h4>
        {item.description && (
          <p className="text-sm leading-relaxed" style={{ color: 'var(--cream-dim)' }}>
            {item.description}
          </p>
        )}
        <div className="mt-4 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
          {hasPriceOptions ? (
            <dl className="space-y-2">
              {item.priceOptions.map((option) => (
                <div key={option.label} className="flex items-baseline justify-between gap-4">
                  <dt className="text-sm" style={{ color: 'var(--cream-dim)' }}>{option.label}</dt>
                  <dd className="price-tag text-lg">${Number(option.price).toFixed(2)}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <span className="price-tag text-lg">
              {item.price > 0 ? `$${item.price.toFixed(2)}` : 'Price coming soon'}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

function GalleryStrip() {
  const photos = [
    { url: 'https://images.unsplash.com/photo-1771285119318-b342c3ecc51c?w=900&h=600&fit=crop&auto=format', alt: 'Afghan grilled platter' },
    { url: 'https://images.unsplash.com/photo-1595007163136-82fb6da20c05?w=900&h=600&fit=crop&auto=format', alt: 'Restaurant dining room' },
    { url: 'https://images.unsplash.com/photo-1771285119408-04cca3b35036?w=900&h=600&fit=crop&auto=format', alt: 'Kebab with salad and peppers' },
    { url: 'https://images.unsplash.com/photo-1557770401-95a068e9440e?w=900&h=600&fit=crop&auto=format', alt: 'Warm restaurant lights' },
    { url: 'https://images.unsplash.com/photo-1705648341120-666923f8b675?w=900&h=600&fit=crop&auto=format', alt: 'Restaurant guests dining' },
    { url: 'https://images.unsplash.com/photo-1777891257717-6a83ac8e0bac?w=900&h=600&fit=crop&auto=format', alt: 'Afghan kebab and flatbread' },
  ]

  return (
    <section className="pt-24 -mx-6">
      <Reveal>
        <div className="text-center mb-10">
          <p className="section-label">Gallery</p>
        </div>
      </Reveal>
      <div className="grid grid-cols-3 md:grid-cols-6 h-40 md:h-64">
        {photos.map((photo) => (
          <div key={photo.url} className="relative overflow-hidden group">
            <img
              src={photo.url}
              alt={photo.alt}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
              style={{ filter: 'saturate(0.8) brightness(0.72)' }}
            />
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: 'rgba(139, 26, 44, 0.3)' }}
            />
          </div>
        ))}
      </div>
    </section>
  )
}

export default function MenuSection() {
  const [active, setActive] = useState('Appetizers')
  const [menuItems, setMenuItems] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const controller = new AbortController()

    async function loadMenu() {
      try {
        const response = await fetch(`${API_BASE_URL}/api/menu`, { signal: controller.signal })
        if (!response.ok) throw new Error('Unable to load menu')

        const items = await response.json()
        setMenuItems(items)
        setStatus('ready')
      } catch (error) {
        if (error.name !== 'AbortError') setStatus('error')
      }
    }

    loadMenu()
    return () => controller.abort()
  }, [])

  const categories = useMemo(
    () => [...new Set(menuItems.map((item) => item.category))],
    [menuItems],
  )
  const activeCategory = categories.includes(active) ? active : (categories[0] ?? 'Appetizers')
  const items = menuItems.filter((item) => item.category === activeCategory)

  return (
    <section id="menu" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <Reveal>
            <p className="section-label mb-3">Explore</p>
            <h2 className="mb-4 leading-tight" style={{ fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'var(--cream)' }}>
              Our Menu
            </h2>
            <OrnamentDivider />
            <p className="mt-4 text-sm max-w-md mx-auto" style={{ color: 'var(--cream-dim)' }}>
              Every dish prepared fresh, every spice sourced with intention. All our meats are 100% Halal.
            </p>
          </Reveal>
        </div>

        {status === 'loading' && (
          <p className="text-center text-sm" style={{ color: 'var(--cream-dim)' }}>Loading our menu…</p>
        )}

        {status === 'error' && (
          <p className="text-center text-sm" style={{ color: 'var(--cream-dim)' }}>
            We could not load the menu right now. Please try again shortly.
          </p>
        )}

        {status === 'ready' && (
          <>
            <Reveal>
              <div className="flex flex-wrap gap-2 justify-center mb-12">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActive(category)}
                    className={`tab-pill px-4 py-2 rounded-full text-xs${activeCategory === category ? ' active' : ''}`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </Reveal>

            <div className="mb-8 flex items-center gap-4">
              <div style={{ height: 1, flex: 1, background: 'var(--border)' }} />
              <h3 className="text-2xl font-semibold" style={{ fontFamily: 'Playfair Display', color: 'var(--gold)', whiteSpace: 'nowrap' }}>
                {activeCategory}
              </h3>
              <div style={{ height: 1, flex: 1, background: 'var(--border)' }} />
            </div>

            <div key={activeCategory} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {items.map((item, index) => (
                <MenuCard key={item.id} item={item} index={index} />
              ))}
            </div>
          </>
        )}

        <Reveal delay={200}>
          <p className="text-center text-xs mt-12 tracking-wide" style={{ color: 'var(--cream-dim)', opacity: 0.5 }}>
            ✦ All meats are certified Halal · Served with house sauces · Prices subject to change ✦
          </p>
        </Reveal>

        <GalleryStrip />
      </div>
    </section>
  )
}
