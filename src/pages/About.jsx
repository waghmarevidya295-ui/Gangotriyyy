import React from "react";

function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-grid">

        {/* ABOUT US */}
        <div className="about-box about-info">

          <p className="section-title">ABOUT US</p>

          <h2>
            Creating Beautiful & Sustainable
            <span> Green Spaces</span>
          </h2>

          <p className="about-description">
  Gangotri Nursery provides complete garden development solutions for
  residential, commercial and podium spaces. We transform ordinary spaces
  into beautiful, green and sustainable environments with creative design,
  quality materials and professional execution.
</p>

<p className="about-description">
  From landscape design and lawn development to plantation, irrigation,
  Play Equipments, hardscape work, Rubber Flooring , artificial grass and podium garden
  development, we provide complete turnkey solutions tailored to every
  project.
</p>

<p className="about-description">
  Our experienced team focuses on quality, timely project delivery and
  long-term garden maintenance. We aim to create attractive, functional
  and eco-friendly outdoor spaces that provide lasting value and
  satisfaction to our clients.
</p>

          <div className="about-points">
            <div>✓ Experienced & Skilled Team</div>
            <div>✓ Quality Plants & Materials</div>
            <div>✓ Customized Garden Solutions</div>
            <div>✓ Timely Project Delivery</div>
          </div>

        </div>


        {/* IMAGE */}
        <div className="about-box about-photo">

          <img
            src="/images/about..jpeg"
            alt="Gangotri Nursery Garden"
          />

        </div>


        {/* VISION */}
        <div className="about-box vision-box">

          <div className="about-card-icon">
            🌿
          </div>

          <div>
            <h3>Our Vision</h3>

            <p>
              To create beautiful, sustainable and eco-friendly green
              spaces that improve the quality of life.
            </p>
          </div>

        </div>


        {/* MISSION */}
        <div className="about-box mission-box">

          <div className="about-card-icon">
            🎯
          </div>

          <div>
            <h3>Our Mission</h3>

            <p>
              To deliver quality garden development and landscaping
              solutions through creative design, skilled execution
              and reliable maintenance.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;