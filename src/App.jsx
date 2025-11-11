import { useState } from "react";
import "./index.css";

function App() {
  const [active, setActive] = useState("home");

  const handleNavClick = (section) => {
    setActive(section);
    document.getElementById(section).scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <h1 className="logo">Aradhana Nanda</h1>
        <ul>
          <li
            className={active === "home" ? "active" : ""}
            onClick={() => handleNavClick("home")}
          >
            Home
          </li>
          <li
            className={active === "about" ? "active" : ""}
            onClick={() => handleNavClick("about")}
          >
            About
          </li>
          <li
            className={active === "projects" ? "active" : ""}
            onClick={() => handleNavClick("projects")}
          >
            Projects
          </li>
          <li
            className={active === "contact" ? "active" : ""}
            onClick={() => handleNavClick("contact")}
          >
            Contact
          </li>
        </ul>
      </nav>

      {/* Sections */}
      <section id="home" className="section home">
        <h2>Welcome to My Portfolio</h2>
        <p>I build clean, modern, and responsive web applications.</p>
      </section>

      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          Hi, I’m a passionate developer who loves creating stylish, simple, and
          functional web apps. Always learning, always building.
        </p>
      </section>

      <section id="projects" className="section projects">
        <h2>Projects</h2>
        <div className="card-container">
          <div className="card">
  <h3>Portfolio Website</h3>
  <p>A simple and stylish portfolio built with vite+React.</p>
  <div className="buttons">
    <a
      href="https://github.com/Arnaa7/portfolio"
      target="_blank"
      rel="noopener noreferrer"
      className="btn"
    >
      View Code
    </a>
    <a
      href="https://your-portfolio-live-url.netlify.app"  // optional live demo link
      target="_blank"
      rel="noopener noreferrer"
      className="btn secondary"
    >
      
    </a>
  </div>
</div>

         <div className="card">
  <h3>Digital Clock</h3>
  <p>A simple smart clock bulit with javascript.</p>
  <div className="buttons">
    <a
      href="https://github.com/Arnaa7/digital clock"
      target="_blank"
      rel="noopener noreferrer"
      className="btn"
    >
      
    </a>
    <a
      href="https://github.com/Arnaa7/digital-clock"  // optional live demo link
      target="_blank"
      rel="noopener noreferrer"
      className="btn secondary"
    >
      View Code
    </a>
  </div>
</div>

          <div className="card">
            <h3>Preview Player</h3>
            <p>A simple React music app powered by the Deezer API.
      Search your favorite tracks and listen to short previews instantly.</p>
      <div className="buttons">
    <a
      href="https://github.com/Arnaa7/preview-player"
      target="_blank"
      rel="noopener noreferrer"
      className="btn"
    >
      
    </a>
    <a
      href="https://github.com/Arnaa7/preview-player"  // optional live demo link
      target="_blank"
      rel="noopener noreferrer"
      className="btn secondary"
    >
      View code
    </a>
  </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <h2>Contact</h2>
        <p>Email: aradhanaraninanda7@gmail.com</p>
        <p>LinkedIn: linkedin.com/in/Aradhana Nanda</p>
      </section>
    </div>
  );
}

export default App;
