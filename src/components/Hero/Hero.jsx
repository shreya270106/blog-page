import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-overlay">
        <div className="hero-content">
          <h1>
            Smarter Property Decisions
            <br />
            Start Here
          </h1>

          <p>
            Stay updated with property trends, tips, and insights that
            simplify smarter real estate decisions.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Explore Projects
            </button>

            <button className="secondary-btn">
              Book Free Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;