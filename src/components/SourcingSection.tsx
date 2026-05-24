import { useEffect, useRef } from 'react'
import { GlobePulse } from './ui/GlobePulse'

const stats = [
  { count: '15+', label: 'שנות ניסיון', delay: '' },
  { count: '8 מדינות', label: 'מקורות ייבוא', delay: 'reveal-d1' },
  { count: '500+', label: 'לקוחות עסקיים', delay: 'reveal-d2' },
]

const flags = [
  'ארגנטינה', 'ברזיל', 'אוסטרליה', 'אורוגוואי', 'ניו זילנד', 'ישראל',
]

export default function SourcingSection() {
  const counterRefs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const targets = [{ val: 15, suffix: '+' }, { val: 8, suffix: ' מדינות' }, { val: 500, suffix: '+' }]
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        const el = entry.target as HTMLElement
        const idx = counterRefs.current.indexOf(el)
        if (idx < 0) return
        const { val, suffix } = targets[idx]
        const duration = 1400
        const step = Math.ceil(duration / val)
        let current = 0
        const tick = () => {
          current = Math.min(current + Math.ceil(val / 60), val)
          el.textContent = current + suffix
          if (current < val) setTimeout(tick, step)
        }
        tick()
        observer.unobserve(el)
      })
    }, { threshold: 0.5 })

    counterRefs.current.forEach(el => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="sourcing" className="sourcing" aria-labelledby="sourcing-heading">
      <div className="container">

        <div className="reveal">
          <div className="section-tag" style={{ justifyContent: 'center' }}>
            <span className="t-label">מקורות הייבוא</span>
          </div>
          <h2 id="sourcing-heading" className="t-h2">ייבוא ממקורות מובילים בעולם</h2>
          <p className="t-body">בשר אדום עובדת עם מקורות איכותיים ונבחרים, כדי לספק לעסקים בישראל בשר ברמה גבוהה, עקבית ומבוקרת.</p>
        </div>

        <div className="sourcing-stats">
          {stats.map((s, i) => (
            <div key={i} className={`stat-pill reveal${s.delay ? ' ' + s.delay : ''}`}>
              <span
                className="stat-value"
                ref={el => { counterRefs.current[i] = el }}
              >
                {s.count}
              </span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        <div className="globe-wrapper reveal" style={{ overflow: 'visible' }}>
          <GlobePulse className="w-full" />
        </div>

        <div className="sourcing-flags" style={{ marginBlockStart: '2rem' }}>
          {flags.map(f => (
            <div key={f} className="sourcing-flag">
              <span className="sourcing-flag-dot"></span>
              {f}
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
