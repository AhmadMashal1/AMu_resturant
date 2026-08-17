function OrnamentDivider() {
  return (
    <div className="ornament my-2">
      <span style={{ color: 'var(--gold)', fontSize: '1rem' }}>&#10022;</span>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="py-12 px-6" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="text-2xl font-semibold" style={{ fontFamily: 'Playfair Display', color: 'var(--cream)' }}>AMu</span>
            <span className="text-[9px] tracking-[0.35em] uppercase" style={{ color: 'var(--gold)' }}>Restaurant</span>
          </div>
          <div className="flex flex-wrap gap-6 justify-center">
            {[
              { label: 'Our Menu', id: 'menu' },
              { label: 'Our Story', id: 'about' },
              { label: 'Specials', id: 'specials' },
              { label: 'Contact', id: 'contact' },
            ].map(({ label, id }) => (
              <button
                key={id}
                type="button"
                className="text-xs tracking-widest uppercase transition-opacity duration-200 hover:opacity-100 opacity-40"
                style={{ color: 'var(--cream)' }}
                onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="text-xs text-center" style={{ color: 'var(--cream-dim)', opacity: 0.4 }}>
            &copy; {new Date().getFullYear()} AMu Restaurant &middot; All Rights Reserved
          </div>
        </div>
        <OrnamentDivider />
        <p className="text-center text-[10px] mt-4" style={{ color: 'var(--cream-dim)', opacity: 0.25 }}>
          Crafted with tradition &middot; 100% Halal &middot; Ajax, Canada
        </p>
      </div>
    </footer>
  )
}
