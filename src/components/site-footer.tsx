export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="adust-footer">
      <div className="container adust-footer-grid">
        <div className="adust-footer-about">
          <div className="footer-university-name">
            ADUST
          </div>

          <h3>
            Atish Dipankar University of Science & Technology
          </h3>

          <p>
            Committed to education, research, innovation and the
            development of competent graduates capable of contributing
            to society and the global knowledge economy.
          </p>
        </div>

        <div>
          <h4>Academics</h4>

          <a href="#">Academic Programs</a>
          <a href="#">Academic Calendar</a>
          <a href="#">Academic Rules</a>
          <a href="#">Centers & Institutes</a>
        </div>

        <div>
          <h4>Quick Links</h4>

          <a href="#">Admission</a>
          <a href="#">Research</a>
          <a href="#">News & Events</a>
          <a href="#">Contact</a>
        </div>

        <div>
          <h4>Contact</h4>

          <p>
            Atish Dipankar University of Science & Technology
          </p>

          <p>
            Uttara, Dhaka, Bangladesh
          </p>
        </div>
      </div>

      <div className="container adust-footer-bottom">
        <span>
          © {year} Atish Dipankar University of Science & Technology.
        </span>

        <span>
          All rights reserved.
        </span>
      </div>
    </footer>
  );
}