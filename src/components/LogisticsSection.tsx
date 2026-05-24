import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

const b2bCards = [
  {
    photo: '/מלונותקייטרינג/ChatGPT Image May 20, 2026, 08_18_37 AM (1).png',
    icon:  '/מלונותקייטרינג/ChatGPT Image May 20, 2026, 08_18_37 AM (4).png',
    title: 'מסעדות',
    desc:  'הבנה מעמיקה של צרכי המטבח המסחרי - כמויות גדולות, עקביות ועמידה בלוחות זמנים.',
    delay: '',
  },
  {
    photo: '/מלונותקייטרינג/ChatGPT Image May 20, 2026, 08_18_37 AM (2).png',
    icon:  '/מלונותקייטרינג/ChatGPT Image May 20, 2026, 08_18_37 AM (5).png',
    title: 'מלונות',
    desc:  'פתרונות מותאמים לצרכי מלונות - מנתחים מובחרים לרסטורנט ועד לחדרי אוכל גדולים.',
    delay: 'reveal-d1',
  },
  {
    photo: '/מלונותקייטרינג/ChatGPT Image May 20, 2026, 08_18_37 AM (3).png',
    icon:  '/מלונותקייטרינג/ChatGPT Image May 20, 2026, 08_18_37 AM (6).png',
    title: 'קייטרינג',
    desc:  'גמישות מלאה לאירועים - הזמנות מיוחדות, כמויות משתנות ואספקה בזמן לכל אירוע.',
    delay: 'reveal-d2',
  },
]

export default function LogisticsSection() {
  useEffect(() => {
    ScrollTrigger.batch('.b2b-card', {
      onEnter: batch => {
        batch.forEach(el => el.classList.add('visible'))
        gsap.from(batch, { y: 50, opacity: 0, duration: 0.65, stagger: 0.10, ease: 'power3.out', overwrite: 'auto' })
      },
      start: 'top 88%',
      once: true,
    })

    document.querySelectorAll<HTMLElement>('.b2b-card-photo').forEach(card => {
      const icon = card.querySelector<HTMLImageElement>('.b2b-neon-icon')
      if (!icon) return
      card.addEventListener('mouseenter', () => {
        gsap.to(icon, { y: -9, scale: 1.13, duration: 0.35, ease: 'back.out(1.7)' })
        icon.style.filter = 'drop-shadow(0 0 22px rgba(224,32,32,0.9))'
      })
      card.addEventListener('mouseleave', () => {
        gsap.to(icon, { y: 0, scale: 1, duration: 0.3, ease: 'power2.out' })
        icon.style.filter = 'drop-shadow(0 0 10px rgba(224,32,32,0.55))'
      })
    })

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <section id="logistics" className="logistics" aria-labelledby="logistics-heading">
      <div className="container">

        <header className="section-header reveal">
          <div className="section-tag">
            <span className="t-label">הפצה ולוגיסטיקה</span>
          </div>
          <h2 id="logistics-heading" className="t-h2">מהמחסן שלנו ועד המטבח שלכם</h2>
        </header>

        <div className="logistics-hero reveal">
          <img
            src="/תמונות לסרטון הירו/5.png"
            alt="רכב הפצה ממוקרר של בשר אדום בשקיעה"
            loading="lazy"
          />
          <div className="logistics-hero-overlay">
            <p className="t-body" style={{ maxWidth: '480px', marginBlockEnd: 0 }}>
              ציי רכבים ממוקררים, לוחות זמנים קבועים ומעקב בזמן אמת - כדי שהבשר תמיד יגיע טרי ובמדויק.
            </p>
          </div>
        </div>

        <div className="b2b-cards">
          {b2bCards.map(c => (
            <div key={c.title} className={`b2b-card b2b-card-photo reveal${c.delay ? ' ' + c.delay : ''}`}>
              <div className="b2b-photo-bg" style={{ backgroundImage: `url('${c.photo}')` }}></div>
              <div className="b2b-card-content">
                <div className="b2b-neon-icon-wrap">
                  <img className="b2b-neon-icon" src={c.icon} alt="" aria-hidden="true" />
                </div>
                <h3 className="b2b-title">{c.title}</h3>
                <p className="b2b-desc">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="warehouse-row">
          <div className="warehouse-img reveal">
            <img
              src="/תמונות לסרטון הירו/4.png"
              alt="מחסן קירור של בשר אדום עם קופסות ממותגות"
              loading="lazy"
            />
          </div>
          <div className="warehouse-text reveal reveal-d1">
            <div className="section-tag">
              <span className="t-label">אספקה יציבה</span>
            </div>
            <h3 className="t-h2" style={{ fontSize: 'clamp(1.4rem,2.5vw,2rem)', marginBlockEnd: '1rem' }}>
              מחסן קירור מתקדם, ניהול מלאי חכם
            </h3>
            <p>מחסן הקירור שלנו פועל 24/7 עם ניהול מלאי ממוחשב. אנו מבטיחים זמינות מלאי קבועה ויכולת לספק כמויות גדולות במועד.</p>
            <p>מערכת המעקב שלנו מאפשרת ללקוחות לעקוב אחר הזמנתם בזמן אמת - מהמחסן ועד פתח המטבח.</p>
          </div>
        </div>

      </div>
    </section>
  )
}
