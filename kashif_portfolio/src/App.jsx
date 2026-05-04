import "./App.css";

function App() {
  return (
    <div className="app">

      {/* Navbar */}
      <header className="navbar">
        <h2 className="logo">Kashif Akram</h2>
        <nav>
          <a href="#home">Home</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <h1>Hi, I'm Kashif Akram 👋</h1>
        <h3>Software Engineer | Full Stack Developer</h3>
        <p>
          I build modern web applications using React, Node.js, MongoDB, and PostgreSQL.
        </p>

        <div className="buttons">
          <a href="#projects" className="btn">View Projects</a>
          <a href="#contact" className="btn outline">Hire Me</a>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section">
        <h2>Skills</h2>
        <div className="grid">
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
      <section id="projects" className="section">
        <h2>Projects</h2>

        <div className="card">
          <h3>Portfolio Website</h3>
          <p>Modern React portfolio with clean UI.</p>
        </div>

        <div className="card">
          <h3>Full Stack App</h3>
          <p>MERN stack CRUD application with authentication.</p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section">
        <h2>Contact</h2>
        <p>Email: m.kashif6833@gmail.com</p>
        <p>GitHub: github.com/kashifAkram0345</p>
      </section>

      <footer>
        © 2026 Kashif Akram. All rights reserved.
      </footer>

    </div>
  );
}

export default App;