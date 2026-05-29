import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <h2>AARU</h2>
      </div>

      <ul className="nav-links">
        <li><a href="#">About Us</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">Portfolio</a></li>
        <li><a href="#">AI Technology</a></li>
        <li><a href="#">Investors</a></li>
        <li><a href="#">Collab</a></li>
      </ul>

      <button className="contact-btn">
        Contact Us
      </button>
    </nav>
  );
}

export default Navbar;