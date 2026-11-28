import React, { useState } from "react";

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  const gallery = [
    {
      title: "Landscape Garden",
      category: "Landscape",
      image: "/images/Podium.jpeg",
    },
    {
      title: "Tree Plantation",
      category: "Plantation",
      image: "/images/tree4.jpeg",
    },
    {
      title: "Podium Garden Development",
      category: "Podium Garden",
      image: "/images/Podium 7.jpeg",
    },
    {
      title: "Artificial Grass Work",
      category: "Artificial Grass",
      image: "/images/Artificial22.jpeg",
    },
    {
      title: "Rubber Flooring",
      category: "Rubber Flooring",
      image: "/images/EPDM.jpeg",
    },
    {
      title: "Lawn Development",
      category: "Lawn",
      image: "/images/lawn de.jpeg",
  },
      {
      title: "Play Equipments",
      category: "Lawn",
      image: "/images/paly area.jpeg",
  },
      {
      title: "Plant ",
      category: "Plant",
      image: "/images/palnt.jpeg",
  },
       {
      title: "Tree Plantation",
      category: "Plantation",
      image: "/images/tree2.jpeg",
  },
       {
      title: "Original Lawn development",
      category: "Original Lawn development",
      image: "/images/Podium 2.jpeg",
  },
      {
      title: "Irrigation Systems",
      category: "Irrigation Systems",
      image: "/images/irrigation.webp",
  },
      {
      title: "Original Lawn development",
      category: "Original Lawn Works",
      image: "/images/lawn.jpeg",
  },
      {
      title: "Rubber Flooring",
      category: "Rubber Flooring",
      image: "/images/rubber.jpeg",
    },
      ];


  return (
    <section className="gallery-section" id="gallery">

      <div className="gallery-heading">
        <p>OUR GALLERY</p>

        <h2>
          Our <span>Work</span>
        </h2>

        <div className="heading-line"></div>

        <p className="gallery-subtitle">
          Explore our garden development, landscaping and greenery work.
        </p>
      </div>

      <div className="gallery-grid">

        {gallery.map((item, index) => (
          <div
            className="gallery-card"
            key={index}
            onClick={() => setSelectedImage(item)}
          >

            <div className="gallery-image">
              <img
                src={item.image}
                alt={item.title}
              />
            </div>

            <div className="gallery-content">
              <h3>{item.title}</h3>
              <p>{item.category}</p>
            </div>

          </div>
        ))}

      </div>

      {selectedImage && (
        <div
          className="gallery-lightbox"
          onClick={() => setSelectedImage(null)}
        >

          <div
            className="gallery-lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="gallery-close"
              onClick={() => setSelectedImage(null)}
            >
              ×
            </button>

            <img
              src={selectedImage.image}
              alt={selectedImage.title}
            />

            <h3>{selectedImage.title}</h3>

          </div>

        </div>
      )}

    </section>
  );
}

export default Gallery;