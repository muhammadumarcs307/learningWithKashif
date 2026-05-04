import "./App.css";

function App() {
  return (
    <div className="container">
      {/* Navbar */}
      <nav className="navbar">
        <h2>Kashif Akram</h2>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <h1>Hi, I'm Kashif Akram 👋</h1>
        <p>Software Engineer | React Developer</p>
        <p>
          I build modern web applications using React, JavaScript,
          MongoDB & PostgreSQL.
        </p>
        <button>Hire Me</button>
      </section>

      {/* Skills */}
      <section id="skills" className="skills">
        <h2>My Skills</h2>
        <div className="skill-box">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>Node.js</span>
          <span>MongoDB</span>
          <span>PostgreSQL</span>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="projects">
        <h2>Projects</h2>

        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>Personal portfolio built with React.</p>
        </div>

        <div className="project-card">
          <h3>E-commerce App</h3>
          <p>Full stack MERN project.</p>
        </div>

      </section>

      {/* Contact */}
      <section id="contact" className="contact">
        <h2>Contact Me</h2>
        <p>Email: m.kashif6833@gmail.com</p>
        <p>GitHub: github.com/kashifAkram0345</p>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 Kashif Akram. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;