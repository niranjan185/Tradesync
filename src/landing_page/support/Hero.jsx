function Hero() {
  return (
    <div
      className="container-fluid text-white py-5"
      style={{ backgroundColor: "#387ed1" }}
    >
      <div className="container">

        <div className="row align-items-center">

          {/* Left Section */}
          <div className="col-lg-8">

            <h1 className="fw-bold mb-4">
              Support Portal
            </h1>

            <p className="fs-5">
              Search for answers to your questions or browse the topics
              below to get quick help with your TradeSync account.
            </p>

            <div className="mt-4">
              <input
                type="text"
                className="form-control form-control-lg"
                placeholder="Eg: How do I open an account?"
              />
            </div>

          </div>

          {/* Right Section */}
          <div className="col-lg-4 text-lg-end mt-4 mt-lg-0">

            <h5 className="mb-3">Quick Links</h5>

            <ul className="list-unstyled">

              <li className="mb-2">
                <a href="#" className="text-white text-decoration-none">
                  Track Account Opening
                </a>
              </li>

              <li className="mb-2">
                <a href="#" className="text-white text-decoration-none">
                  Fund Transfer
                </a>
              </li>

              <li className="mb-2">
                <a href="#" className="text-white text-decoration-none">
                  Download Reports
                </a>
              </li>

              <li>
                <a href="#" className="text-white text-decoration-none">
                  Contact Support
                </a>
              </li>

            </ul>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Hero;