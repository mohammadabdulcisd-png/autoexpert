const LEFT_ITEMS = [
  'Engine & Performance Check', 'Transmission & Gearbox',
  'Brake System Evaluation',    'Suspension & Steering',
  'Cooling & Heating System',   'Exhaust System Review',
  'Fuel System Inspection',     'Battery & Charging Test',
  'Electrical & Wiring Audit',  'Lights & Indicators Check',
];
const RIGHT_ITEMS = [
  'Interior Condition Review',  'Exterior Paint & Body',
  'Tire Tread & Pressure',      'Wheel Alignment Check',
  'OBD Diagnostic Scan',        'Fluid Level Assessment',
  'AC & Climate Control',       'Safety Features Test',
  'Underbody Inspection',       'Detailed Report Provided',
];

export default function Inspection({ onBookNow }) {
  return (
    <section id="inspection">
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="row align-items-center g-5">

          {/* Left */}
          <div className="col-lg-5">
            <span className="section-tag">Our Flagship Service</span>
            <h2 className="section-title">Comprehensive <span>Car Inspection</span></h2>
            <div className="divider" />
            <p className="insp-lead">
              Our certified inspectors perform a thorough multi-point check on every system of your
              vehicle — giving you complete peace of mind whether you're buying, selling, or just maintaining.
            </p>
            <div className="d-flex align-items-center gap-3 my-4">
              <div className="insp-badge">200+</div>
              <div className="insp-badge-label">Point<br />Inspection</div>
            </div>
            <button className="btn btn-book px-4 py-2 mt-2" onClick={onBookNow}>
              <i className="fas fa-clipboard-check me-2" />Book an Inspection
            </button>
          </div>

          {/* Right – checklist */}
          <div className="col-lg-7">
            <div className="insp-card">
              <div className="row g-0">
                <div className="col-sm-6 pe-sm-3">
                  <ul className="insp-list">
                    {LEFT_ITEMS.map((item) => (
                      <li key={item}><i className="fas fa-check-circle" /> {item}</li>
                    ))}
                  </ul>
                </div>
                <div className="col-sm-6 ps-sm-3" style={{ borderLeft: '1px solid rgba(255,255,255,.06)' }}>
                  <ul className="insp-list">
                    {RIGHT_ITEMS.map((item) => (
                      <li key={item}><i className="fas fa-check-circle" /> {item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="d-flex flex-wrap gap-3 mt-4 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,.08)' }}>
                {[['60 min','Average Time'],['PDF','Full Report'],['All','Makes & Models']].map(([v,l]) => (
                  <div key={l} className="text-center px-3" style={l !== 'Average Time' ? { borderLeft: '1px solid rgba(255,255,255,.1)' } : {}}>
                    <div style={{ fontFamily: "'Barlow Condensed',sans-serif", fontSize: '1.6rem', fontWeight: 800, color: 'var(--orange)' }}>{v}</div>
                    <div style={{ fontSize: '.78rem', color: 'rgba(255,255,255,.45)', textTransform: 'uppercase', letterSpacing: '.8px' }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
