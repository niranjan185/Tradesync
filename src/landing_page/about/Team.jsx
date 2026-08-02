function Team() {
  return (
    <div className="container my-5">

      <div className="row align-items-center">

        {/* Image */}

        <div className="col-lg-5 text-center">

          <img
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600"
            alt="Founder"
            className="img-fluid rounded-circle shadow"
            style={{ width: "300px", height: "300px", objectFit: "cover" }}
          />

          <h3 className="mt-4">Niranjan Reddy</h3>

          <p className="text-muted">
            Founder & CEO, TradeSync
          </p>

        </div>

        {/* Content */}

        <div className="col-lg-7">

          <h2 className="fw-bold mb-4">
            About TradeSync
          </h2>

          <p className="text-muted fs-5">
            TradeSync is a modern stock trading platform inspired by the
            simplicity and innovation of today's leading brokerage
            platforms.
          </p>

          <p className="text-muted">
            Our mission is to empower every investor with reliable,
            transparent, and affordable investment tools.
            We focus on delivering a seamless trading experience
            through intuitive design and cutting-edge technology.
          </p>

          <p className="text-muted">
            From beginners to experienced investors, TradeSync
            provides everything needed to invest confidently,
            monitor portfolios, and build long-term wealth.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Team;