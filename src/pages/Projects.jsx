import React, { useState } from "react";

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      title: "Podium Garden Development",
      images: [
        "/images/Podium.jpeg",
        "/images/Podium 2.jpeg",
        "/images/Podium 3.jpeg",
        "/images/Podium 4.jpeg",
        "/images/Podium 5.jpeg",
        "/images/Podium 6.jpeg",
        "/images/Podium 7.jpeg"
      ],
      location: "Dronagiri Uran New Mumbai",
      projectType: "Podium Garden Development",
      description:
        "We provide complete podium garden development solutions that transform open podium spaces into beautiful, functional and sustainable green environments. Our services include landscape planning, lawn development, plantation, garden pathways, vertical greenery and other landscape elements designed according to the project requirements.",
      testimonial:
        "This project involved the development of a beautiful podium garden with planned greenery, attractive plantation and functional outdoor spaces. Our team focused on proper planning, quality materials and professional execution to create a well-maintained and visually appealing green space suitable for residential and commercial environments.",
    },

    {
      title: "Landscape Garden Development",
      images: [
        "/images/RCT 1.jpeg",
        "/images/RCT2.jpeg",
        "/images/RCT 3.jpeg",
        "/images/RCT 4.jpeg",
        "/images/RCT5.jpeg",
        "/images/RCT 6.jpeg",
      ],
      location: "Ghatkopar",
      projectType: "Landscape Garden Development",
      description:
        "We provide complete landscape garden development solutions that transform open spaces into beautiful, functional and sustainable green environments. Our work includes garden planning, lawn development, plantation, pathways and creative landscape elements designed according to the space and project requirements.",
      testimonial:
        "This project focuses on creating a well-planned landscape garden with attractive greenery, healthy plantations and functional outdoor spaces. Our team handled the garden development with proper planning, quality materials and professional execution to achieve a clean, natural and attractive finish.",
    },

    {
      title: "Podium Garden Development",
      images: [
        "/images/PH1.jpeg",
        "/images/PH2.jpeg",
        "/images/PH3.jpeg",
        "/images/PH4.jpeg",
        "/images/PH5.jpeg",
        "/images/PH6.jpeg",
      ],
      location: "Phoenix Mall",
      projectType: "Podium Garden Development",
      description:
        "We provide complete podium garden development solutions that transform open podium spaces into beautiful, functional and sustainable green environments. Our services include landscape planning, lawn development, plantation, garden pathways, vertical greenery and other landscape elements designed according to the project requirements.",
      testimonial:
        "We provide complete podium garden development solutions that transform open podium spaces into beautiful, functional and sustainable green environments. Our services include landscape planning, lawn development, plantation, garden pathways, vertical greenery and other landscape elements designed according to the project requirements.",
    },
  ];

  /* =====================================================
     PROJECT DETAILS PAGE
  ===================================================== */

  if (selectedProject) {
    return (
      <section className="project-detail-section">

        {/* COMPANY NAME */}

        <div className="project-company-header">

          <p>GARDEN DEVELOPMENT</p>

          <h1>Gangotri Nursery</h1>

          <span>
            Total Turnkey Garden Solutions & Podium Garden Development Experts
          </span>

        </div>


        {/* PROJECT NAME */}

        <div className="project-detail-heading">

          <p>OUR PROJECT</p>

          <h2>{selectedProject.title}</h2>

          <div className="heading-line"></div>

        </div>


        {/* MAIN CONTENT */}

        <div className="project-detail-container">


          {/* LEFT - IMAGES */}

          <div className="project-detail-gallery">

            {selectedProject.images.map((image, index) => (

              <div
                className="project-detail-gallery-image"
                key={index}
              >

                <img
                  src={image}
                  alt={`${selectedProject.title} ${index + 1}`}
                />

              </div>

            ))}

          </div>


          {/* RIGHT - DETAILS */}

          <div className="project-detail-information">


            {/* LOCATION */}

            <div className="project-detail-item">
<div className="project-detail-icon location-icon-box">
  <span className="color-location-pin">📍</span>
</div>

              <div>

                <h3>Location</h3>

                <p>{selectedProject.location}</p>

              </div>

            </div>


            {/* PROJECT TYPE */}

            <div className="project-detail-item">

              <div className="project-detail-icon">
                🏗️
              </div>

              <div>

                <h3>Project Type</h3>

                <p>{selectedProject.projectType}</p>

              </div>

            </div>


            {/* DESCRIPTION */}

            <div className="project-detail-item">

              <div className="project-detail-icon">
                📄
              </div>

              <div>

                <h3>Description</h3>

                <p>{selectedProject.description}</p>

              </div>

            </div>


            {/* PROJECT INFORMATION */}

            <div className="project-detail-item">

              <div className="project-detail-icon">
                ⭐
              </div>

              <div>

                <h3>Project Information</h3>

                <p>{selectedProject.testimonial}</p>

              </div>

            </div>


            {/* BUTTONS */}

            <div className="project-detail-buttons">

              <a
                href="#contact"
                className="project-enquiry-btn"
              >
                Enquire About This Project →
              </a>

              <button
                className="project-back-btn"
                onClick={() => setSelectedProject(null)}
              >
                ← Back to Recent Work
              </button>

            </div>

          </div>

        </div>

      </section>
    );
  }


  /* =====================================================
     RECENT WORK
  ===================================================== */

  return (
    <section className="projects-section" id="projects">

      <div className="projects-heading">

        <p>OUR PROJECTS</p>

        <h2>
          Recent <span>Work</span>
        </h2>

        <div className="heading-line"></div>

        <p className="projects-subtitle">
          Explore some of our recent garden development and landscaping work.
        </p>

      </div>


      {/* PROJECT CARDS */}

      <div className="projects-grid">

        {projects.map((project, index) => (

          <div
            className="project-card"
            key={index}
            onClick={() => setSelectedProject(project)}
          >

            <div className="project-image">

              <img
                src={project.images[0]}
                alt={project.title}
              />

            </div>


            <div className="project-content">

              <h3>{project.title}</h3>

              <p>
                {project.description}
              </p>


              <div className="project-location">

                <img
                  src="/images/loctaionsss.png"
                  alt="Location"
                />

                <span>
                  {project.location}
                </span>

              </div>


              <button
                className="project-view-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedProject(project);
                }}
              >
                View Project →
              </button>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;