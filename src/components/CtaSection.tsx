export default function CtaSection() {
  return (
    <section id="cta" className="cta-banner" aria-labelledby="cta-heading">
      <div className="cta-banner-bg" aria-hidden="true"></div>

      <div className="container">
        <div className="reveal">
          <div className="section-tag" style={{ justifyContent: 'center', marginBlockEnd: '1.5rem' }}>
            <span className="t-label">בואו נדבר</span>
          </div>

          <h2 id="cta-heading" className="t-h2">העסק שלכם, האיכות שלנו.</h2>

          <p className="t-body">
            בשר אדום מספקת פתרונות בשר איכותיים לעסקים, מסעדות, מלונות וקייטרינג -<br />
            עם מקצוענות, בקרה ואספקה יציבה.
          </p>

          <a href="mailto:info@basar-adom.co.il" className="btn btn-glow btn-red-lg">
            קבלו הצעת מחיר
          </a>
        </div>
      </div>
    </section>
  )
}
