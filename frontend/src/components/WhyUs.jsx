const REASONS = [
  { icon: 'fas fa-location-dot', title: 'We Come to You', desc: 'Home, office, or roadside — our mechanics arrive fully equipped at your chosen location.' },
  { icon: 'fas fa-user-shield',  title: 'Certified Mechanics', desc: 'All technicians are background-checked, licensed, and trained on modern vehicles.' },
  { icon: 'fas fa-tag',          title: 'Transparent Pricing', desc: "Upfront quotes with no hidden fees. You know exactly what you're paying before we start." },
  { icon: 'fas fa-clock',        title: 'Same-Day Service', desc: 'Book in the morning, get serviced by afternoon. Fast turnaround, no long waits.' },
  { icon: 'fas fa-shield-halved',title: 'Service Guarantee', desc: '12-month / 12,000 km warranty on all repairs. Your satisfaction is guaranteed.' },
  { icon: 'fas fa-star',         title: '5-Star Rated', desc: 'Consistently rated 4.9/5 by thousands of happy customers across the city.' },
];

export default function WhyUs({ onBookNow }) {
  return (
    <section id="why">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-5">
            <span className="section-tag">Why Choose Us</span>
            <h2 className="section-title">The <span>Smarter</span> Way to Service Your Car</h2>
            <div className="divider" />
            <p className="text-muted" style={{ lineHeight: 1.75 }}>
              We combine professional expertise with ultimate convenience. Forget towing fees and
              waiting rooms — AutoExpert Karachi delivers certified service straight to your door.
            </p>
            <button className="btn btn-book mt-3 px-4 py-2" onClick={onBookNow}>
              Get a Free Quote
            </button>
          </div>

          <div className="col-lg-7">
            <div className="row g-3">
              {REASONS.map((r) => (
                <div key={r.title} className="col-sm-6">
                  <div className="why-card">
                    <div className="why-icon"><i className={r.icon} /></div>
                    <div>
                      <h5>{r.title}</h5>
                      <p>{r.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
