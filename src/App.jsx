import './App.css'


function App() {
  return (
    <div className="portfolio">
      <header className="navbar">

        <nav>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>

      </header>

      <main>
        <section id="about" className="hero">

          <p className="hero-subtitle">
            Computer Science | Software Development | Problem Solving
          </p>

          <h1>Hi, I'm Kien.</h1>

          <p>
            I completed my Bachelor of Science (Honours) in Computer Science, 
            specialising in Web and Mobile Development, 
            and was awarded Second Class Honours (Upper Division).
          </p>

          <p>
            I enjoy developing practical applications,
            exploring different technologies, and solving
            technical problems. My experience includes
            software development, working with web and
            mobile frameworks, and troubleshooting
            Windows-related issues.
          </p>

          <p>
            I'm always interested in learning new technologies
            and finding opportunities to apply my skills
            in real-world environments.
          </p>

          <div className="hero-buttons">
            <a className="button" href="#projects">
              View My Projects
            </a>

            <a className="button-secondary" href="#contact">
              Get in Touch
            </a>
          </div>

        </section>

        <section id="projects">
          <h2>Featured Projects</h2>

          <div className="project-grid">

            <article className="project-card">
              <div className="project-web-preview">
                <a href="/projects/preview5.png" target="_blank" rel="noopener noreferrer">
                  <img
                    src="/projects/preview5.png"
                    alt="NextTrack music recommendation interface"
                    loading="lazy"
                  />
                </a>
              </div>

              <div className="project-content">
                <h3>NextTrack – Music Recommendation API</h3>

                <p>
                  A REST API that recommends songs from artist, genre, language
                  and title inputs using MusicBrainz and Last.fm data, without
                  storing any user history. A two-stage ranking pipeline improved
                  metadata match from about 84% to 96% over a baseline, and results
                  were evaluated with 13 users.
                </p>

                <div className="project-tags">
                  <span>Python</span>
                  <span>Django REST Framework</span>
                  <span>JavaScript</span>
                  <span>MusicBrainz</span>
                  <span>Last.fm</span>
                </div>

                <div className="project-links">
                  <a
                    href="https://github.com/OkJamesNotOk/CM3070-Final-Project"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on GitHub ↗
                  </a>
                </div>
              </div>
            </article>

            <article className="project-card">

              <div className="project-screenshots">
                <a href="/projects/preview1.png"
                  target="_blank"
                  rel="noopener noreferrer">
                  <img
                    src="/projects/preview1.png"
                    alt="TransitMateSG application preview 1"
                    loading="lazy"
                  />
                </a>

                <a href="/projects/preview2.png"
                  target="_blank"
                  rel="noopener noreferrer">
                  <img
                    src="/projects/preview2.png"
                    alt="TransitMateSG application preview 2"
                    loading="lazy"
                  />
                </a>
              </div>

              <div className="project-content">
                <h3>TransitMateSG</h3>

                <p>
                  A mobile application designed to help Singapore
                  commuters access real-time bus arrivals, nearby
                  bus stops, and route information.
                </p>

                <div className="project-tags">
                  <span>React Native</span>
                  <span>Expo</span>
                  <span>LTA DataMall</span>
                  <span>Maps</span>
                </div>

                <div className="project-links">
                  <a
                    href="https://github.com/OkJamesNotOk/TransitMateSG"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on GitHub ↗
                  </a>
                </div>
              </div>

            </article>

            <article className="project-card">
              <div className="project-web-preview">
                <a href="/projects/preview6.png" target="_blank" rel="noopener noreferrer">
                  <img
                    src="/projects/preview6.png"
                    alt="eLearning web app course page"
                    loading="lazy"
                  />
                </a>
              </div>

              <div className="project-content">
                <h3>eLearning Web App</h3>

                <p>
                  A Django web app where teachers create courses, upload materials and
                  review submissions, while students enrol, submit work and chat in
                  real time. Includes a REST API with role-based permissions and
                  automatic notifications, covered by 32 passing tests.
                </p>

                <p>
                  <small>
                    The demo may take up to a minute to start. Demo logins (username / password):{" "}
                    <code>student1</code> / <code>pass123.</code> or{" "}
                    <code>teacher1</code> / <code>pass123.</code> (the full stop is part of the
                    password). Data resets when the server restarts.
                  </small>
                </p>

                <div className="project-tags">
                  <span>Python</span>
                  <span>Django</span>
                  <span>Django REST Framework</span>
                  <span>WebSockets</span>
                  <span>Render</span>
                </div>

                <div className="project-links">
                  <a
                    href="https://elearnapp-3bj3.onrender.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo ↗
                  </a>
                  <a
                    href="https://github.com/OkJamesNotOk/eLearnApp"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on GitHub ↗
                  </a>
                </div>
              </div>
            </article>

            <article className="project-card">

              <div className="project-desktop-preview">
                <a
                  href="/projects/preview3.png"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="/projects/preview3.png"
                    alt="Personal Audio Player application interface"
                    loading="lazy"
                  />
                </a>
              </div>

              <div className="project-content">
                <h3>Personal Audio Player</h3>

                <p>
                  A desktop audio player built with C++ and JUCE, redesigned from a
                  DJ-style app for everyday playback and playlist management. FFmpeg
                  integration adds support for more formats, including audio from MP4
                  files, and a settings page offers auto-play, a separate playlist
                  window and a volume limiter.
                </p>

                <div className="project-tags">
                  <span>C++</span>
                  <span>JUCE</span>
                  <span>FFmpeg</span>
                  <span>Desktop Application</span>
                </div>

                <div className="project-links">
                  <a
                    href="https://github.com/OkJamesNotOk/AudioPlayer"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on GitHub ↗
                  </a>
                </div>
              </div>

            </article>

            <article className="project-card">

              <div className="project-web-preview">
                <a
                  href="/projects/preview4.png"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="/projects/preview4.png"
                    alt="Event Manager web application interface"
                    loading="lazy"
                  />
                </a>
              </div>

              <div className="project-content">
                <h3>Event Manager Web App</h3>

                <p>
                  A web-based event management application
                  developed using Node.js, EJS and SQL.
                  Features include event management,
                  user authentication and session handling.
                </p>

                <div className="project-tags">
                  <span>Node.js</span>
                  <span>EJS</span>
                  <span>SQL</span>
                  <span>HTML & CSS</span>
                </div>

                <div className="project-links">
                  <a
                    href="https://github.com/OkJamesNotOk/CM2040-midterm"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on GitHub ↗
                  </a>
                </div>
              </div>

            </article>

            <article className="project-card">
              <div className="project-content">
                <h3>Windows App Switcher</h3>

                <p>
                  A personal-use Windows utility for switching between open
                  applications, built in Rust. Currently in development, with
                  remote switching from a tablet and mouse gestures for running
                  commands planned.
                </p>

                <div className="project-tags">
                  <span>Rust</span>
                  <span>Windows</span>
                  <span>In Progress</span>
                </div>
              </div>
            </article>

          </div>
        </section>

        <section id="experience" className="details-section">
          <h2>Experience</h2>

          <div className="experience-grid">

            <article className="info-card">
              <div className="info-header">
                <h3>Software Developer Intern</h3>
                <span>Sep 2022 – Feb 2023</span>
              </div>

              <h4>LINX Singapore Pte Ltd</h4>

              <p>
                Built SmartTrain 2.0, a C# and HALCON desktop application for
                labelling images and training classification, object detection
                and segmentation models, including a live labelling feature
                and an installer.
              </p>

              <p>
                Gained practical experience in problem-solving,
                debugging, and learning unfamiliar technologies.
              </p>
            </article>

            <article className="info-card">
              <div className="info-header">
                <h3>Personal Technical Experience</h3>
              </div>

              <h4>Windows Troubleshooting</h4>

              <p>
                Hands-on experience maintaining and troubleshooting
                personal Windows laptops, including Windows
                reinstallation, resolving driver errors, and
                diagnosing software-related issues.
              </p>
            </article>

          </div>
        </section>

       <section id="education" className="details-section">
          <h2>Education</h2>

          <div className="education-grid">

            <article className="info-card">
              <div className="info-header">
                <h3>
                  Bachelor of Science (Honours)
                  in Computer Science
                </h3>
                <span>Oct 2023 – Sep 2026</span>
              </div>

              <h4>University of London – SIM Global Education</h4>

              <p>
                Specialisation: Web and Mobile Development
              </p>

              <p>
                Awarded Second Class Honours (Upper Division).
              </p>
            </article>

            <article className="info-card">
              <div className="info-header">
                <h3>
                  Diploma in Electronic and
                  Computer Engineering
                </h3>
                <span>Apr 2020 – Mar 2023</span>
              </div>

              <h4>Nanyang Polytechnic</h4>

              <p>
                Director's List, Semester 2,
                Academic Year 2022/2023.
              </p>
            </article>

          </div>
        </section>

        <section id="skills" className="details-section">
          <h2>Technical Skills</h2>

          <div className="skills-grid">

            <div className="skill-category">
              <h3>Programming Languages</h3>
              <div className="skill-list">
                <span>JavaScript</span>
                <span>Python</span>
                <span>C++</span>
                <span>C#</span>
                <span>SQL</span>
                <span>Rust</span>
              </div>
            </div>

            <div className="skill-category">
              <h3>Frameworks & Libraries</h3>
              <div className="skill-list">
                <span>React</span>
                <span>React Native</span>
                <span>Django REST Framework</span>
                <span>Express</span>
                <span>Firebase</span>
                <span>Bootstrap</span>
                <span>JUCE</span>
                <span>p5.js</span>
              </div>
            </div>

            <div className="skill-category">
              <h3>Development Tools & Technologies</h3>
              <div className="skill-list">
                <span>VS Code</span>
                <span>Visual Studio</span>
                <span>Git & GitHub</span>
                <span>Node.js</span>
                <span>Expo</span>
                <span>HALCON</span>
              </div>
            </div>

            <div className="skill-category">
              <h3>Databases</h3>
              <div className="skill-list">
                <span>MySQL</span>
              </div>
            </div>

            <div className="skill-category">
              <h3>IT & Troubleshooting</h3>
              <div className="skill-list">
                <span>Windows Installation</span>
                <span>Driver Troubleshooting</span>
                <span>Software Troubleshooting</span>
              </div>
            </div>

          </div>
        </section>

        <section id="contact" className="contact">
          <h2>Let's Connect</h2>

          <p>
            Interested in my work or have an opportunity in mind?
            Feel free to reach out.
          </p>

          <div className="contact-links">
            <a
              href="mailto:phankien555.w@gmail.com"
              className="contact-primary"
            >
              Email Me ↗
            </a>

            <a
              href="https://www.linkedin.com/in/nang-kien-phan-555oj"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>

            <a
              href="https://github.com/OkJamesNotOk"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </section>

      </main>

      <footer>
        <p>© 2026 Phan Nang Kien</p>
      </footer>
    </div>
  );
}

export default App;
