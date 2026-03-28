import React from "react";

const Home = () => {
  const featureData = [
    { icon: "🤝", title: "Smart Matching", text: "AI‑backed matches that cut the noise and surface right-fit deals." },
    { icon: "📊", title: "Analytics Dashboard", text: "Real-time KPI tracking to evaluate startups with confidence." },
    { icon: "💬", title: "Real-time Chat", text: "Direct secure chat with investors and founders within the platform." },
    { icon: "📅", title: "Meeting Scheduling", text: "Automated scheduling, calendar sync, and reminder automation." },
    { icon: "📁", title: "Pitch Deck Sharing", text: "Secure document exchange and collaborative pitch review." },
    { icon: "✔️", title: "Verified Profiles", text: "Trustworthy community with verified identity and track record badges." },
  ];

  const processData = [
    { step: 1, title: "Create Account", text: "Sign up as founder or investor and complete verification quickly." },
    { step: 2, title: "Discover Matches", text: "Browse curated opportunities and investor profiles with intelligent filters." },
    { step: 3, title: "Connect & Meet", text: "Launch conversations, schedule meetings, and close the loop in one place." },
    { step: 4, title: "Grow Together", text: "Track growth with metrics, milestones, and portfolio performance." },
  ];

  const testimonials = [
    { avatar: "🧑‍💼", name: "Aarav Mehta", role: "Founder, NovaTech", quote: "Investora helped us close Series A with high-quality leads in 30 days." },
    { avatar: "👩‍💼", name: "Neha Singh", role: "VC Partner, GreenRiver", quote: "Verified dealflow and data insights doubled our decision speed." },
    { avatar: "👨‍💼", name: "Rohan Bhat", role: "Angel Investor", quote: "Smart matching brought high-growth startups to my desk consistently." },
  ];

  return (
    <div style={{ backgroundColor: "#000000", color: "#f9fafb" }}>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top border-bottom border-2 border-secondary border-opacity-10">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">Investora</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu" aria-controls="navMenu" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navMenu">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
              <li className="nav-item"><a className="nav-link active" aria-current="page" href="#">Home</a></li>
              <li className="nav-item"><a className="nav-link" href="#startups">Startups</a></li>
              <li className="nav-item"><a className="nav-link" href="#dashboard">Dashboard</a></li>
              <li className="nav-item"><a className="nav-link" href="#meetings">Meetings</a></li>
            </ul>
            <div className="d-flex gap-2">
              <a className="btn btn-outline-light btn-sm" href="/login">Login</a>
              <a className="btn btn-success btn-sm" href="/register">Register</a>
            </div>
          </div>
        </div>
      </nav>

      <header className="py-5" style={{ background: "radial-gradient(circle at top right, #0a2b1f 0%, #000000 55%)" }}>
        <div className="container">
          <div className="row align-items-center gy-4">
            <div className="col-lg-6">
              <span className="badge bg-success rounded-pill mb-3 text-uppercase">Investor trusted ecosystem</span>
              <h1 className="display-5 fw-bold">Where Startups Meet <span className="text-success">Smart Investors</span></h1>
              <p className="lead text-secondary mt-3">A premium platform that bridges founders and capital partners through verified profiles, deal insights, and workflow collaboration.</p>
              <div className="d-flex gap-2 flex-wrap mt-4">
                <a className="btn btn-success btn-lg" href="/register">Join as Founder</a>
                <a className="btn btn-outline-light btn-lg" href="/register">Join as Investor</a>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="row row-cols-1 row-cols-md-3 g-3 text-center">
                <div className="col"><div className="card bg-dark border border-secondary p-3 rounded-4 shadow-sm"><h4 className="text-success mb-1">2,080+</h4><small className="text-secondary">Active Startups</small></div></div>
                <div className="col"><div className="card bg-dark border border-secondary p-3 rounded-4 shadow-sm"><h4 className="text-success mb-1">₹340 Cr</h4><small className="text-secondary">Capital Facilitated</small></div></div>
                <div className="col"><div className="card bg-dark border border-secondary p-3 rounded-4 shadow-sm"><h4 className="text-success mb-1">1,750+</h4><small className="text-secondary">Verified Investors</small></div></div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="py-5" id="features">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Platform Features</h2>
            <p className="text-secondary">Comprehensive tools designed for deal execution, growth tracking, and transparent collaboration.</p>
          </div>
          <div className="row g-4">
            {featureData.map((feature, idx) => (
              <div key={idx} className="col-12 col-md-6 col-xl-4">
                <div className="card bg-dark border border-secondary border-opacity-20 rounded-4 shadow-sm h-100 hover-translate" style={{ transition: "transform 0.25s" }}>
                  <div className="card-body">
                    <div className="fs-2 mb-3 text-center">{feature.icon}</div>
                    <h5 className="card-title text-white">{feature.title}</h5>
                    <p className="text-secondary">{feature.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5" id="plans">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="card rounded-4 shadow-lg" style={{ backgroundColor: "#08402b" }}>
                <div className="card-body p-4">
                  <h3 className="text-white">For Startups</h3>
                  <p className="text-secondary">Build your pitch, connect with investors, and grow with verified funding partners.</p>
                  <ul className="text-white ps-3">
                    <li>Investor matchmaking by domain</li>
                    <li>Pitch deck insights & analytics</li>
                    <li>Funding workflows & status tracking</li>
                    <li>Dedicated mentorship network</li>
                  </ul>
                  <a href="/register" className="btn btn-light mt-3">Get Startup Access</a>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card rounded-4 shadow-lg bg-dark border border-secondary border-opacity-20">
                <div className="card-body p-4">
                  <h3 className="text-white">For Investors</h3>
                  <p className="text-secondary">Discover pre-vetted startups, access deal analytics, and manage portfolio performance.</p>
                  <ul className="text-white ps-3">
                    <li>Custom deal feed & filters</li>
                    <li>Risk-scored startup profiles</li>
                    <li>Collaboration & term sheet management</li>
                    <li>Performance benchmarking</li>
                  </ul>
                  <a href="/register" className="btn btn-success mt-3">Start Investing</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5" id="how-it-works">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">How It Works</h2>
            <p className="text-secondary">A simple 4-step process built to accelerate funding and strategic growth.</p>
          </div>
          <div className="row g-4">
            {processData.map((item) => (
              <div key={item.step} className="col-12 col-md-6 col-xl-3">
                <div className="card bg-dark border border-secondary border-opacity-20 rounded-4 shadow-sm h-100">
                  <div className="card-body">
                    <span className="badge bg-success rounded-pill mb-3">{item.step}</span>
                    <h5 className="text-white">{item.title}</h5>
                    <p className="text-secondary">{item.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5" id="testimonials">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Testimonials</h2>
            <p className="text-secondary">User insights from founders and investment partners.</p>
          </div>
          <div className="row g-4">
            {testimonials.map((item, idx) => (
              <div key={idx} className="col-12 col-md-4">
                <div className="card bg-dark border border-secondary border-opacity-20 rounded-4 shadow-sm h-100">
                  <div className="card-body">
                    <p className="text-warning mb-2">★★★★★</p>
                    <p className="text-white fst-italic">"{item.quote}"</p>
                    <div className="d-flex align-items-center mt-3">
                      <div className="rounded-circle bg-success d-flex align-items-center justify-content-center text-black" style={{ width: 42, height: 42 }}>{item.avatar}</div>
                      <div className="ms-3">
                        <p className="mb-0 fw-semibold text-white">{item.name}</p>
                        <small className="text-secondary">{item.role}</small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5" style={{ background: "linear-gradient(135deg, #042a1f 0%, #000 100%)" }}>
        <div className="container text-center">
          <h2 className="fw-bold text-white">Ready to Build the Future?</h2>
          <p className="text-secondary">Launch your investment journey with Investora’s secure, verified platform built for scale.</p>
          <div className="d-flex justify-content-center flex-wrap gap-2 mt-3">
            <a className="btn btn-success btn-lg" href="/register">Sign Up Now</a>
            <a className="btn btn-outline-light btn-lg" href="/contact">Schedule Demo</a>
          </div>
          <div className="row row-cols-1 row-cols-md-3 g-3 mt-4">
            {['No credit card required', 'Secure platform', 'Built for growth'].map((item, idx) => (
              <div key={idx} className="col">
                <div className="card bg-black border border-secondary border-opacity-15 rounded-4 p-3">
                  <p className="text-white mb-0">✔ {item}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-5" style={{ backgroundColor: "#07090A", borderTop: "1px solid rgba(255,255,255,.08)" }}>
        <div className="container">
          <div className="row gy-4">
            <div className="col-md-4">
              <h5 className="text-white">Investora</h5>
              <p className="text-secondary">A premium startup and investor platform built for secure capital growth.</p>
            </div>
            <div className="col-md-2">
              <h6 className="text-white">Quick Links</h6>
              <ul className="list-unstyled text-secondary">
                <li><a className="text-secondary text-decoration-none" href="#">Home</a></li>
                <li><a className="text-secondary text-decoration-none" href="#startups">Startups</a></li>
                <li><a className="text-secondary text-decoration-none" href="#dashboard">Dashboard</a></li>
              </ul>
            </div>
            <div className="col-md-3">
              <h6 className="text-white">Legal</h6>
              <ul className="list-unstyled text-secondary">
                <li><a className="text-secondary text-decoration-none" href="/terms">Terms</a></li>
                <li><a className="text-secondary text-decoration-none" href="/privacy">Privacy</a></li>
                <li><a className="text-secondary text-decoration-none" href="#">Security</a></li>
              </ul>
            </div>
            <div className="col-md-3">
              <h6 className="text-white">Contact</h6>
              <p className="text-secondary mb-1">support@investora.com</p>
              <p className="text-secondary mb-0">+91-98765-43210</p>
            </div>
          </div>
          <p className="text-center text-secondary mt-4 mb-0">© {new Date().getFullYear()} Investora. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
