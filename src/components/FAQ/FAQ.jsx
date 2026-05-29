import { useState } from "react";
import "./FAQ.css";

function FAQItem({ question }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="faq-item">
      <div
        className="faq-question"
        onClick={() => setOpen(!open)}
      >
        <span>{question}</span>
        <span>{open ? "−" : "⌄"}</span>
      </div>

      {open && (
        <div className="faq-answer">
          Yes, all Aaru Developers projects are RERA registered.
        </div>
      )}
    </div>
  );
}

function FAQ() {
  const questions = [
    "Are all Aaru Developers projects RERA registered?",
    "Are all Aaru Developers projects RERA registered?",
    "Are all Aaru Developers projects RERA registered?",
    "Are all Aaru Developers projects RERA registered?",
    "Are all Aaru Developers projects RERA registered?",
    "Are all Aaru Developers projects RERA registered?",
  ];

  return (
    <section className="faq-section">
      <h2>Frequently Asked Questions</h2>

      <p className="faq-subtitle">
        Everything you need to know before making your real estate decision.
      </p>

      {/* Category Pills */}

      <div className="faq-categories">
        <button className="active">Residential</button>
        <button>Commercial</button>
        <button>Institutional</button>
        <button>Factory</button>
        <button>Villa</button>
        <button>Agriculture</button>
        <button>Farmhouse</button>
      </div>

      {/* Two Column Layout */}

      <div className="faq-grid">

        <div>
          {questions.slice(0, 3).map((question, index) => (
            <FAQItem
              key={index}
              question={question}
            />
          ))}
        </div>

        <div>
          {questions.slice(3, 6).map((question, index) => (
            <FAQItem
              key={index}
              question={question}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default FAQ;