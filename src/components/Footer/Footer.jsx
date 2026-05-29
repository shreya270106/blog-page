import "./Footer.css";
import { IoIosCall } from "react-icons/io";
import { MdEmail } from "react-icons/md";
import { FaMapMarkerAlt } from "react-icons/fa";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-top">

        {/* Column 1 */}

        <div className="footer-column">
          <h2 className="footer-logo">AARU</h2>

          <p>
            We build on a commitment for a vision.
            Deliver here is exactly what happened in the first.
          </p>

          <div className="email-box">
            <input
              type="email"
              placeholder="hello@designergmail.com"
            />

            <button>→</button>
          </div>
        </div>

        {/* Column 2 */}

        <div className="footer-column">
          <h4>Services</h4>

          <p>Residential</p>
          <p>Commercial</p>
          <p>Institutional</p>
          <p>AI & Smart Solution</p>
          <p>Land Development</p>
        </div>

        {/* Column 3 */}

        <div className="footer-column">
          <h4>Quick Links</h4>

          <p>Home</p>
          <p>About Us</p>
          <p>Blogs</p>
          <p>Careers</p>
          <p>Case Study</p>
        </div>

        {/* Column 4 */}

        <div className="footer-column">
            <h4>Contact</h4>

            <p className="contact-item">
            <IoIosCall className="contact-icon" />
              +91 999 999 9999
            </p>

            <p className="contact-item">
            <MdEmail className="contact-icon" />
              yourmail@email.com
            </p>

            <p className="contact-item">
            <FaMapMarkerAlt className="contact-icon" />
              Plot No 56, Fourth Floor,
              Sector 28B, Dwarka, Delhi 110077
            </p>
          <div className="social-icons">
            <FaFacebookF />
            <FaInstagram />
            <FaTwitter />
            <FaLinkedinIn />
            </div>
        </div>

      </div>

      <hr />

      <div className="footer-bottom">
        <p>© 2025 AARU Web Tech. All rights reserved.</p>

        <div className="footer-links">
          <span>Privacy Policy</span>
          <span>Terms & Conditions</span>
        </div>
      </div>

    </footer>
  );
}

export default Footer;