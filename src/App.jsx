import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { NavButtons } from "./navigation.jsx";
import { AboutUs } from "./aboutus.jsx";
import { Academics } from "./academics.jsx";
import { ExtraCurriculars } from "./extracurriculars.jsx";
import { Admissions } from "./admissions.jsx";
import { VisitUs } from "./visitus.jsx";
import { ContactUs } from "./contactus.jsx";
import { Gallery } from "./gallery.jsx";
import { Home } from "./home.jsx";
import "./App.css";

function App() {
  return (
    <BrowserRouter>

      {/* Left fixed navigation */}
      <NavButtons />

      {/* Main content wrapper */}
      <div className="page-content">

        {/* Watermark */}
        <img src="/Logo.jpg" alt="Watermark" className="watermark" />

       
        
{/* Header section */}
<div className="header">
  <img
    id="logoimg"
    src="/Logo.jpg"
    alt="Sherwood School Logo"
    className="logo"
  />

  <h1>Sherwood School</h1>
</div>


        {/* Routes / page content */}
        <Routes>
          <Route path="/" element={<Home />} />
<Route path="/about" element={<AboutUs />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/extracurriculars" element={<ExtraCurriculars />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/visitus" element={<VisitUs />} />
          <Route path="/ContactUs" element={<ContactUs />} />
<Route path="/gallery" element={<Gallery />} />
          {/* Add more routes here */}
        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;
