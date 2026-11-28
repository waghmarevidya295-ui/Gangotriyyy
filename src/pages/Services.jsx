import React from "react";

function Services() {
  const services = [
    {
      icon: "🌿",
      title: "Landscape Design",
      text: "Creative and professional landscape designs for beautiful green spaces."
    },
    {
      icon: "🌱",
      title: "Lawn Development",
      text: "Healthy and attractive lawn development for residential and commercial spaces."
    },
    {
      icon: "🌳",
      title: "Plantation & Greenery",
      text: "Quality plants and plantation solutions to create fresh and sustainable environments."
    },
    {
      icon: "💧",
      title: "Irrigation Systems",
      text: "Efficient irrigation systems for proper watering and healthy plant growth."
    },
    {
  icon: "🛝",
  title: "Play Equipments",
  text: "Safe and engaging kids play areas designed for fun, active and enjoyable outdoor spaces."
},
    {
  icon: "🪴",
  title: "Vertical Garden",
  text: "Creative green wall solutions that bring natural beauty to residential and commercial spaces."
},
    {
      icon: "🟩",
      title: "Rubber Flooring",
      text: "Safe and durable EPDM flooring solutions for gardens and recreational spaces."
    },
    {
      icon: "🌾",
      title: "Artificial Grass Work",
      text: "Low-maintenance artificial grass solutions with a natural and attractive look."
    },
    {
      icon: "🏢",
      title: "Podium Garden Development",
      text: "Complete podium garden development with professional design and execution."
    },

     {
      icon: "🌴",
      title: "Tree Plantation",
      text: "Quality tree plantation solutions with professional planning and execution."
    }
  ];

  return (
    <section className="services-section" id="services">

      <div className="services-heading">
        <p>SERVICES</p>

        <h2>
          Complete Garden Development
          <span> Solutions</span>
        </h2>

        <div className="heading-line"></div>

        <p className="services-subtitle">
          From design to development, we provide complete turnkey garden
          solutions with quality and professional execution.
        </p>
      </div>

      <div className="services-grid">

        {services.map((service, index) => (
          <div className="service-card" key={index}>

            <div className="service-icon">
              {service.icon}
            </div>

            <h3>{service.title}</h3>

            <p>{service.text}</p>

            <a href="#contact">
              Get a Quote →
            </a>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Services;