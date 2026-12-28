import { useState } from 'react'
import './App.css'

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <>
      <nav className="nav">
        <div className="nav-inner">
          <a href="/" className="nav-logo">
            <span className="logo-text">MTS 3.0</span>
          </a>
          <button className="nav-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
            <span className="hamburger"></span>
          </button>
          <div className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
            <a href="#program">Program</a>
            <a href="#speakers">Speakers</a>
            <a href="#tickets">Tickets</a>
            <a href="#venue">Venue</a>
            <a href="#partners">Partners</a>
            <a href="#gallery">Gallery</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
            <a href="#hackathon" className="nav-link-highlight">Hackathon</a>
            <a href="#tickets" className="nav-cta">Get Ticket</a>
          </div>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-inner">
          <div className="hero-badge">A gathering of the greatest Muslim minds in Tech in Nigeria</div>
          <h1 className="hero-title">
            Muslim Tech Summit 3.0<br />
            <span className="hero-title-accent">The Muslim Edge</span>
          </h1>
          <p className="hero-subtitle">IMAN, INNOVATE, IMPACT</p>
          <div className="hero-details">
            <div className="hero-detail">
              <span className="hero-detail-icon">📅</span>
              <span>February 7, 2027</span>
            </div>
            <div className="hero-detail">
              <span className="hero-detail-icon">📍</span>
              <span>Obafemi Awolowo University, Ile‑Ife</span>
            </div>
          </div>
          <p className="hero-tagline">A day designed for transformation — skills, clarity, community, and real opportunities.</p>
          <div className="hero-actions">
            <a href="#tickets" className="btn btn-primary">Get Ticket</a>
            <a href="#partners" className="btn btn-secondary">Become a Partner</a>
          </div>
          <div className="hero-themes">
            <div className="theme-pill">IMAN</div>
            <div className="theme-pill">INNOVATE</div>
            <div className="theme-pill">IMPACT</div>
          </div>
        </div>
      </header>

      <section className="section section-intro">
        <div className="container">
          <div className="intro-content">
            <p className="intro-subtitle">The Muslim Edge</p>
            <p className="intro-powered">Powered by FATEMSA OAU</p>
            <h2 className="intro-title">IMAN INNOVATE IMPACT</h2>
            <p className="intro-text">It's the Muslim Tech Summit. Bigger. Better. 3.0.</p>
            <p className="intro-description">MTS 1.0 brought the energy. MTS 2.0 raises the bar — sharper speakers, stronger workshops, bigger outcomes.</p>
          </div>
        </div>
      </section>

      <section className="section section-stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">500+</div>
              <div className="stat-label">Attendees</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">20+</div>
              <div className="stat-label">Industry leaders</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">15+</div>
              <div className="stat-label">Projects showcased</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">₦500K</div>
              <div className="stat-label">Prizes distributed</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-theme">
        <div className="container">
          <h2 className="section-title">The Theme, decoded.</h2>
          <p className="section-subtitle">Young Muslims are navigating dual identities — this summit answers: "Can I be authentically Muslim and world‑class in tech?"</p>
          <div className="theme-grid">
            <div className="theme-card theme-iman">
              <h3 className="theme-card-title">IMAN</h3>
              <p className="theme-card-subtitle">(Faith)</p>
              <p className="theme-card-desc">Islamic principles as professional advantage — integrity, discipline, service, excellence.</p>
            </div>
            <div className="theme-card theme-innovate">
              <h3 className="theme-card-title">INNOVATE</h3>
              <p className="theme-card-desc">Building solutions that matter — from emerging tech to entrepreneurship.</p>
            </div>
            <div className="theme-card theme-impact">
              <h3 className="theme-card-title">IMPACT</h3>
              <p className="theme-card-desc">Purpose-driven careers that serve the Ummah and humanity.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-schedule" id="program">
        <div className="container">
          <h2 className="section-title">A day designed for transformation.</h2>
          <p className="section-subtitle">Scroll through the flow — keynote energy, practical workshops, and real opportunities.</p>
          <div className="schedule-timeline">
            <div className="schedule-item">
              <div className="schedule-time">10:30</div>
              <div className="schedule-content">
                <h3 className="schedule-title">Keynote</h3>
                <p className="schedule-desc">Inspiration meets strategy.</p>
              </div>
            </div>
            <div className="schedule-item">
              <div className="schedule-time">12:00</div>
              <div className="schedule-content">
                <h3 className="schedule-title">Panel I</h3>
                <p className="schedule-desc">Technical innovation (AI, emerging tech).</p>
              </div>
            </div>
            <div className="schedule-item">
              <div className="schedule-time">13:45</div>
              <div className="schedule-content">
                <h3 className="schedule-title">Workshops</h3>
                <p className="schedule-desc">Six concurrent tracks with certification.</p>
              </div>
            </div>
            <div className="schedule-item">
              <div className="schedule-time">15:30</div>
              <div className="schedule-content">
                <h3 className="schedule-title">Panel II</h3>
                <p className="schedule-desc">Career + entrepreneurship.</p>
              </div>
            </div>
            <div className="schedule-item">
              <div className="schedule-time">All day</div>
              <div className="schedule-content">
                <h3 className="schedule-title">Showcase + Opportunities</h3>
                <p className="schedule-desc">Projects, recruiters, mentorship, prizes.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-speakers" id="speakers">
        <div className="container">
          <h2 className="section-title">Meet our speakers.</h2>
          <p className="section-subtitle">Builders, mentors, and leaders across IMAN, INNOVATE, IMPACT.</p>
          <div className="speakers-grid">
            <div className="speaker-card">
              <div className="speaker-header">
                <div className="speaker-avatar">
                  <span className="avatar-placeholder">AA</span>
                </div>
                <span className="speaker-role chip">Keynote</span>
              </div>
              <h3 className="speaker-name">Mr. Abba Abubakar Aliyu</h3>
              <p className="speaker-title">Managing Director & CEO</p>
              <p className="speaker-org">Rural Electrification Agency (REA)</p>
            </div>
            <div className="speaker-card">
              <div className="speaker-header">
                <div className="speaker-avatar">
                  <span className="avatar-placeholder">MA</span>
                </div>
                <span className="speaker-role chip">Panel</span>
              </div>
              <h3 className="speaker-name">Dr. Murtala Adam</h3>
              <p className="speaker-title">Associate Professor</p>
              <p className="speaker-org">Obafemi Awolowo University</p>
            </div>
            <div className="speaker-card">
              <div className="speaker-header">
                <div className="speaker-avatar">
                  <span className="avatar-placeholder">SA</span>
                </div>
                <span className="speaker-role chip">Panel</span>
              </div>
              <h3 className="speaker-name">Mr. Sulaimon Abiola</h3>
              <p className="speaker-title">Founder, Skill Afrika</p>
              <p className="speaker-org">Columnist & Thought Leader on Carbon Finance</p>
            </div>
            <div className="speaker-card">
              <div className="speaker-header">
                <div className="speaker-avatar">
                  <span className="avatar-placeholder">TO</span>
                </div>
                <span className="speaker-role chip">Panel</span>
              </div>
              <h3 className="speaker-name">Taslim Oseni</h3>
              <p className="speaker-title">Senior Software Engineer</p>
              <p className="speaker-org">Cowrywise / eQualitie</p>
            </div>
            <div className="speaker-card">
              <div className="speaker-header">
                <div className="speaker-avatar">
                  <span className="avatar-placeholder">AI</span>
                </div>
                <span className="speaker-role chip">Panel</span>
              </div>
              <h3 className="speaker-name">Akinlabi Idris</h3>
              <p className="speaker-title">Founder, SQWADS</p>
              <p className="speaker-org">African People Operations Specialist</p>
            </div>
          </div>
          <div className="speakers-actions">
            <a href="#speakers" className="btn btn-navy">View all speakers</a>
          </div>
        </div>
      </section>

      <section className="section section-workshops">
        <div className="container">
          <h2 className="section-title">Workshops with certifications.</h2>
          <p className="section-subtitle">Six concurrent skill tracks designed to help attendees do something useful tomorrow.</p>
          <div className="workshops-grid">
            <div className="workshop-card">
              <h3 className="workshop-title">Python Programming</h3>
              <span className="workshop-badge">Certification</span>
              <p className="workshop-desc">Build a strong foundation.</p>
            </div>
            <div className="workshop-card">
              <h3 className="workshop-title">Web Development</h3>
              <span className="workshop-badge">Certification</span>
              <p className="workshop-desc">Ship modern websites.</p>
            </div>
            <div className="workshop-card">
              <h3 className="workshop-title">Data Analysis</h3>
              <span className="workshop-badge">Certification</span>
              <p className="workshop-desc">Turn data into insight.</p>
            </div>
            <div className="workshop-card">
              <h3 className="workshop-title">Mobile App Development</h3>
              <span className="workshop-badge">Certification</span>
              <p className="workshop-desc">Build for Android/iOS.</p>
            </div>
            <div className="workshop-card">
              <h3 className="workshop-title">UI/UX Design</h3>
              <span className="workshop-badge">Certification</span>
              <p className="workshop-desc">Design with clarity.</p>
            </div>
            <div className="workshop-card">
              <h3 className="workshop-title">Digital Marketing</h3>
              <span className="workshop-badge">Certification</span>
              <p className="workshop-desc">Grow with strategy.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-partners" id="partners">
        <div className="container">
          <h2 className="section-title">Partners powering the pipeline.</h2>
          <p className="section-subtitle">Brands and organizations investing in talent, skills, and opportunity.</p>
          <div className="partners-grid">
            <div className="partner-logo">Hilaq</div>
            <div className="partner-logo">Megatron's Workstation</div>
            <div className="partner-logo">Geegstack Academy</div>
            <div className="partner-logo">CampusCrave</div>
            <div className="partner-logo">Starshield Global Services</div>
          </div>
          <div className="partners-actions">
            <a href="#partners" className="btn btn-secondary">Become a Partner</a>
          </div>
        </div>
      </section>

      <section className="section section-venue" id="venue">
        <div className="container">
          <h2 className="section-title">Venue</h2>
          <p className="section-subtitle">Obafemi Awolowo University, Ile‑Ife. Clear directions, prayer spaces, and a day designed for focus.</p>
          <div className="venue-card">
            <div className="venue-placeholder">
              <span className="venue-icon">🏛️</span>
              <p>OAK Park Conference Hall</p>
            </div>
            <a href="#venue" className="btn btn-navy">View Venue Details</a>
          </div>
        </div>
      </section>

      <section className="section section-cta">
        <div className="container">
          <h2 className="section-title">Join the movement.</h2>
          <p className="section-subtitle">MTS is an annual summit where Muslim students discover that faith and technology aren't just compatible — they're powerful together.</p>
          <div className="cta-actions">
            <a href="#tickets" className="btn btn-primary">Get Ticket</a>
            <a href="#partners" className="btn btn-secondary">Become a Partner</a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-inner">
            <div className="footer-brand">
              <span className="footer-logo">Muslim Tech Summit 2.0</span>
              <p className="footer-powered">Powered by FATEMSA OAU</p>
              <p className="footer-tagline">The Muslim Edge — IMAN, INNOVATE, IMPACT</p>
              <p className="footer-date">February 7, 2027 • Obafemi Awolowo University, Ile‑Ife</p>
            </div>
            <div className="footer-links">
              <a href="#tickets">Tickets</a>
              <a href="#partners">Sponsors / Partners</a>
              <a href="#contact">Contact</a>
              <a href="#faq">FAQ</a>
              <a href="#hackathon">Hackathon</a>
            </div>
            <div className="footer-social">
              <a href="https://www.instagram.com/fatemsaoau" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="https://x.com/fatemsa_oau" target="_blank" rel="noopener noreferrer">X</a>
              <a href="https://www.linkedin.com/company/fatemsaoauife/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://www.facebook.com/fatemsa.oau" target="_blank" rel="noopener noreferrer">Facebook</a>
            </div>
          </div>
          <div className="footer-bottom">
            <a href="#code-of-conduct">Code of Conduct</a>
            <span>•</span>
            <a href="#privacy">Privacy</a>
            <span>© 2026 MTS. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
