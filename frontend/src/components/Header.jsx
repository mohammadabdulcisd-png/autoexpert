import { useEffect } from 'react';

export default function Header({ onBookNow }) {
  // Navbar shadow on scroll
  useEffect(() => {
    const nav = document.getElementById('mainNav');
    const handler = () => nav?.classList.toggle('scrolled', window.scrollY > 30);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav id="mainNav" className="navbar navbar-expand-lg sticky-top">
      <div className="container">
        <a className="navbar-brand" href="#hero">
          <div className="brand-icon"><i className="fas fa-wrench" /></div>
          <span className="brand-text">AutoExpert <span>Karachi</span></span>
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
          aria-controls="navMenu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1 mb-2 mb-lg-0">
            <li className="nav-item"><a className="nav-link active" href="#hero">Home</a></li>
            <li className="nav-item"><a className="nav-link" href="#services">Services</a></li>
            <li className="nav-item"><a className="nav-link" href="#inspection">Car Inspection</a></li>
            <li className="nav-item"><a className="nav-link" href="#why">About</a></li>
            <li className="nav-item ms-lg-3">
              <button className="btn btn-book" onClick={onBookNow}>Book Now</button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
