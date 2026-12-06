import Image from "next/image";
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="wordmark" href="#home">
              <span className="brand-symbol">
                <Image src="/logo.png" alt="" width={35} height={35} />
              </span>
              <span>
                House of <strong>Darmoji</strong>
              </span>
            </a>
            <p>
              Building and validating technology-driven ventures. From Hyderabad
              to the world.
            </p>
          </div>
          <div>
            <h3>Company</h3>
            <a href="#story">Our Story</a>
            <a href="#team">The Team</a>
            <a href="#challenge">25 Challenge</a>
            <a href="#philosophy">Philosophy</a>
          </div>
          <div>
            <h3>Connect</h3>
            <a href="#contact">Contact Us</a>
            <a href="mailto:support@houseofdarmoji.com">Email</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} House of Darmoji. Building and
            validating technology-driven ventures.
          </p>
          <a href="https://houseofdarmoji.com">houseofdarmoji.com</a>
        </div>
      </div>
    </footer>
  );
}
