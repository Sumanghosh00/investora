import { Link } from "react-router-dom";
import Logo from "../components/Logo";

function Home() {
  return (
    <div style={{ backgroundColor: "#000000", color: "#ffffff" }}>
      {/* Hero Section */}
      <section className="bg-gradient text-black py-5" style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <h1 className="display-4 fw-bold mb-4" style={{ color: "white" }}>
                Connect Investors with Game-Changing Startups
              </h1>
              <p className="lead mb-4" style={{ color: "rgba(255, 255, 255, 0.9)" }}>
                Investora is the premier platform where innovative startups meet visionary investors. Build the future together.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <Link to="/login" className="btn btn-outline-light btn-lg">
                  Login
                </Link>
                <Link to="/register" className="btn btn-light btn-lg">
                  Get Started
                </Link>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="card bg-black bg-opacity-10 border-light">
                <div className="card-body p-5">
                  <div className="text-center">
                    <Logo size="xlarge" showText={false} />
                    <p className="mt-4 text-white fw-bold" style={{ fontSize: "1.5rem" }}>Investora</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5" style={{ backgroundColor: "#000000", color: "#ffffff" }}>
        <div className="container">
          <h2 className="text-center fw-bold mb-5" style={{ color: "#ffffff" }}>Why Choose Investora?</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <div className="mb-3">
                    <svg width="60" height="60" viewBox="0 0 60 60" className="text-primary">
                      <circle cx="30" cy="30" r="28" fill="none" stroke="currentColor" strokeWidth="2" />
                      <path d="M 30 15 L 38 25 L 50 25 L 40 33 L 43 45 L 30 38 L 17 45 L 20 33 L 10 25 L 22 25 Z" fill="currentColor" />
                    </svg>
                  </div>
                  <h5 className="card-title fw-bold">Vetted Opportunities</h5>
                  <p className="card-text text-muted">
                    Every startup is carefully screened and validated to ensure quality and growth potential.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <div className="mb-3">
                    <svg width="60" height="60" viewBox="0 0 60 60" className="text-success">
                      <circle cx="30" cy="30" r="28" fill="none" stroke="currentColor" strokeWidth="2" />
                      <path d="M 20 30 L 28 38 L 42 20" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h5 className="card-title fw-bold">Transparent Process</h5>
                  <p className="card-text text-muted">
                    Clear metrics, real-time updates, and complete visibility into your investment journey.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <div className="mb-3">
                    <svg width="60" height="60" viewBox="0 0 60 60" className="text-info">
                      <circle cx="30" cy="30" r="28" fill="none" stroke="currentColor" strokeWidth="2" />
                      <path d="M 15 30 L 25 25 L 30 35 L 35 20 L 45 30" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h5 className="card-title fw-bold">Growth Support</h5>
                  <p className="card-text text-muted">
                    Access mentorship, resources, and networking to accelerate success for both parties.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* For Investors Section */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <div className="card bg-primary bg-opacity-10 border-primary">
                <div className="card-body p-4">
                  <h5 className="card-title text-primary fw-bold">For Investors</h5>
                  <p className="card-text">Discover and invest in high-potential startups with strong teams and innovative ideas.</p>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <h3 className="fw-bold mb-3">Invest Smart</h3>
              <ul className="list-unstyled">
                <li className="mb-3">
                  <span className="badge bg-primary me-2">✓</span>
                  Curated startup deals aligned with your investment criteria
                </li>
                <li className="mb-3">
                  <span className="badge bg-primary me-2">✓</span>
                  Diversify your portfolio with early-stage opportunities
                </li>
                <li className="mb-3">
                  <span className="badge bg-primary me-2">✓</span>
                  Detailed due diligence and financial projections
                </li>
                <li className="mb-3">
                  <span className="badge bg-primary me-2">✓</span>
                  Network with other successful investors
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* For Startups Section */}
      <section className="py-5" style={{ backgroundColor: "#000000", color: "#ffffff" }}>
        <div className="container">
          <div className="row align-items-center flex-lg-row-reverse">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <div className="card bg-success bg-opacity-10 border-success">
                <div className="card-body p-4">
                  <h5 className="card-title text-success fw-bold">For Startups</h5>
                  <p className="card-text">Raise capital from investors who believe in your vision and want to support your growth.</p>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <h3 className="fw-bold mb-3">Fuel Your Growth</h3>
              <ul className="list-unstyled">
                <li className="mb-3">
                  <span className="badge bg-success me-2">✓</span>
                  Access to qualified and engaged investor pool
                </li>
                <li className="mb-3">
                  <span className="badge bg-success me-2">✓</span>
                  Tools to showcase your vision and business model
                </li>
                <li className="mb-3">
                  <span className="badge bg-success me-2">✓</span>
                  Strategic guidance from experienced mentors
                </li>
                <li className="mb-3">
                  <span className="badge bg-success me-2">✓</span>
                  Community of founders and industry experts
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-5" style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
        <div className="container text-white">
          <h2 className="text-center fw-bold mb-5">By The Numbers</h2>
          <div className="row text-center g-4">
            <div className="col-md-3 col-sm-6">
              <h2 className="fw-bold mb-2">500+</h2>
              <p className="mb-0">Startups on Platform</p>
            </div>
            <div className="col-md-3 col-sm-6">
              <h2 className="fw-bold mb-2">2.5K+</h2>
              <p className="mb-0">Registered Investors</p>
            </div>
            <div className="col-md-3 col-sm-6">
              <h2 className="fw-bold mb-2">$150M+</h2>
              <p className="mb-0">Capital Deployed</p>
            </div>
            <div className="col-md-3 col-sm-6">
              <h2 className="fw-bold mb-2">85%</h2>
              <p className="mb-0">Success Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-5" style={{ backgroundColor: "#000000", color: "#ffffff" }}>
        <div className="container">
          <h2 className="text-center fw-bold mb-5" style={{ color: "#ffffff" }}>How It Works</h2>
          <div className="row g-4">
            <div className="col-md-6 col-lg-3">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center">
                  <div className="badge bg-primary mb-3" style={{ width: "50px", height: "50px", fontSize: "1.5rem" }}>
                    1
                  </div>
                  <h5 className="card-title fw-bold">Sign Up</h5>
                  <p className="card-text text-muted">Create your account and complete your profile</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center">
                  <div className="badge bg-primary mb-3" style={{ width: "50px", height: "50px", fontSize: "1.5rem" }}>
                    2
                  </div>
                  <h5 className="card-title fw-bold">Match</h5>
                  <p className="card-text text-muted">Browse opportunities or get matched</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center">
                  <div className="badge bg-primary mb-3" style={{ width: "50px", height: "50px", fontSize: "1.5rem" }}>
                    3
                  </div>
                  <h5 className="card-title fw-bold">Connect</h5>
                  <p className="card-text text-muted">Take meetings and discuss opportunities</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center">
                  <div className="badge bg-primary mb-3" style={{ width: "50px", height: "50px", fontSize: "1.5rem" }}>
                    4
                  </div>
                  <h5 className="card-title fw-bold">Grow</h5>
                  <p className="card-text text-muted">Close deals and build lasting partnerships</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-5" style={{ backgroundColor: "#000000", color: "#ffffff" }}>
        <div className="container">
          <h2 className="text-center fw-bold mb-2" style={{ color: "#ffffff" }}>What Our Community Says</h2>
          <p className="text-center text-muted mb-5">Real feedback from investors and founders who've transformed their journey with Investora</p>
          <div className="row g-4">
            {/* Investor Testimonial 1 */}
            <div className="col-md-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm" style={{ backgroundColor: "#1a1a1a" }}>
                <div className="card-body">
                  <div className="mb-3">
                    <span className="text-warning">★★★★★</span>
                  </div>
                  <p className="card-text mb-3" style={{ color: "#e0e0e0" }}>
                    "Investora helped me discover TechFlow Labs, which has delivered 35% returns in just 18 months. The platform's vetting process is thorough and the support team is exceptional."
                  </p>
                  <div className="d-flex align-items-center">
                    <div className="rounded-circle" style={{ width: "40px", height: "40px", backgroundColor: "#667eea", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: "bold" }}>
                      RJ
                    </div>
                    <div className="ms-3">
                      <p className="mb-0 fw-bold">Rajesh Joshi</p>
                      <small className="text-muted">Angel Investor</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Founder Testimonial 1 */}
            <div className="col-md-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm" style={{ backgroundColor: "#1a1a1a" }}>
                <div className="card-body">
                  <div className="mb-3">
                    <span className="text-warning">★★★★★</span>
                  </div>
                  <p className="card-text mb-3" style={{ color: "#e0e0e0" }}>
                    "Using Investora, we raised $2M in our Series A within 3 months. The investor network is incredibly qualified and the onboarding process is seamless. Highly recommended!"
                  </p>
                  <div className="d-flex align-items-center">
                    <div className="rounded-circle" style={{ width: "40px", height: "40px", backgroundColor: "#764ba2", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: "bold" }}>
                      AS
                    </div>
                    <div className="ms-3">
                      <p className="mb-0 fw-bold">Aisha Shah</p>
                      <small className="text-muted">Founder & CEO, DataViz AI</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Investor Testimonial 2 */}
            <div className="col-md-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm" style={{ backgroundColor: "#1a1a1a" }}>
                <div className="card-body">
                  <div className="mb-3">
                    <span className="text-warning">★★★★★</span>
                  </div>
                  <p className="card-text mb-3" style={{ color: "#e0e0e0" }}>
                    "As someone new to startup investing, Investora provided the perfect launchpad. Their educational resources and transparent deal pipeline made my first investment smooth and confident."
                  </p>
                  <div className="d-flex align-items-center">
                    <div className="rounded-circle" style={{ width: "40px", height: "40px", backgroundColor: "#00A8E8", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: "bold" }}>
                      MP
                    </div>
                    <div className="ms-3">
                      <p className="mb-0 fw-bold">Michael Park</p>
                      <small className="text-muted">Corporate Investor</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Founder Testimonial 2 */}
            <div className="col-md-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm" style={{ backgroundColor: "#1a1a1a" }}>
                <div className="card-body">
                  <div className="mb-3">
                    <span className="text-warning">★★★★★</span>
                  </div>
                  <p className="card-text mb-3" style={{ color: "#e0e0e0" }}>
                    "The mentorship network on Investora is invaluable. Beyond capital, we got strategic guidance that helped us scale to 50+ employees. Best platform for early-stage founders."
                  </p>
                  <div className="d-flex align-items-center">
                    <div className="rounded-circle" style={{ width: "40px", height: "40px", backgroundColor: "#667eea", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: "bold" }}>
                      NK
                    </div>
                    <div className="ms-3">
                      <p className="mb-0 fw-bold">Nikita Kapoor</p>
                      <small className="text-muted">Co-founder, CloudSync</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Investor Testimonial 3 */}
            <div className="col-md-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm" style={{ backgroundColor: "#1a1a1a" }}>
                <div className="card-body">
                  <div className="mb-3">
                    <span className="text-warning">★★★★★</span>
                  </div>
                  <p className="card-text mb-3" style={{ color: "#e0e0e0" }}>
                    "I've made 8 investments through Investora and 6 have shown exceptional growth. The platform's due diligence reports save hours of research, and the ROI has been impressive."
                  </p>
                  <div className="d-flex align-items-center">
                    <div className="rounded-circle" style={{ width: "40px", height: "40px", backgroundColor: "#764ba2", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: "bold" }}>
                      PC
                    </div>
                    <div className="ms-3">
                      <p className="mb-0 fw-bold">Priya Chand</p>
                      <small className="text-muted">Venture Capitalist</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Founder Testimonial 3 */}
            <div className="col-md-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm" style={{ backgroundColor: "#1a1a1a" }}>
                <div className="card-body">
                  <div className="mb-3">
                    <span className="text-warning">★★★★★</span>
                  </div>
                  <p className="card-text mb-3" style={{ color: "#e0e0e0" }}>
                    "Investora connected us with our ideal lead investor within weeks. The platform's interface is intuitive, and the support team helped us present our vision perfectly."
                  </p>
                  <div className="d-flex align-items-center">
                    <div className="rounded-circle" style={{ width: "40px", height: "40px", backgroundColor: "#00A8E8", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: "bold" }}>
                      AR
                    </div>
                    <div className="ms-3">
                      <p className="mb-0 fw-bold">Arjun Reddy</p>
                      <small className="text-muted">Founder, GreenTech Solutions</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5 text-white" style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="lead mb-4">Join hundreds of successful investors and startups on Investora</p>
          <div className="d-flex gap-3 justify-content-center flex-wrap">
            <Link to="/register" className="btn btn-light btn-lg">
              Sign Up as Startup
            </Link>
            <Link to="/register" className="btn btn-outline-light btn-lg">
              Sign Up as Investor
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-5">
        <div className="container">
          <div className="row mb-4" style={{color: '#ffffff'}}>
            <div className="col-md-4 mb-3 mb-md-0">
              <h5 className="fw-bold mb-3">Investora</h5>
              <p className="text-white">Connecting visionary investors with innovative startups to build the future.</p>
            </div>
            <div className="col-md-2 mb-3 mb-md-0">
              <h5 className="fw-bold mb-3">Quick Links</h5>
              <ul className="list-unstyled">
                <li><Link to="/" className="text-white text-decoration-none">Home</Link></li>
                <li><Link to="/login" className="text-white text-decoration-none">🔐 Login</Link></li>
                <li><Link to="/register" className="text-white text-decoration-none">📝 Register</Link></li>
              </ul>
            </div>
            <div className="col-md-3 mb-3 mb-md-0">
              <h5 className="fw-bold mb-3">Legal</h5>
              <ul className="list-unstyled">
                <li><Link to="/terms" className="text-white text-decoration-none">Terms & Conditions</Link></li>
                <li><a href="#" className="text-white text-decoration-none">Privacy Policy</a></li>
                <li><a href="#" className="text-white text-decoration-none">Cookie Policy</a></li>
              </ul>
            </div>
            <div className="col-md-3">
              <h5 className="fw-bold mb-3">Contact</h5>
              <ul className="list-unstyled" style={{color: '#ffffff'}}>
                <li>Email: hello@investora.com</li>
                <li>Phone: 1(800) INVEST-1</li>
                <li>Address: 123 Innovation St, Tech City</li>
              </ul>
            </div>
          </div>
          <hr className="bg-secondary" />
          <div className="text-center" style={{color: '#ffffff'}}>
            <p className="mb-0">&copy; 2026 Investora. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;