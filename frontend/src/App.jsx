import "./App.css";

function App() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Git",
  ];

  const projects = [
    {
      title: "Student Management System",
      description:
        "A full-stack MERN application to manage student records with CRUD operations.",
    },
    {
      title: "Portfolio Website",
      description:
        "Responsive personal portfolio showcasing projects, skills, and achievements.",
    },
    {
      title: "EV Wireless Charging Project",
      description:
        "Solar-powered wireless electric vehicle charging system using inductive power transfer.",
    },
  ];

  return (
    <div className="app">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Hi, I'm <span>Mithilesh</span>
          </h1>
          <h2>MERN Stack Developer</h2>
          <p>
            I build responsive web applications using React, Node.js,
            Express.js, and MongoDB.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn">
              View Projects
            </a>

            <a href="#contact" className="btn-outline">
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section">
        <h2 className="section-title">About Me</h2>

        <p className="about-text">
          I'm a passionate MERN Stack Developer who enjoys creating modern,
          scalable, and user-friendly web applications. I love learning new
          technologies and turning ideas into real-world projects.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="section">
        <h2 className="section-title">Skills</h2>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <h2 className="section-title">Projects</h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project-buttons">
                <button>Live Demo</button>
                <button>GitHub</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section">
        <h2 className="section-title">Contact</h2>

        <div className="contact-content">
          <p>Email: mithileshwaranm.24eee@kongu.edu</p>
          <p>Phone: +91 7904854348</p>

          <div className="social-links">
            <a href="#">GitHub</a>
            <a href="#">LinkedIn</a>
            <a href="#">Instagram</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 Mithilesh. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;