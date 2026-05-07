export default function CtaBanner({ onBookNow }) {
  return (
    <section id="cta-banner">
      <div className="container">
        <div className="row align-items-center g-4">
          <div className="col-lg-8">
            <h2 className="cta-title">Ready to Book Your Service?</h2>
            <p className="cta-sub">Same-day appointments available. Serving all major areas — we come to you!</p>
          </div>
          <div className="col-lg-4 text-lg-end d-flex flex-wrap gap-3 justify-content-lg-end">
            <a href="tel:+923073096564" className="btn btn-cta-white">
              <i className="fas fa-phone-flip me-2" />Call Now
            </a>
            <button
              className="btn"
              style={{ background: 'rgba(0,0,0,.15)', color: '#fff', fontFamily: "'Barlow Condensed',sans-serif", fontSize: '1.1rem', fontWeight: 800, padding: '.75rem 2rem', borderRadius: '8px' }}
              onClick={onBookNow}
            >
              <i className="fas fa-calendar me-2" />Book Online
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
