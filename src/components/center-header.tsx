import Link from "next/link";

export default function CenterHeader() {
  return (
    <header className="adust-header">
      <div className="adust-utility-bar">
        <div className="container adust-utility-inner">
          <span>
            Atish Dipankar University of Science & Technology
          </span>

          <div className="adust-utility-links">
            <a href="#contact">Contact</a>
            <a href="#news">News & Events</a>
          </div>
        </div>
      </div>

      <div className="adust-main-header">
        <div className="container adust-main-header-inner">
          <Link href="/" className="adust-brand">
            <div className="adust-brand-symbol">
              ADUST
            </div>

            <div className="adust-brand-copy">
              <strong>
                Atish Dipankar University
              </strong>

              <span>
                of Science & Technology
              </span>
            </div>
          </Link>

          <nav
            className="adust-main-navigation"
            aria-label="University navigation"
          >
            <a href="#">About</a>

            <a href="#" className="active-nav">
              Academics
            </a>

            <a href="#">Admission</a>

            <a href="#">Research</a>

            <a href="#">Campus Life</a>

            <a href="#">News</a>
          </nav>
        </div>
      </div>

      <div className="breadcrumb-bar">
        <div className="container breadcrumb-inner">
          <Link href="/">Home</Link>

          <span>/</span>

          <span>Academics</span>

          <span>/</span>

          <span>Centers & Institutes</span>

          <span>/</span>

          <strong>CGIPSS</strong>
        </div>
      </div>
    </header>
  );
}