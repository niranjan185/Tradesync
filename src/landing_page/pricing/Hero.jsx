function Hero() {
  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-12 text-center">
          <h1 className="display-4 fw-bold">Pricing</h1>

          <p className="fs-5 text-muted mt-4 mb-4">
            Today, TradeSync is trusted by thousands of investors who believe
            investing should be simple, transparent, and technology-driven.
          </p>
        </div>
      </div>
      <div className="row mt-4">
        <div className="col-4 text-center">
          <img src="media/images/pricingEquity.svg"></img>
          <h3>Free equity delivery</h3>
          <p> Invest in stocks for the long term with zero brokerage on
            all equity delivery trades.</p>
        </div>
        <div className="col-4 text-center">
          <img src="media/images/intradayTrades.svg"></img>
          <h3>Intraday and F&O trades</h3>
          <p> Pay a maximum brokerage of ₹20 per executed order for
            intraday, F&O, commodities, and currency trades.</p>
        </div>
        <div className="col-4 text-center">
          <img src="media/images/pricingEquity.svg"></img>
          <h3> Free direct MF</h3>
          <p>Open your account easily and enjoy complete transparency
            with simple pricing and no surprise fees.</p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
