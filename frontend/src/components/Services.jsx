const SERVICES = [
  {
    icon: 'fas fa-circle-stop',
    title: 'Brake Repair',
    desc: 'Complete brake system inspection, pad replacement, rotor resurfacing, and hydraulic line checks to keep you safe on every journey.',
  },
  {
    icon: 'fas fa-oil-can',
    title: 'Oil Change',
    desc: 'Quick and clean oil and filter replacement using premium synthetic or conventional oil — done at your home or office in under 30 minutes.',
  },
  {
    icon: 'fas fa-microchip',
    title: 'Engine Diagnostics',
    desc: 'Advanced OBD-II scan tool diagnostics to pinpoint check engine lights, performance issues, and fault codes accurately and fast.',
  },
  {
    icon: 'fas fa-battery-full',
    title: 'Battery Replacement',
    desc: 'On-site battery testing, replacement, and terminal cleaning. We stock all major battery brands to get your car started right away.',
  },
  {
    icon: 'fas fa-wind',
    title: 'AC & Cooling',
    desc: 'Refrigerant recharge, compressor inspection, radiator flush, and thermostat checks to keep your car cool all year round.',
  },
  {
    icon: 'fas fa-tire',
    title: 'Tire Services',
    desc: "Flat tire repair, rotation, balancing, and pressure checks. We'll have you rolling safely without any trip to a tire shop.",
  },
];

export default function Services({ onBookNow }) {
  return (
    <section id="services">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-tag">What We Do</span>
          <h2 className="section-title">Our <span>Services</span></h2>
          <div className="divider mx-auto" />
          <p className="text-muted" style={{ maxWidth: 520, margin: '0 auto' }}>
            From routine maintenance to complex repairs — all performed at your location by certified mechanics.
          </p>
        </div>

        <div className="row g-4">
          {SERVICES.map((svc) => (
            <div key={svc.title} className="col-md-6 col-lg-4">
              <div className="service-card">
                <div className="svc-icon"><i className={svc.icon} /></div>
                <h4>{svc.title}</h4>
                <p>{svc.desc}</p>
                <button className="svc-link" onClick={onBookNow}>
                  Book Now <i className="fas fa-arrow-right fa-xs" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
