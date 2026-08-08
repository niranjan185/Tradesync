import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="container py-5">

      <div className="row justify-content-center">

        <div className="col-lg-8 text-center">

          <h1 className="display-4 fw-bold">
            TradeSync Products
          </h1>

          <p className="fs-5 text-muted mt-3">
            Sleek, modern, and intuitive trading platforms designed to
            help you invest with confidence.
          </p>

          <Link
            to="/signup"
            className="btn btn-primary px-4 py-2 mt-3"
          >
            Open an Account
          </Link>

        </div>

      </div>

      <hr className="mt-5" />

    </div>
  );
}

export default Hero;