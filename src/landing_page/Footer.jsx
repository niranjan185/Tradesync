function Footer() {
  return (
    <footer className="bg-light border-top mt-5 py-5">
      <div className="container">

        <div className="row">

          {/* Brand */}
          <div className="col-lg-4 col-md-6 mb-4">
            <h3 className="text-primary fw-bold">TradeSync</h3>
            <p className="text-muted">
              Invest smarter with TradeSync. A modern trading platform
              designed for seamless investing and portfolio management.
            </p>

            <p className="text-muted">
              © 2026 TradeSync. All rights reserved.
            </p>
          </div>

          {/* Company */}
          <div className="col-lg-2 col-md-6 mb-4">
            <h5 className="fw-bold mb-3">Company</h5>

            <ul className="list-unstyled">
              <li><a href="#" className="text-decoration-none text-muted">About</a></li>
              <li><a href="#" className="text-decoration-none text-muted">Products</a></li>
              <li><a href="#" className="text-decoration-none text-muted">Pricing</a></li>
              <li><a href="#" className="text-decoration-none text-muted">Careers</a></li>
            </ul>
          </div>

          {/* Support */}
          <div className="col-lg-2 col-md-6 mb-4">
            <h5 className="fw-bold mb-3">Support</h5>

            <ul className="list-unstyled">
              <li><a href="#" className="text-decoration-none text-muted">Help Center</a></li>
              <li><a href="#" className="text-decoration-none text-muted">Contact Us</a></li>
              <li><a href="#" className="text-decoration-none text-muted">FAQs</a></li>
              <li><a href="#" className="text-decoration-none text-muted">Terms</a></li>
            </ul>
          </div>

          {/* Follow Us */}
          <div className="col-lg-4 col-md-6 mb-4">
            <h5 className="fw-bold mb-3">Follow Us</h5>

            <a href="#" className="me-3 text-dark fs-4">
              <i className="fa-brands fa-facebook"></i>
            </a>

            <a href="#" className="me-3 text-dark fs-4">
              <i className="fa-brands fa-twitter"></i>
            </a>

            <a href="#" className="me-3 text-dark fs-4">
              <i className="fa-brands fa-instagram"></i>
            </a>

            <a href="#" className="me-3 text-dark fs-4">
              <i className="fa-brands fa-linkedin"></i>
            </a>

            <a href="#" className="text-dark fs-4">
              <i className="fa-brands fa-github"></i>
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}

export default Footer;