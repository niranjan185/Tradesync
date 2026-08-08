function CreateTicket() {
  return (
    <div className="container my-5">

      <div className="row">

        {/* Account Opening */}

        <div className="col-lg-4 mb-5">

          <h4 className="mb-3">
            <i className="fa-solid fa-circle-plus me-2 text-primary"></i>
            Account Opening
          </h4>

          <ul className="list-unstyled">

            <li className="mb-2">
              <a href="#" className="text-decoration-none">
                Online account opening
              </a>
            </li>

            <li className="mb-2">
              <a href="#" className="text-decoration-none">
                Offline account opening
              </a>
            </li>

            <li className="mb-2">
              <a href="#" className="text-decoration-none">
                Track account status
              </a>
            </li>

            <li className="mb-2">
              <a href="#" className="text-decoration-none">
                Activate account
              </a>
            </li>

          </ul>

        </div>

        {/* Your TradeSync Account */}

        <div className="col-lg-4 mb-5">

          <h4 className="mb-3">
            <i className="fa-solid fa-user me-2 text-success"></i>
            Your TradeSync Account
          </h4>

          <ul className="list-unstyled">

            <li className="mb-2">
              <a href="#" className="text-decoration-none">
                Profile settings
              </a>
            </li>

            <li className="mb-2">
              <a href="#" className="text-decoration-none">
                Change password
              </a>
            </li>

            <li className="mb-2">
              <a href="#" className="text-decoration-none">
                Bank account details
              </a>
            </li>

            <li className="mb-2">
              <a href="#" className="text-decoration-none">
                KYC updates
              </a>
            </li>

          </ul>

        </div>

        {/* Trading */}

        <div className="col-lg-4 mb-5">

          <h4 className="mb-3">
            <i className="fa-solid fa-chart-line me-2 text-warning"></i>
            Trading & Orders
          </h4>

          <ul className="list-unstyled">

            <li className="mb-2">
              <a href="#" className="text-decoration-none">
                Order placement
              </a>
            </li>

            <li className="mb-2">
              <a href="#" className="text-decoration-none">
                Order modification
              </a>
            </li>

            <li className="mb-2">
              <a href="#" className="text-decoration-none">
                Margin information
              </a>
            </li>

            <li className="mb-2">
              <a href="#" className="text-decoration-none">
                Brokerage charges
              </a>
            </li>

          </ul>

        </div>

      </div>

      <div className="row">

        {/* Funds */}

        <div className="col-lg-4 mb-5">

          <h4 className="mb-3">
            <i className="fa-solid fa-wallet me-2 text-info"></i>
            Funds
          </h4>

          <ul className="list-unstyled">

            <li className="mb-2">
              <a href="#" className="text-decoration-none">
                Add funds
              </a>
            </li>

            <li className="mb-2">
              <a href="#" className="text-decoration-none">
                Withdraw funds
              </a>
            </li>

            <li className="mb-2">
              <a href="#" className="text-decoration-none">
                Fund transfer issues
              </a>
            </li>

          </ul>

        </div>

        {/* Mutual Funds */}

        <div className="col-lg-4 mb-5">

          <h4 className="mb-3">
            <i className="fa-solid fa-coins me-2 text-danger"></i>
            Mutual Funds
          </h4>

          <ul className="list-unstyled">

            <li className="mb-2">
              <a href="#" className="text-decoration-none">
                SIP investment
              </a>
            </li>

            <li className="mb-2">
              <a href="#" className="text-decoration-none">
                Redeem funds
              </a>
            </li>

            <li className="mb-2">
              <a href="#" className="text-decoration-none">
                NAV information
              </a>
            </li>

          </ul>

        </div>

        {/* Support */}

        <div className="col-lg-4 mb-5">

          <h4 className="mb-3">
            <i className="fa-solid fa-headset me-2 text-secondary"></i>
            Support
          </h4>

          <ul className="list-unstyled">

            <li className="mb-2">
              <a href="#" className="text-decoration-none">
                Raise a ticket
              </a>
            </li>

            <li className="mb-2">
              <a href="#" className="text-decoration-none">
                Live chat
              </a>
            </li>

            <li className="mb-2">
              <a href="#" className="text-decoration-none">
                Contact support
              </a>
            </li>

          </ul>

        </div>

      </div>

    </div>
  );
}

export default CreateTicket;