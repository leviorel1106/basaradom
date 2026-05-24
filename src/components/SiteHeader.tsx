import { useEffect, useState } from 'react'

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => {
    setMenuOpen(false)
    document.body.style.overflow = ''
  }

  const toggleMenu = () => {
    const next = !menuOpen
    setMenuOpen(next)
    document.body.style.overflow = next ? 'hidden' : ''
  }

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    const target = document.querySelector(id)
    if (!target) return
    const top = target.getBoundingClientRect().top + window.scrollY - 80
    window.scrollTo({ top, behavior: 'smooth' })
    closeMenu()
  }

  return (
    <>
      {/* Backdrop overlay when mobile menu is open */}
      {menuOpen && (
        <div
          onClick={closeMenu}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.55)',
            zIndex: 1040,
          }}
          aria-hidden="true"
        />
      )}

      <header className={`site-header${scrolled ? ' scrolled' : ''}`} role="banner">
        <div className="header-inner">

          <a href="#hero" className="logo" aria-label="בשר אדום - עמוד הבית"
            onClick={e => scrollTo(e, '#hero')}>
            <span className="logo-main">בשר אדום</span>
            <span className="logo-sub">איכות ללא פשרות</span>
          </a>

          <nav className={`nav-menu${menuOpen ? ' open' : ''}`} role="navigation" aria-label="ניווט ראשי">
            <a href="#process"   className="nav-link" onClick={e => scrollTo(e, '#process')}>איכות</a>
            <a href="#products"  className="nav-link" onClick={e => scrollTo(e, '#products')}>מוצרים</a>
            <a href="#story"     className="nav-link" onClick={e => scrollTo(e, '#story')}>תהליך</a>
            <a href="#logistics" className="nav-link" onClick={e => scrollTo(e, '#logistics')}>הפצה</a>
            <a href="#cta"       className="nav-link" onClick={e => scrollTo(e, '#cta')}>צור קשר</a>
            <a href="#cta" className="btn btn-primary nav-cta" onClick={e => scrollTo(e, '#cta')}>להזמנות לעסקים</a>
          </nav>

          <button
            className={`menu-toggle${menuOpen ? ' open' : ''}`}
            aria-label="פתח תפריט"
            aria-expanded={menuOpen}
            onClick={toggleMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

        </div>
      </header>
    </>
  )
}
