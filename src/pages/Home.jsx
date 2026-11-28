import React from "react";

function Home() {
  return (
    <div className="home">
      <section className="hero">

        <div className="hero-overlay"></div>

        <div className="hero-content">

          <img
            src="/images/logo.png"
            alt="Gangotri Nursery"
            className="hero-logo"
          />

          <div className="hero-text">

            <h1>Gangotri Nursery</h1>

            <h2>
              Total Turnkey Garden Solutions &<br />
              Podium Garden Development Experts
            </h2>

            <div className="services-mini">

              <div>
                <span>🌿</span>
                <p>
                  Landscape<br />
                  Design
                </p>
              </div>

              <div>
                <span>🌱</span>
                <p>
                  Plant Supply<br />
                  & Plantation
                </p>
              </div>

              <div>
                <span>🏢</span>
                <p>
                  Podium Garden<br />
                  Development
                </p>
              </div>

              <div>
                <span>⚙️</span>
                <p>
                  Garden<br />
                  Maintenance
                </p>
              </div>

            </div>

            <a href="#contact" className="hero-quote">
              Get a Quote →
            </a>

          </div>

        </div>

      </section>
    </div>
  );
}

export default Home;