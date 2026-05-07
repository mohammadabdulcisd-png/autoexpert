export default function Hero({ onBookNow }) {
  return (
    <section id="hero">
      <div className="container hero-content py-5">
        <div className="row justify-content-start">
          <div className="col-lg-7">
            <div className="hero-badge fade-up">
              <i className="fas fa-circle-check" /> Trusted Mobile Mechanic
            </div>
            <h1 className="hero-title fade-up delay-1">
              Expert Mobile<br />Mechanic &<br /><span>Car Inspection</span>
            </h1>
            <p className="hero-desc fade-up delay-2">
              Professional repairs and inspections at your doorstep. No garage visits — we come to
              you, fully equipped, ready to get your car back on the road.
            </p>
            <div className="d-flex flex-wrap gap-3 fade-up delay-3">
              <button className="btn btn-hero-primary" onClick={onBookNow}>
                <i className="fas fa-calendar-check me-2" />Book a Service
              </button>
              <a className="btn btn-hero-outline" href="#services">
                <i className="fas fa-tools me-2" />Our Services
              </a>
            </div>

            <div className="hero-stats fade-up delay-4">
              <div>
                <div className="stat-num">5,000+</div>
                <div className="stat-label">Cars Serviced</div>
              </div>
              <div>
                <div className="stat-num">200+</div>
                <div className="stat-label">Inspection Points</div>
              </div>
              <div>
                <div className="stat-num">4.9★</div>
                <div className="stat-label">Customer Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
