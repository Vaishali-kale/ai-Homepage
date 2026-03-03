import { FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-left">
        <h3>Cogniq AI</h3>
        <p>Building intelligent AI apps that transform technology.</p>

        <div className="social-icons">
          <a href="https://instagram.com/yourusername" target="_blank">
            <FaInstagram />
          </a>

          <a href="https://twitter.com/yourusername" target="_blank">
            <FaTwitter />
          </a>

          <a href="https://linkedin.com/in/yourusername" target="_blank">
            <FaLinkedinIn />
          </a>
        </div>
      </div>

      <div>
        <h4>Company</h4>
        <p>About</p>
        <p>Blogs</p>
      </div>

      <div>
        <h4>Services</h4>
        <p>AI Solutions</p>
        <p>Automation</p>
      </div>
    </footer>
  );
}