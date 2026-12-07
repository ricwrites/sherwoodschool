
import React from "react";
import "./Home.css";

import DiscoverSherwood from "./DiscoverSherwood";

// Import homepage and gallery photographs
import SchoolImage from "./assets/Sherwood.jpg";
import gallery1 from "./assets/FB_IMG_1796642538633.jpg";
import gallery2 from "./assets/FB_IMG_1796642543715.jpg";
import gallery3 from "./assets/FB_IMG_1796642555378.jpg";


const Home = () => {
  return (
    <main className="home-page">

      {/* HERO SECTION */}
      <section className="home-hero">

        <img
          src={SchoolImage}
          alt="Sherwood School campus"
          className="home-hero-image"
        />

        <div className="home-hero-overlay">
          <div className="home-hero-content">

            <h1>WELCOME TO SHERWOOD</h1>

            <p>
              A place to learn, grow and discover.
            </p>

            <a href="#discover" className="home-hero-button">
              Discover Sherwood
            </a>

          </div>
        </div>

      </section>


      {/* WELCOME SECTION */}
      <section className="home-welcome">

        <div className="home-welcome-container">

          <h2>Welcome to Sherwood</h2>

          <p>
            At Sherwood, we believe that education is about
            more than academic achievement. It is about
            nurturing curiosity, building confidence and
            helping every student discover their potential.
          </p>

        </div>

      </section>


      {/* DISCOVER SHERWOOD */}
      <div id="discover">
        <DiscoverSherwood />
      </div>


      {/* GALLERY PREVIEW */}
      <section className="home-gallery">

        <div className="home-gallery-container">

          <div className="home-gallery-heading">
            <h2>A Glimpse of Sherwood</h2>

            <p>
              Explore moments, memories and everyday life
              at our school.
            </p>
          </div>

          <div className="home-gallery-grid">

            {[gallery1, gallery2, gallery3].map(
              (image, index) => (
                <div className="home-gallery-item" key={index}>
                  <img
                    src={image}
                    alt={`Sherwood school photograph ${index + 1}`}
                    loading="lazy"
                  />
                </div>
              )
            )}

          </div>

          <div className="home-gallery-link">
            <a href="/gallery">
              View Full Gallery →
            </a>
          </div>

        </div>

      </section>

    </main>
  );
};

export Home;
