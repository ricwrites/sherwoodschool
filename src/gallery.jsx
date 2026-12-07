
import React from "react";
import "./Gallery.css";

// Import gallery images
import Gallery1 from "./assets/FB_IMG_1796642538633.jpg";
import Gallery2 from "./assets/FB_IMG_1796642543715.jpg";
import Gallery3 from "./assets/FB_IMG_1796642555378.jpg";
import Gallery4 from "./assets/FB_IMG_1796642655727.jpg";
import Gallery5 from "./assets/FB_IMG_1796642682237.jpg";
import Gallery6 from "./assets/FB_IMG_1796642695816.jpg";
import Gallery7 from "./assets/FB_IMG_1796642748170.jpg";
import Gallery8 from "./assets/FB_IMG_1796642753815.jpg";
import Gallery9 from "./assets/FB_IMG_1796642791023.jpg";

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

export { Gallery };