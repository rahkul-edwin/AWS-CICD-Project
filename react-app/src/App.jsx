
import './App.css';

function App() {
  return (
    <div>
      <header>
        <h2>My Portfolio</h2>
        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section id="home">
        <h1>Hello, I'm Edwin Rahkul</h1>
        <h2>BCA Student | Aspiring Cloud & IT Professional</h2>
        <p>Welcome to my personal portfolio website.</p>

        <a href="#contact">Contact Me</a>

        <a href="/Edwin-Rahkul-Resume.pdf" download>
          Download Resume
        </a>
      </section>

      <section id="about">
        <h2>About Me</h2>

        <p>
          I am Edwin Rahkul T., currently pursuing BCA at
          Sri Ramakrishna College of Arts and Science
          (2024–2027). I have completed training in Cloud
          Computing and Java, and gained practical exposure
          through a Cloud Management Internship at Titan
          Ltd., Hosur. I am interested in cloud computing,
          web development and building technology solutions.
        </p>
      </section>

      <section id="skills">
        <h2>My Skills</h2>

        <div className="skills-grid">
          <div className="skill-card">HTML</div>
          <div className="skill-card">CSS</div>
          <div className="skill-card">JavaScript</div>
          <div className="skill-card">React</div>
          <div className="skill-card">Git & GitHub</div>
          <div className="skill-card">AWS</div>
        </div>
      </section>

      <section id="projects">
        <h2>My Projects</h2>
        <h3>CI/CD Deployment Project</h3>

        <p>
          Deploying a React website using GitHub Actions,
          AWS S3 and CloudFront.
        </p>
      </section>

      <section id="contact">
        <h2>Contact Me</h2>

        <div className="contact-card">
          <p>
            Interested in working together or discussing opportunities?
          </p>

          <a href="mailto:edwinrahkul08@gmail.com">
            Email Me
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </section>

      <footer>
        <p>© 2026 My Portfolio. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
