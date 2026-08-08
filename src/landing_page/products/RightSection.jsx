function RightSection({ image, title, description, link1, link2 }) {
  return (
    <div className="container py-5">

      <div className="row align-items-center">

        <div className="col-lg-6">

          <h2 className="fw-bold mb-3">
            {title}
          </h2>

          <p className="text-muted">
            {description}
          </p>

          <a href="#" className="text-decoration-none me-4">
            {link1}
          </a>

          <a href="#" className="text-decoration-none">
            {link2}
          </a>

        </div>

        <div className="col-lg-6">
          <img
            src={image}
            alt={title}
            className="img-fluid"
          />
        </div>

      </div>

    </div>
  );
}

export default RightSection;