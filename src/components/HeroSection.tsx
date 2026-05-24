import { useEffect } from 'react'

export default function HeroSection() {
  useEffect(() => {
    const heroVideo = document.querySelector('.hero-video') as HTMLVideoElement | null
    if (!heroVideo || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const handler = () => {
      const scrolled = window.scrollY
      if (scrolled < window.innerHeight) {
        heroVideo.style.transform = `translateY(${scrolled * 0.25}px)`
      }
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    const scrollArrow = document.querySelector('.scroll-arrow') as HTMLElement | null
    if (!scrollArrow) return
    const handler = () => {
      scrollArrow.style.opacity = window.scrollY > 120 ? '0' : '1'
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    const target = document.querySelector(id)
    if (!target) return
    const top = target.getBoundingClientRect().top + window.scrollY - 80
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <section id="hero" className="hero" aria-label="כותרת ראשית">

      <video className="hero-video" autoPlay muted loop playsInline aria-hidden="true">
        <source src="/basaradom/hero-video.mp4" type="video/mp4" />
      </video>

      <div className="hero-overlay" aria-hidden="true"></div>
      <div className="hero-fade"    aria-hidden="true"></div>

      <div className="hero-content">
        <span className="hero-label">מסורת של איכות</span>

        <h1 className="hero-h1">
          מהמקצוענות שבבחירה<br />
          ועד <em>השלמות</em> שבצלחת
        </h1>

        <p className="hero-sub">
          בשר פרימיום לעסקים - מסעדות, מלונות וקייטרינג.<br />
          בחירה מקצועית, בקרת איכות ואספקה יציבה.
        </p>

        <div className="hero-btns">
          <a href="#cta"      className="btn btn-primary btn-red-lg" onClick={e => scrollTo(e, '#cta')}>דברו איתנו</a>
          <a href="#products" className="btn btn-outline  btn-red-lg" onClick={e => scrollTo(e, '#products')}>להזמנות לעסקים</a>
        </div>
      </div>

      <div className="scroll-arrow" aria-hidden="true">
        <span></span>
      </div>

    </section>
  )
}
