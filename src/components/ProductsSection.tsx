import { useEffect } from 'react'
import gsap from 'gsap'

const products = [
  {
    num: '01',
    name: 'בקר',
    desc: 'נתחי בקר פרימיום - אנטריקוט, סינטה, פילה וצלעות. ייבוא ישיר מדרום אמריקה ואוסטרליה.',
    img: '/סקשיין קטגוריות/ChatGPT Image May 19, 2026, 04_28_31 PM (1).png',
    delay: '',
  },
  {
    num: '02',
    name: 'טלה',
    desc: 'טלה מובחר - צלעות, כתף ורגל. מרעה חופשי, בחירה קפדנית ועיבוד מקצועי.',
    img: '/סקשיין קטגוריות/ChatGPT Image May 19, 2026, 04_28_31 PM (2).png',
    delay: 'reveal-d1',
  },
  {
    num: '03',
    name: 'עוף',
    desc: 'עוף טרי ואיכותי - חזה, שוק, ירך ושלם. מעיבוד מבוקר לאיכות עקבית.',
    img: '/סקשיין קטגוריות/ChatGPT Image May 19, 2026, 04_28_31 PM (3).png',
    delay: 'reveal-d2',
  },
  {
    num: '04',
    name: 'דגים',
    desc: 'פירות ים ודגים מובחרים - טריים וקפואים. מגוון רחב לכל צורכי המטבח המקצועי.',
    img: '/סקשיין קטגוריות/ChatGPT Image May 19, 2026, 04_28_32 PM (4).png',
    delay: 'reveal-d3',
  },
]

export default function ProductsSection() {
  useEffect(() => {
    document.querySelectorAll<HTMLElement>('.product-card[data-img]').forEach(card => {
      const bg = card.querySelector<HTMLElement>('.product-card-bg')
      if (bg) bg.style.backgroundImage = `url('${card.dataset.img}')`

      card.addEventListener('mouseenter', () => {
        gsap.to(bg, { scale: 1.07, opacity: 0.52, duration: 0.5, ease: 'power2.out' })
      })
      card.addEventListener('mouseleave', () => {
        gsap.to(bg, { scale: 1, opacity: 0.3, duration: 0.45, ease: 'power2.out' })
      })
    })
  }, [])

  return (
    <section id="products" className="products">
      <div className="container">

        <header className="section-header reveal">
          <div className="section-tag">
            <span className="t-label">הקטגוריות שלנו</span>
          </div>
          <h2 className="t-h2">כל מה שצריך, במקום אחד.</h2>
        </header>

        <div className="products-grid">
          {products.map(p => (
            <article
              key={p.num}
              className={`product-card reveal${p.delay ? ' ' + p.delay : ''}`}
              data-img={p.img}
            >
              <div className="product-card-bg" aria-hidden="true"></div>
              <div className="product-card-body">
                <span className="product-num">{p.num}</span>
                <h3 className="product-name">{p.name}</h3>
                <p className="product-desc">{p.desc}</p>
                <span className="product-arrow" aria-hidden="true">←</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
