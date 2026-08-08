function Brokerage() {
  return (
    <div className="container my-5">

      <div className="row mb-4">
        <div className="col">
          <h2 className="fw-bold">Brokerage Charges</h2>
          <p className="text-muted">
            Simple and transparent pricing with no hidden charges.
          </p>
        </div>
      </div>

      <div className="table-responsive">

        <table className="table table-bordered table-hover align-middle">

          <thead className="table-light">
            <tr>
              <th>Segment</th>
              <th>Brokerage</th>
            </tr>
          </thead>

          <tbody>

            <tr>
              <td>Equity Delivery</td>
              <td>₹0 (Free)</td>
            </tr>

            <tr>
              <td>Equity Intraday</td>
              <td>₹20 or 0.03% per executed order (whichever is lower)</td>
            </tr>

            <tr>
              <td>Equity Futures</td>
              <td>₹20 or 0.03% per executed order (whichever is lower)</td>
            </tr>

            <tr>
              <td>Equity Options</td>
              <td>Flat ₹20 per executed order</td>
            </tr>

            <tr>
              <td>Currency Futures</td>
              <td>₹20 or 0.03% per executed order (whichever is lower)</td>
            </tr>

            <tr>
              <td>Currency Options</td>
              <td>₹20 per executed order</td>
            </tr>

            <tr>
              <td>Commodity Futures</td>
              <td>₹20 or 0.03% per executed order (whichever is lower)</td>
            </tr>

            <tr>
              <td>Commodity Options</td>
              <td>₹20 per executed order</td>
            </tr>

          </tbody>

        </table>

      </div>

      <p className="text-muted mt-3">
        * Statutory taxes and exchange transaction charges are applicable as per regulations.
      </p>

    </div>
  );
}

export default Brokerage;