export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="row g-5">

          {/* Brand */}
          <div className="col-lg-4 col-md-6">
            <div className="d-flex align-items-center gap-2 mb-2">
              <div className="brand-icon"><i className="fas fa-wrench" /></div>
              <div className="footer-brand">AutoExpert <span>Karachi</span></div>
            </div>
            <p className="footer-desc">
              Pakistan's most trusted mobile mechanic and car inspection service. We bring the garage to your doorstep.
            </p>
            <div className="social-links">
              {[['fab fa-facebook-f','#'],['fab fa-instagram','#'],['fab fa-whatsapp','#'],['fab fa-youtube','#'],['fab fa-tiktok','#']].map(([icon, href]) => (
                <a key={icon} href={href}><i className={icon} /></a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6">
            <div className="footer-heading">Quick Links</div>
            <ul className="footer-links">
              {[['#hero','Home'],['#services','Services'],['#inspection','Car Inspection'],['#why','About Us'],['#cta-banner','Book Now']].map(([href,label]) => (
                <li key={label}><a href={href}><i className="fas fa-chevron-right fa-xs me-1" />{label}</a></li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="col-lg-2 col-md-6">
            <div className="footer-heading">Services</div>
            <ul className="footer-links">
              {['Brake Repair','Oil Change','Engine Diagnostics','Battery Replacement','AC & Cooling','Tire Services'].map((s) => (
                <li key={s}><a href="#services">{s}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-lg-4 col-md-6">
            <div className="footer-heading">Contact Us</div>
            <div className="footer-contact-item"><i className="fas fa-map-marker-alt" /><span>Karachi, Pakistan</span></div>
            <div className="footer-contact-item"><i className="fas fa-phone-flip" /><span>+92 307 309 6564</span></div>
            <div className="footer-contact-item"><i className="fas fa-envelope" /><span>info@autoexpertkarachi.com</span></div>
            <div className="footer-contact-item">
              <i className="fas fa-clock" />
              <span>Mon – Sat: 8:00 AM – 8:00 PM<br />Sunday: 9:00 AM – 5:00 PM<br />Friday: Closed</span>
            </div>
          </div>

        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          © 2026 AutoExpert Karachi. All rights reserved. &nbsp;|&nbsp; Designed with <i className="fas fa-heart" style={{ color: 'var(--orange)' }} /> in Pakistan
        </div>
      </div>
    </footer>
  );
}
