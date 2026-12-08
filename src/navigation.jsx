import { useNavigate } from "react-router-dom";

export const NavButtons = () => {
  const navigate = useNavigate();

  return (
    <div className="NavButs">
<button onClick={() => navigate("/")}>Home</button>
      <button onClick={() => navigate("/about")}>About Us</button>
      <button onClick={() => navigate("/academics")}>Academics</button>
      <button onClick={() => navigate("/extracurriculars")}>Extra-curriculars</button>
      <button onClick={() => navigate("/admissions")}>Admissions</button>
      <button onClick={() => navigate("/visitus")}>Visit Us</button>
      <button onClick={() => navigate("/contactus")}>Contact Us</button>
<button onClick={() => navigate("/gallery")}>Gallery</button>
    </div>
  );
};
