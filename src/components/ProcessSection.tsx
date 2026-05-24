import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

export default function ProcessSection() {
  useEffect(() => {
    ScrollTrigger.batch('.process-card', {
      onEnter: batch => {
        batch.forEach(el => el.classList.add('visible'))
        gsap.from(batch, { y: 40, opacity: 0, duration: 0.6, stagger: 0.09, ease: 'power2.out', overwrite: 'auto' })
      },
      start: 'top 88%',
      once: true,
    })

    // Hand icon hover
    const handIcon = document.getElementById('process-icon-1')
    if (handIcon) {
      const card01 = handIcon.closest('.process-card')
      card01?.addEventListener('mouseenter', () => {
        gsap.to(handIcon, { y: -7, rotate: -8, duration: 0.35, ease: 'back.out(1.7)', transformOrigin: '50% 50%' })
      })
      card01?.addEventListener('mouseleave', () => {
        gsap.to(handIcon, { y: 0, rotate: 0, duration: 0.3, ease: 'power2.out' })
      })
    }

    // Shield checkmark draw-in
    const checkPath = document.querySelector<SVGElement>('.check-path')
    if (checkPath) {
      gsap.set(checkPath, { strokeDasharray: 10, strokeDashoffset: 10 })
      const card02 = checkPath.closest('.process-card')
      card02?.addEventListener('mouseenter', () => {
        gsap.to(checkPath, { strokeDashoffset: 0, duration: 0.4, ease: 'power2.out' })
      })
      card02?.addEventListener('mouseleave', () => {
        gsap.to(checkPath, { strokeDashoffset: 10, duration: 0.28, ease: 'power2.in' })
      })
    }

    // Snowflake spin
    const snowflake = document.getElementById('process-icon-3')
    if (snowflake) {
      const card03 = snowflake.closest('.process-card')
      card03?.addEventListener('mouseenter', () => {
        gsap.to(snowflake, { rotation: '+=60', duration: 0.5, ease: 'power2.out', transformOrigin: '50% 50%' })
      })
    }

    // Truck slide + snap
    const truck = document.getElementById('process-icon-4')
    if (truck) {
      const card04 = truck.closest('.process-card')
      card04?.addEventListener('mouseenter', () => {
        gsap.timeline()
          .to(truck, { x: 9, duration: 0.18, ease: 'power2.in' })
          .to(truck, { x: 0, duration: 0.4, ease: 'elastic.out(1, 0.5)' })
      })
    }

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <section id="process" className="process" aria-labelledby="process-heading">
      <div className="process-bg" aria-hidden="true"></div>

      <div className="container">
        <header className="section-header reveal" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-tag">
            <span className="t-label">למה בשר אדום</span>
          </div>
          <h2 id="process-heading" className="t-h2">ארבעה עקרונות. אפס פשרות.</h2>
        </header>

        <div className="process-grid">

          <article className="process-card has-photo photo-p1 reveal">
            <svg className="process-icon" id="process-icon-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"/>
              <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2"/>
              <path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8"/>
              <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>
            </svg>
            <span className="process-num">01</span>
            <h3 className="process-title">בחירה מקצועית</h3>
            <p className="process-desc">כל נתח נבחר ביד - ע"י מומחים עם עשרות שנות ניסיון בתעשייה. אנו מחפשים את הטוב ביותר ולא מתפשרים.</p>
          </article>

          <article className="process-card has-photo photo-p2 reveal reveal-d1">
            <svg className="process-icon" id="process-icon-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <polyline className="check-path" points="9,12 11,14 15,10" strokeDasharray="10" strokeDashoffset="0"/>
            </svg>
            <span className="process-num">02</span>
            <h3 className="process-title">בקרת איכות</h3>
            <p className="process-desc">מערכת בקרה רב-שלבית מבטיחה עקביות בכל משלוח. תיעוד מלא, טמפרטורות מבוקרות ועמידה בתקנים.</p>
          </article>

          <article className="process-card has-photo photo-p3 reveal reveal-d2">
            <svg className="process-icon" id="process-icon-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/>
              <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/><line x1="19.07" y1="4.93" x2="4.93" y2="19.07"/>
              <line x1="12" y1="6" x2="9" y2="3"/><line x1="12" y1="6" x2="15" y2="3"/>
              <line x1="18" y1="12" x2="21" y2="9"/><line x1="18" y1="12" x2="21" y2="15"/>
              <line x1="12" y1="18" x2="9" y2="21"/><line x1="12" y1="18" x2="15" y2="21"/>
              <line x1="6" y1="12" x2="3" y2="9"/><line x1="6" y1="12" x2="3" y2="15"/>
            </svg>
            <span className="process-num">03</span>
            <h3 className="process-title">שרשרת קירור</h3>
            <p className="process-desc">שרשרת קור רציפה מהמקור ועד המסירה. טמפרטורה מבוקרת בכל שלב - ממחסן הקירור ועד הרכב המקרר.</p>
          </article>

          <article className="process-card has-photo photo-p4 reveal reveal-d3">
            <svg className="process-icon" id="process-icon-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="1" y="3" width="15" height="13" rx="1"/>
              <path d="M16 8h4l3 3v5h-7V8z"/>
              <circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
            </svg>
            <span className="process-num">04</span>
            <h3 className="process-title">הפצה לעסקים</h3>
            <p className="process-desc">אספקה מסודרת ואמינה למסעדות, מלונות וחברות קייטרינג. לוחות זמנים קבועים ושירות לקוחות מקצועי.</p>
          </article>

        </div>

        <div className="process-image-strip reveal">
          <img src="/basaradom/hero-images/10.png" alt="נתח בשר פרימיום של בשר אדום" loading="lazy" />
          <div className="process-image-strip-overlay">
            <span className="t-label">הניסיון שלנו מדבר בעד עצמו</span>
          </div>
        </div>

      </div>
    </section>
  )
}
