
import React from "react";
import "./Gallery.css";

// Import gallery images
import Gallery1 from "../assets/gallery1.jpg";
import Gallery2 from "../assets/gallery2.jpg";
import Gallery3 from "../assets/gallery3.jpg";
import Gallery4 from "../assets/gallery4.jpg";
import Gallery5 from "../assets/gallery5.jpg";
import Gallery6 from "../assets/gallery6.jpg";
import Gallery7 from "../assets/gallery7.jpg";
import Gallery8 from "../assets/gallery8.jpg";
import Gallery9 from "../assets/gallery9.jpg";

const Gallery = () => {

  const images = [
    Gallery1,
    Gallery2,
    Gallery3,
    Gallery4,
    Gallery5,
    Gallery6,
    Gallery7,
    Gallery8,
    Gallery9
  ];

  return (
    <section className="gallery-section">

      <div className="gallery-container">

        <h1 className="gallery-heading">Our Gallery</h1>

        <p className="gallery-description">
          A glimpse into life, learning and experiences at Sherwood.
        </p>

        <div className="gallery-grid">
          {images.map((image, index) => (
            <div className="gallery-item" key={index}>
              <img
                src={image}
                alt={`Sherwood Gallery ${index + 1}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>

      </div>

    </section>
  );
};

export default Gallery;
