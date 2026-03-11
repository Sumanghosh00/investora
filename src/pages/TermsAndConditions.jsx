import { Link } from "react-router-dom";
import Logo from "../components/Logo";

function TermsAndConditions() {
  return (
    <div style={{ backgroundColor: "#000000", color: "#ffffff", minHeight: "100vh" }}>
      {/* Header Section */}
      <section className="py-4" style={{ backgroundColor: "#1a1a1a", borderBottom: "1px solid #333" }}>
        <div className="container">
          <div className="d-flex justify-content-between align-items-center">
            <Link to="/" className="text-decoration-none">
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Logo size="small" showText={false} />
                <span className="fw-bold" style={{ color: "#ffffff" }}>Investora</span>
              </div>
            </Link>
            <Link to="/" className="btn btn-outline-light btn-sm">
              Back to Home
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <h1 className="display-5 fw-bold mb-2">Terms and Conditions</h1>
              <p className="text-muted mb-5">Last Updated: February 28, 2026</p>

              {/* 1. Acceptance of Terms */}
              <div className="mb-5">
                <h2 className="h4 fw-bold mb-3">1. Acceptance of Terms</h2>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  By accessing and using the Investora platform ("Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>
              </div>

              {/* 2. Use License */}
              <div className="mb-5">
                <h2 className="h4 fw-bold mb-3">2. Use License</h2>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  Permission is granted to temporarily download one copy of the materials (information or software) on Investora's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                </p>
                <ul style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  <li>Modify or copy the materials</li>
                  <li>Use the materials for any commercial purpose or for any public display</li>
                  <li>Attempt to decompile or reverse engineer any software contained on the Service</li>
                  <li>Remove any copyright or other proprietary notations from the materials</li>
                  <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
                  <li>Violate any applicable laws or regulations related to access to or use of the Service</li>
                </ul>
              </div>

              {/* 3. Disclaimer */}
              <div className="mb-5">
                <h2 className="h4 fw-bold mb-3">3. Disclaimer</h2>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  The materials on Investora's website are provided "as is". Investora makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                </p>
              </div>

              {/* 4. Limitations */}
              <div className="mb-5">
                <h2 className="h4 fw-bold mb-3">4. Limitations</h2>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  In no event shall Investora or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Investora's website, even if Investora or an authorized representative has been notified orally or in writing of the possibility of such damage.
                </p>
              </div>

              {/* 5. Accuracy of Materials */}
              <div className="mb-5">
                <h2 className="h4 fw-bold mb-3">5. Accuracy of Materials</h2>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  The materials appearing on Investora's website could include technical, typographical, or photographic errors. Investora does not warrant that any of the materials on the website are accurate, complete, or current. Investora may make changes to the materials contained on its website at any time without notice.
                </p>
              </div>

              {/* 6. Links */}
              <div className="mb-5">
                <h2 className="h4 fw-bold mb-3">6. Links</h2>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  Investora has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Investora of the site. Use of any such linked website is at the user's own risk.
                </p>
              </div>

              {/* 7. Modifications */}
              <div className="mb-5">
                <h2 className="h4 fw-bold mb-3">7. Modifications</h2>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  Investora may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
                </p>
              </div>

              {/* 8. User Accounts */}
              <div className="mb-5">
                <h2 className="h4 fw-bold mb-3">8. User Accounts</h2>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  When you create an account on Investora, you agree to:
                </p>
                <ul style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  <li>Provide accurate, current, and complete information</li>
                  <li>Maintain the security of your password and account</li>
                  <li>Accept responsibility for all activities that occur under your account</li>
                  <li>Comply with all applicable laws and regulations</li>
                  <li>Not engage in any unlawful or fraudulent activity</li>
                </ul>
              </div>

              {/* 9. Investment Disclaimer */}
              <div className="mb-5">
                <h2 className="h4 fw-bold mb-3">9. Investment Disclaimer</h2>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  Investora provides a platform for connecting investors with startup opportunities. The information provided on the Service is for informational purposes only and should not be construed as investment advice. Past performance is not indicative of future results. All investments carry risk, including potential loss of principal.
                </p>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  Users are responsible for conducting their own due diligence and consulting with qualified financial and legal advisors before making any investment decisions.
                </p>
              </div>

              {/* 10. Intellectual Property Rights */}
              <div className="mb-5">
                <h2 className="h4 fw-bold mb-3">10. Intellectual Property Rights</h2>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  The content, features, and functionality of the Service, including but not limited to all information, software, text, displays, images, video, and audio, are owned by Investora, its licensors, or other providers of such material and are protected by copyright, trademark, and other intellectual property laws.
                </p>
              </div>

              {/* 11. User-Generated Content */}
              <div className="mb-5">
                <h2 className="h4 fw-bold mb-3">11. User-Generated Content</h2>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  You retain all rights to any content you submit, post, or display on Investora. By submitting content to the Service, you grant Investora a worldwide, non-exclusive, royalty-free license to use, reproduce, modify, and distribute such content in connection with the Service.
                </p>
              </div>

              {/* 12. Privacy */}
              <div className="mb-5">
                <h2 className="h4 fw-bold mb-3">12. Privacy</h2>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  Investora collects basic user information such as name, email, contact details, and company information to provide and improve our platform services.
                </p>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  We use this information to manage accounts, connect investors and startups, and ensure platform security.
                </p>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  We do not sell personal data to third parties. Information may be shared only when required for platform functionality or by law.
                </p>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  We implement reasonable security measures to protect user data, but users are responsible for maintaining the confidentiality of their login credentials.
                </p>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  By using Investora, you agree to this Privacy Policy.
                </p>
              </div>

              {/* 13. Prohibited Activities */}
              <div className="mb-5">
                <h2 className="h4 fw-bold mb-3">13. Prohibited Activities</h2>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  You agree not to engage in any of the following prohibited activities:
                </p>
                <ul style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  <li>Harassing, threatening, or defaming other users</li>
                  <li>Using the Service for any illegal purpose or in violation of any laws</li>
                  <li>Impersonating another person or entity</li>
                  <li>Transmitting malware, viruses, or any code of destructive nature</li>
                  <li>Attempting to gain unauthorized access to the Service or systems</li>
                  <li>Using automated tools or scripts to scrape or manipulate the Service</li>
                  <li>Posting spam, promotional content, or unsolicited messages</li>
                  <li>Manipulating investment information or providing false data</li>
                  <li>Attempting to circumvent security measures or payment systems</li>
                </ul>
              </div>

              {/* 14. User Conduct */}
              <div className="mb-5">
                <h2 className="h4 fw-bold mb-3">14. User Conduct</h2>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  Users are responsible for maintaining appropriate and professional conduct on the platform. This includes:
                </p>
                <ul style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  <li>Being honest and truthful in all dealings and communications</li>
                  <li>Respecting the intellectual property rights of others</li>
                  <li>Complying with applicable securities laws and regulations</li>
                  <li>Not engaging in fraud, misrepresentation, or deceptive practices</li>
                  <li>Not disclosing confidential information of other users or companies</li>
                  <li>Treating all participants with respect and professionalism</li>
                </ul>
              </div>

              {/* 15. Service Availability */}
              <div className="mb-5">
                <h2 className="h4 fw-bold mb-3">15. Service Availability</h2>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  While Investora strives to maintain continuous service, we do not guarantee that the Service will be available at all times. The Service may be subject to interruptions, delays, or unavailability due to:
                </p>
                <ul style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  <li>Scheduled maintenance and updates</li>
                  <li>Technical difficulties or system failures</li>
                  <li>Natural disasters or events beyond our control</li>
                  <li>Security incidents or cyber attacks</li>
                  <li>Third-party service failures</li>
                </ul>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8", marginTop: "15px" }}>
                  Investora shall not be liable for any losses or damages resulting from such interruptions or unavailability.
                </p>
              </div>

              {/* 16. Indemnification */}
              <div className="mb-5">
                <h2 className="h4 fw-bold mb-3">16. Indemnification</h2>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  You agree to indemnify, defend, and hold harmless Investora, its officers, directors, employees, and agents from and against any claims, damages, losses, liabilities, and expenses (including reasonable attorneys' fees) arising out of or related to:
                </p>
                <ul style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  <li>Your use of the Service</li>
                  <li>Your violation of these Terms and Conditions</li>
                  <li>Your violation of any applicable law or regulation</li>
                  <li>Your infringement of any third-party intellectual property rights</li>
                  <li>Your investment decisions and transactions</li>
                </ul>
              </div>

              {/* 17. No Financial Advice */}
              <div className="mb-5">
                <h2 className="h4 fw-bold mb-3">17. No Financial Advice</h2>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  Investora does not provide financial, investment, legal, or tax advice. All information provided on the platform is for educational and informational purposes only. Users are solely responsible for conducting their own research and consulting with qualified financial, legal, and tax professionals before making any investment decisions. Past performance does not guarantee future results.
                </p>
              </div>

              {/* 18. Dispute Resolution */}
              <div className="mb-5">
                <h2 className="h4 fw-bold mb-3">18. Dispute Resolution</h2>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  Any disputes arising out of or related to these Terms and Conditions or the use of the Service shall be resolved through:
                </p>
                <ul style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  <li>Good faith negotiation between the parties</li>
                  <li>Mediation by a neutral third party if negotiation fails</li>
                  <li>Binding arbitration as a final resort</li>
                </ul>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8", marginTop: "15px" }}>
                  Both parties agree to waive the right to pursue litigation in court.
                </p>
              </div>

              {/* 19. Entire Agreement */}
              <div className="mb-5">
                <h2 className="h4 fw-bold mb-3">19. Entire Agreement</h2>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  These Terms and Conditions, along with our Privacy Policy, constitute the entire agreement between you and Investora regarding the use of the Service. If any provision of these terms is found to be unenforceable, the remaining provisions shall continue in effect.
                </p>
              </div>

              {/* 20. Contact Information */}
              <div className="mb-5">
                <h2 className="h4 fw-bold mb-3">20. Contact Information</h2>
                <p style={{ color: "#e0e0e0", lineHeight: "1.8" }}>
                  If you have any questions about these Terms and Conditions, please contact us at:
                </p>
                <div style={{ color: "#e0e0e0", lineHeight: "1.8", marginTop: "15px" }}>
                  <p><strong>Investora</strong></p>
                  <p>Email: legal@investora.com</p>
                  <p>Phone: 1(800) INVEST-1</p>
                  <p>Address: 123 Innovation St, Tech City</p>
                </div>
              </div>

              {/* Sign Off */}
              <div className="alert alert-info mt-5" style={{ backgroundColor: "#1a3a52", borderColor: "#00A8E8" }}>
                <p className="mb-0" style={{ color: "#ffffff" }}>
                  By using Investora, you acknowledge that you have read, understood, and agree to be bound by all of the terms and conditions outlined above.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-5 mt-5">
        <div className="container">
          <div className="row mb-4" style={{color: '#ffffff'}}>
            <div className="col-md-4 mb-3 mb-md-0">
              <h5 className="fw-bold mb-3">Investora</h5>
              <p className="text-white">Connecting visionary investors with innovative startups to build the future.</p>
            </div>
            <div className="col-md-4 mb-3 mb-md-0">
              <h5 className="fw-bold mb-3">Legal</h5>
              <ul className="list-unstyled">
                <li><Link to="/terms" className="text-white text-decoration-none">Terms and Conditions</Link></li>
                <li><Link to="/privacy" className="text-white text-decoration-none">Privacy Policy</Link></li>
                <li><Link to="#" className="text-white text-decoration-none">Cookie Policy</Link></li>
              </ul>
            </div>
            <div className="col-md-4">
              <h5 className="fw-bold mb-3">Contact</h5>
              <ul className="list-unstyled" style={{color: '#ffffff'}}>
                <li>Email: hello@investora.com</li>
                <li>Phone: 1(800) INVEST-1</li>
                <li>Address: 123 Innovation St, Tech City</li>
              </ul>
            </div>
          </div>
          <hr className="bg-secondary" />
          <div className="text-center text-muted">
            <p className="mb-0">&copy; 2026 Investora. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default TermsAndConditions;
