export default function StorySection() {
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    const target = document.querySelector(id)
    if (!target) return
    const top = target.getBoundingClientRect().top + window.scrollY - 80
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <section id="story" className="story" aria-labelledby="story-heading">
      <div className="story-grid">

        <div className="story-text">
          <div className="reveal">
            <div className="section-tag">
              <span className="t-label">הסיפור שלנו</span>
            </div>
            <span className="red-line"></span>
            <h2 id="story-heading" className="t-h2" style={{ marginBlockEnd: '1.5rem' }}>
              מהמקצוענות שבבחירה ועד השלמות שבצלחת
            </h2>
          </div>

          <p className="reveal reveal-d1">
            בשר אדום נוסדה מתוך אמונה פשוטה: עסק שמכין אוכל מדהים מתחיל בחומר הגלם. כל נתח שמגיע אלינו עובר תהליך סלקציה קפדני - ממקורות מוכחים בדרום אמריקה, אוסטרליה ומקומות נבחרים ברחבי העולם.
          </p>

          <p className="reveal reveal-d2">
            הצוות המקצועי שלנו מכיר בכך שמסעדה, מלון או חברת קייטרינג לא יכולים להרשות לעצמם אי-עקביות. לכן אנו מחויבים לאיכות ללא פשרות - מהבחירה במקור, דרך שרשרת הקירור, ועד לאספקה לדלת המטבח שלכם.
          </p>

          <div className="reveal reveal-d3">
            <a href="#cta" className="btn btn-primary" onClick={e => scrollTo(e, '#cta')}>קבלו הצעת מחיר</a>
          </div>
        </div>

        <div className="story-image reveal">
          <img
            src="/תמונות לסרטון הירו/ChatGPT Image May 17, 2026, 01_49_59 PM (5).png"
            alt="שף מקצועי של בשר אדום בוחן נתח בשר באריזת ואקום"
            loading="lazy"
          />
        </div>

      </div>
    </section>
  )
}
