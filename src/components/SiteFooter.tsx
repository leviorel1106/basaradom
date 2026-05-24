const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
  e.preventDefault()
  const target = document.querySelector(id)
  if (!target) return
  const top = target.getBoundingClientRect().top + window.scrollY - 80
  window.scrollTo({ top, behavior: 'smooth' })
}

export default function SiteFooter() {
  return (
    <footer id="footer" className="site-footer" role="contentinfo">
      <div className="container">

        <div className="footer-grid">

          <div className="footer-brand">
            <div className="logo" style={{ marginBlockEnd: '1rem' }}>
              <span className="logo-main">בשר אדום</span>
              <span className="logo-sub">איכות ללא פשרות</span>
            </div>
            <p>ספקית בשר פרימיום לעסקים - מסעדות, מלונות וקייטרינג. ייבוא ישיר, בחירה מקצועית ואספקה יציבה.</p>
          </div>

          <div>
            <p className="footer-col-title">ניווט</p>
            <ul className="footer-links">
              <li><a href="#process"   onClick={e => scrollTo(e, '#process')}>איכות</a></li>
              <li><a href="#products"  onClick={e => scrollTo(e, '#products')}>מוצרים</a></li>
              <li><a href="#story"     onClick={e => scrollTo(e, '#story')}>הסיפור שלנו</a></li>
              <li><a href="#logistics" onClick={e => scrollTo(e, '#logistics')}>הפצה</a></li>
              <li><a href="#cta"       onClick={e => scrollTo(e, '#cta')}>צור קשר</a></li>
            </ul>
          </div>

          <div>
            <p className="footer-col-title">צור קשר</p>
            <address className="footer-contact" style={{ fontStyle: 'normal' }}>

              <div className="footer-contact-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.5a19.79 19.79 0 01-3.07-8.68A2 2 0 012.18 1h3a2 2 0 012 1.72c.13 1.03.37 2.05.72 3.03a2 2 0 01-.45 2.1l-1.27 1.27a16 16 0 006.29 6.29l1.27-1.27a2 2 0 012.1-.45c.98.35 2 .59 3.03.72A2 2 0 0122 16.92z"/>
                </svg>
                <span>03-000-0000</span>
              </div>

              <div className="footer-contact-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                </svg>
                <span>info@basar-adom.co.il</span>
              </div>

              <div className="footer-contact-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                <span>אזור המרכז, ישראל</span>
              </div>

            </address>
          </div>

          <div>
            <p className="footer-col-title">אישורי איכות</p>
            <div className="quality-badges">

              <div className="quality-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  <polyline points="9,12 11,14 15,10"/>
                </svg>
                <span>כשרות מהדרין</span>
              </div>

              <div className="quality-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>
                </svg>
                <span>אספקה בזמן</span>
              </div>

              <div className="quality-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14.5 10c-.83 0-1.5-.67-1.5-1.5v-5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5zM20.5 10H19V8.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
                  <path d="M9.5 14c.83 0 1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5S8 21.33 8 20.5v-5c0-.83.67-1.5 1.5-1.5zM3.5 14H5v1.5c0 .83-.67 1.5-1.5 1.5S2 16.33 2 15.5 2.67 14 3.5 14z"/>
                </svg>
                <span>ייבוא ישיר</span>
              </div>

              <div className="quality-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="1" y="3" width="15" height="13"/>
                  <path d="M16 8h4l3 3v5h-7V8z"/>
                  <circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
                </svg>
                <span>שרשרת קירור</span>
              </div>

            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2025 בשר אדום - איכות ללא פשרות.</p>
          <p>כל הזכויות שמורות</p>
        </div>

      </div>
    </footer>
  )
}
