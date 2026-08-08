function Universe() {
  return (
    <div className="container text-center py-5">

      <h2 className="fw-bold">
        The TradeSync Universe
      </h2>

      <p className="text-muted mb-5">
        Extend your trading and investing experience with our partner platforms.
      </p>

      <div className="row">

        <div className="col-md-4 mb-4">
          <i className="fa-solid fa-chart-line fs-1 text-primary"></i>
          <h5 className="mt-3">Analytics</h5>
          <p className="text-muted">
            Powerful charting and market analysis tools.
          </p>
        </div>

        <div className="col-md-4 mb-4">
          <i className="fa-solid fa-wallet fs-1 text-success"></i>
          <h5 className="mt-3">Invest</h5>
          <p className="text-muted">
            Invest in stocks, ETFs and mutual funds.
          </p>
        </div>

        <div className="col-md-4 mb-4">
          <i className="fa-solid fa-graduation-cap fs-1 text-warning"></i>
          <h5 className="mt-3">Learn</h5>
          <p className="text-muted">
            Learn trading and investing for free.
          </p>
        </div>

      </div>

      <button className="btn btn-primary px-4 mt-4">
        Sign Up Now
      </button>

    </div>
  );
}

export default Universe;