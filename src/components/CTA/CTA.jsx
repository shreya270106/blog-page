import "./CTA.css";

function CTA() {
  return (
    <section className="cta-section">

      <div className="cta-container">

        <div className="cta-image">
          <img src="/cta-building.png" alt="Building" />
        </div>

        <div className="cta-content">

          <h2>
            Ready to Invest?
            <br />
            Let's Talk.
          </h2>

          <p>
            Book a free consultation with our experts today.
            <br />
            No obligation, just clarity.
          </p>

          <button>Contact Us</button>

        </div>

      </div>

    </section>
  );
}

export default CTA;