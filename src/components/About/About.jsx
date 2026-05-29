import "./About.css";

function About() {
  return (
    <section className="about">
      <div className="about-image">
        <img src="/about.jpg" alt="Real Estate" />
      </div>

      <div className="about-content">
        <h2>About Our Real Estate Blog</h2>

        <p>
          Welcome to our Real Estate Blog, your trusted source for the latest
          insights, market trends, property tips, and investment guidance.
        </p>

        <div className="about-points">
          <p>✔ Latest real estate market trends and opportunities</p>

          <p>✔ Expert tips for buying, selling, and managing properties</p>
        </div>
      </div>
    </section>
  );
}

export default About;