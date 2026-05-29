import "./RecentArticles.css";

function RecentArticles() {
  return (
    <section className="recent-articles">
      <h2>Recent Articles</h2>

      <p className="subtitle">
        Every competitor builds. We build, manage, advise, and deliver returns
        backed by AI and enforced by contract.
      </p>

      <div className="articles-layout">

        {/* Left Image */}
        <div className="left-image">
          <img src="/featured.jpg" alt="" />
        </div>

        {/* Right Content */}
        <div className="right-content">

          <div className="featured-content">
            <h3>
              Why Delhi NCR Real Estate Is Becoming The Hottest
              Investment Destination of 2026
            </h3>

            <p>
              From Gurgaon to Noida's skyline transformation, we break down
              why savvy investors are looking here.
            </p>

            <button>Read Blog</button>
          </div>

          <div className="small-cards">

            <div className="small-card">
              <img src="/residential.jpg" alt="" />

              <h4>Residential Development</h4>

              <p>
                Affordable apartments to future-ready smart villas.
              </p>

              <a href="#">Read Blog →</a>
            </div>

            <div className="small-card">
              <img src="/commercial.jpg" alt="" />

              <h4>Commercial & Retail</h4>

              <p>
                Grade A offices and growing retail hubs.
              </p>

              <a href="#">Read Blog →</a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default RecentArticles;