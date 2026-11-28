import React, { useState } from "react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;

    const enquiryData = {
      name: form.name.value,
      phone: form.phone.value,
      email: form.email.value,
      service: form.service.value,
      project_details: form.message.value,
      location: form.location.value,
    };

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/enquiries/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(enquiryData),
        }
      );

      if (response.ok) {
        setSubmitted(true);
        setError("");
        form.reset();
      } else {
        setError("Enquiry submit failed. Please try again.");
      }
    } catch (err) {
      setError("Backend server is not running.");
    }
  };

  return (
    <section className="contact-section" id="contact">

      <div className="contact-heading">
        <p>GET IN TOUCH</p>

        <h2>
          Let's Create Your <span> Dream Garden</span>
        </h2>

        <div className="heading-line"></div>

        <p className="contact-subtitle">
          Have a garden project in mind? Contact us for professional
          garden development and landscaping solutions.
        </p>
      </div>

      <div className="contact-container">

        <div className="contact-info">
          <h3>Contact Gangotri Nursery</h3>

          <div className="contact-item">
            <div className="contact-icon">📞</div>
            <div>
              <h4>Call Us</h4>
              <a href="tel:9324463709">9324463709</a>
              <a href="tel:9892536676">9892536676</a>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">💬</div>
            <div>
              <h4>WhatsApp</h4>
              <a
                href="https://wa.me/919324463709"
                target="_blank"
                rel="noreferrer"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">✉️</div>
            <div>
              <h4>Email</h4>
              <a href="mailto:gangotrinursery84@gmail.com">
                gangotrinursery84@gmail.com
              </a>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">📍</div>
            <div>
              <h4>Visit Us</h4>
              <p>
                Shop No. 27, Stand View Building,
                <br />
                Plot No. 394, Behind ST Stand,
                <br />
                Panvel
              </p>
            </div>
          </div>
        </div>

        <div className="quote-box">

          <h3>Request a Quote</h3>

          <p>
            Tell us about your garden project and our team will get back to you.
          </p>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
            />

            <input
              type="text"
              name="location"
              placeholder="Project Location"
            />

            <select name="service" required>
              <option value="">Select Service</option>
              <option value="Landscape Design">
                Landscape Design
              </option>
              <option value="Lawn Development">
                Lawn Development
              </option>
              <option value="Plantation & Greenery">
                Plantation & Greenery
              </option>
              <option value="Irrigation Systems">
                Irrigation Systems
              </option>
              <option value="Play Equiments">
                Play Equiments
                </option>
              <option value="Vertical Garden">
                Vertical Garden
              </option>
              <option value="Rubber Flooring">
                Rubber Flooring
              </option>
              <option value="Artificial Grass Work">
                Artificial Grass Work
              </option>
              <option value="Podium Garden Development">
                Podium Garden Development
              </option>
              <option value="Tree Plantation">
                Tree Plantation
              </option>
            </select>

            <textarea
              name="message"
              rows="4"
              placeholder="Tell us about your project"
              required
            ></textarea>

            <button type="submit">
              Send Enquiry →
            </button>

          </form>

          {submitted && (
            <p className="success-message">
              ✅ Your enquiry has been submitted successfully!
            </p>
          )}

          {error && (
            <p className="error-message">
              ❌ {error}
            </p>
          )}

        </div>
      </div>
    </section>
  );
}

export default Contact;