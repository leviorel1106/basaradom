import { useRef, useState } from 'react'
import gsap from 'gsap'

const beefCuts = [
  { id: 'sirloin',  label: 'סינטה',          img: '/אנימצית פרה/ChatGPT Image May 20, 2026, 01_06_53 AM (8).png',  foodImg: '/חלקים של הפרה/ChatGPT Image May 20, 2026, 03_07_28 PM (1).png', desc: 'נתח גב עליון רך ועדין, עם שיוש מאוזן ומרקם עסיסי. מתאים לסטייקים ולצלייה מהירה.' },
  { id: 'ribeye',   label: 'אנטריקוט',        img: '/אנימצית פרה/ChatGPT Image May 20, 2026, 01_06_47 AM (4).png',  foodImg: '/חלקים של הפרה/ChatGPT Image May 20, 2026, 03_07_29 PM (4).png', desc: 'נתח עסיסי עם שיוש גבוה וטעם בשרי מודגש. בחירה קלאסית לסטייקים איכותיים.' },
  { id: 'filet',    label: 'פילה',            img: '/אנימצית פרה/ChatGPT Image May 20, 2026, 01_06_54 AM (9).png',  foodImg: '/חלקים של הפרה/ChatGPT Image May 20, 2026, 03_07_28 PM (2).png', desc: 'נתח רך במיוחד, נקי ועדין. מתאים למנות פרימיום, צריבה קצרה והגשה מדויקת.' },
  { id: 'ribs',     label: 'צלעות',           img: '/אנימצית פרה/ChatGPT Image May 20, 2026, 01_06_48 AM (5).png',  foodImg: '/חלקים של הפרה/ChatGPT Image May 20, 2026, 03_07_30 PM (6).png', desc: 'נתח עשיר בטעם עם שומן טבעי ומרקם מלא. מתאים לצלייה, עישון ובישול ארוך.' },
  { id: 'shoulder', label: 'כתף',             img: '/אנימצית פרה/ChatGPT Image May 20, 2026, 01_06_46 AM (3).png',  foodImg: '/חלקים של הפרה/ChatGPT Image May 20, 2026, 03_07_30 PM (8).png', desc: 'נתח יציב ורב-שימושי, מתאים לבישול, צלייה איטית, טחינה ועבודה מקצועית.' },
  { id: 'neck',     label: 'צוואר',           img: '/אנימצית פרה/ChatGPT Image May 20, 2026, 01_06_45 AM (2).png',  foodImg: '/חלקים של הפרה/ChatGPT Image May 20, 2026, 03_07_30 PM (7).png', desc: 'נתח בעל טעם עמוק ומרקם עשיר. מתאים לבישול ארוך, טחינה, תבשילים וקדרות.' },
  { id: 'brisket',  label: 'חזה / בריסקט',   img: '/אנימצית פרה/ChatGPT Image May 20, 2026, 01_06_50 AM (6).png',  foodImg: '/חלקים של הפרה/ChatGPT Image May 20, 2026, 03_07_30 PM (9).png', desc: 'נתח עמוק ועשיר, מתאים לעישון, בישול ארוך ופריסה אחרי ריכוך מלא.' },
  { id: 'asado',    label: 'אסאדו / שפונדרה', img: '/אנימצית פרה/ChatGPT Image May 20, 2026, 01_06_52 AM (7).png',  foodImg: '/חלקים של הפרה/ChatGPT Image May 20, 2026, 03_07_29 PM (5).png', desc: 'נתח עמוק ועשיר, עם שכבות שומן וטעם חזק. מתאים לעישון, צלייה איטית ובישול ארוך.' },
  { id: 'shank',    label: 'שוק / שריר',      img: '/אנימצית פרה/ChatGPT Image May 20, 2026, 01_06_56 AM (10).png', foodImg: '/חלקים של הפרה/ChatGPT Image May 20, 2026, 03_07_29 PM (3).png', desc: 'נתח עשיר בטעם, מתאים לבישול ארוך, קדירות, צירים ותבשילים עמוקים.' },
]

const DEFAULT_CUT = 'sirloin'

export default function PackagingSection() {
  const [activeCut, setActiveCut] = useState(DEFAULT_CUT)
  const diagramRef = useRef<HTMLImageElement>(null)
  const foodRef    = useRef<HTMLImageElement>(null)
  const nameRef    = useRef<HTMLParagraphElement>(null)
  const descRef    = useRef<HTMLParagraphElement>(null)

  const cut = beefCuts.find(c => c.id === activeCut) || beefCuts[0]

  const activate = (id: string) => {
    const next = beefCuts.find(c => c.id === id)
    if (!next || id === activeCut) return

    const crossfade = (el: HTMLImageElement | null, src: string) => {
      if (!el) return
      gsap.to(el, { opacity: 0, duration: 0.16, onComplete: () => {
        el.src = src
        gsap.to(el, { opacity: 1, duration: 0.28 })
      }})
    }

    crossfade(diagramRef.current, next.img)
    crossfade(foodRef.current,    next.foodImg)

    gsap.to([nameRef.current, descRef.current], { opacity: 0, y: -5, duration: 0.14, onComplete: () => {
      setActiveCut(id)
      gsap.to([nameRef.current, descRef.current], { opacity: 1, y: 0, duration: 0.24, stagger: 0.05 })
    }})
  }

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    const target = document.querySelector(id)
    if (!target) return
    const top = target.getBoundingClientRect().top + window.scrollY - 80
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <section id="packaging" className="cow-section" aria-labelledby="packaging-heading">
      <div className="cow-layout">

        <div className="cow-info-panel">
          <div className="reveal">
            <div className="section-tag">
              <span className="t-label">קו המוצרים</span>
            </div>
            <span className="red-line"></span>
            <h2 id="packaging-heading" className="t-h2">בחרו את הנתח שלכם</h2>
          </div>
          <p ref={nameRef} className="cow-cut-name reveal reveal-d1">{cut.label}</p>
          <p ref={descRef} className="t-body cow-cut-desc reveal reveal-d2">{cut.desc}</p>
          <div className="cow-food-img-wrapper reveal reveal-d3">
            <img
              ref={foodRef}
              src={cut.foodImg}
              alt="נתח בשר פרימיום"
              loading="lazy"
            />
          </div>
          <a href="#cta" className="btn btn-primary reveal reveal-d4" style={{ alignSelf: 'flex-start' }}
            onClick={e => scrollTo(e, '#cta')}>
            להזמנות לעסקים
          </a>
        </div>

        <div className="cow-diagram-panel reveal">
          <div className="cow-diagram">
            <img
              ref={diagramRef}
              src={cut.img}
              alt="תרשים חלקי הבשר של בשר אדום"
            />

            <svg
              className="cow-svg-overlay"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              role="group"
              aria-label="תרשים נתחי בשר"
            >
              {[
                { key: 'neck',     label: 'בחר נתח צוואר',         points: '76,12 92,9 96,21 94,35 88,42 80,42 72,31 72,19' },
                { key: 'shoulder', label: 'בחר נתח כתף',           points: '60,19 76,19 78,42 72,42 72,52 58,52 56,31' },
                { key: 'ribeye',   label: 'בחר נתח אנטריקוט',      points: '42,16 60,19 62,52 58,52 44,49 40,31' },
                { key: 'sirloin',  label: 'בחר נתח סינטה',         points: '18,14 42,16 42,47 18,47' },
                { key: 'filet',    label: 'בחר נתח פילה',          points: '18,47 44,49 46,66 16,63' },
                { key: 'ribs',     label: 'בחר נתח צלעות',         points: '44,49 62,52 64,68 44,68' },
                { key: 'asado',    label: 'בחר נתח אסאדו שפונדרה', points: '42,68 64,68 66,87 40,87' },
                { key: 'brisket',  label: 'בחר נתח חזה בריסקט',   points: '62,52 80,42 84,61 84,85 64,85 64,68' },
                { key: 'shank',    label: 'בחר נתח שוק שריר',      points: '16,63 44,66 46,89 14,89 8,75' },
              ].map(r => (
                <polygon
                  key={r.key}
                  className={`cow-region${activeCut === r.key ? ' active' : ''}`}
                  data-key={r.key}
                  tabIndex={0}
                  role="button"
                  aria-label={r.label}
                  points={r.points}
                  onMouseEnter={() => activate(r.key)}
                  onClick={() => activate(r.key)}
                  onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(r.key) } }}
                />
              ))}
            </svg>
          </div>
        </div>

      </div>
    </section>
  )
}
