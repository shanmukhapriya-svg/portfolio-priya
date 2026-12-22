
import React from "react";

function App() {
  const skills = [
    "C",
    "Python",
    "Java",
    "React JS",
    "Frontend Development",
    "HTML",
    "CSS"
  ];

  const projects = [
    {
      number: "01",
      name: "AI Student Buddy App",
      subtitle: "Personalized Study Planner",
      description:
        "An AI-powered student buddy application designed to help students organize their studies, plan learning schedules and manage academic activities.",
      tech: ["AI", "Python", "Personalized Planning"]
    },
    {
      number: "02",
      name: "Java Hotel Management System",
      subtitle: "Hotel Management Application",
      description:
        "A Java-based hotel management system developed to manage hotel operations and simplify tasks such as room booking and customer management.",
      tech: ["Java", "OOP", "Management System"]
    }
  ];

  const styles = {
    page: {
      minHeight: "100vh",
      background: "#100c1c",
      color: "#f5f0ff",
      fontFamily: "Arial, sans-serif"
    },
    section: {
      padding: "85px 10%",
      scrollMarginTop: "75px"
    },
    heading: {
      color: "#c4a5ff",
      fontSize: "32px",
      marginBottom: "35px"
    },
    card: {
      background: "#1c1630",
      border: "1px solid #392957",
      borderRadius: "16px",
      padding: "28px"
    }
  };

  return (
    <div style={styles.page}>

      {/* NAVBAR */}
      <nav style={{
        position: "sticky",
        top: 0,
        zIndex: 10,
        background: "#100c1cf2",
        borderBottom: "1px solid #302342",
        padding: "20px 10%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "15px"
      }}>
        <h2 style={{
          color: "#c4a5ff",
          margin: 0
        }}>
          SP.
        </h2>

        <div style={{
          display: "flex",
          gap: "22px",
          flexWrap: "wrap"
        }}>
          {["Home", "About", "Skills", "Projects", "Contact"].map(item => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              style={{
                color: "#ddd4ed",
                textDecoration: "none",
                fontSize: "14px"
              }}
            >
              {item}
            </a>
          ))}
        </div>
      </nav>

      {/* HOME */}
      <section id="home" style={{
        ...styles.section,
        minHeight: "65vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        background: "radial-gradient(ellipse at 80% 40%, #352052 0%, #100c1c 55%)"
      }}>
        <p style={{
          color: "#c4a5ff",
          fontSize: "17px",
          letterSpacing: "3px"
        }}>
          HELLO, WELCOME TO MY PORTFOLIO
        </p>

        <h1 style={{
          fontSize: "clamp(38px, 7vw, 68px)",
          lineHeight: 1.15,
          margin: "12px 0"
        }}>
          I'm <span style={{ color: "#c4a5ff" }}>
            C. Shanmukha Priya
          </span>
        </h1>

        <h2 style={{
          color: "#ddd0f7",
          fontSize: "clamp(19px, 3vw, 27px)",
          fontWeight: 400
        }}>
          B.Tech CSE – Artificial Intelligence & Machine Learning
        </h2>

        <p style={{
          maxWidth: "600px",
          color: "#b8adc9",
          lineHeight: 1.9,
          fontSize: "16px"
        }}>
          A passionate computer science student interested in
          programming, frontend development and artificial
          intelligence. I enjoy learning new technologies and
          turning ideas into meaningful projects.
        </p>

        <a href="#projects" style={{
          background: "#9b72dc",
          color: "white",
          padding: "14px 25px",
          borderRadius: "9px",
          textDecoration: "none",
          width: "fit-content",
          marginTop: "20px",
          fontWeight: "bold"
        }}>
          Explore My Projects →
        </a>
      </section>

      {/* ABOUT */}
      <section id="about" style={styles.section}>
        <h2 style={styles.heading}>About Me</h2>

        <div style={styles.card}>
          <p style={{
            color: "#c7bdd6",
            lineHeight: 2,
            fontSize: "16px"
          }}>
            I'm C. Shanmukha Priya, a B.Tech student specializing
            in Computer Science and Engineering with Artificial
            Intelligence and Machine Learning. I'm passionate
            about exploring technology, strengthening my
            programming skills and developing creative solutions.
            I believe in continuous learning and improving
            myself through practical experience.
          </p>

          <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "30px",
            marginTop: "20px"
          }}>
            <div>
              <p style={{ color: "#a98bd8" }}>EDUCATION</p>
              <strong>B.Tech – CSE (AI & ML)</strong>
            </div>

            <div>
              <p style={{ color: "#a98bd8" }}>CURRENT FOCUS</p>
              <strong>Programming & Development</strong>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={styles.section}>
        <h2 style={styles.heading}>My Skills</h2>

        <p style={{
          color: "#b8adc9",
          marginBottom: "25px"
        }}>
          Technologies and programming languages I'm familiar with.
        </p>

        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "16px"
        }}>
          {skills.map(skill => (
            <div key={skill} style={{
              background: "#251b3b",
              border: "1px solid #63478b",
              color: "#dfd0ff",
              padding: "15px 25px",
              borderRadius: "10px",
              fontSize: "15px"
            }}>
              ✦ {skill}
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={styles.section}>
        <h2 style={styles.heading}>My Projects</h2>

        <p style={{
          color: "#b8adc9",
          marginBottom: "30px"
        }}>
          A few projects I've worked on during my learning journey.
        </p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "25px"
        }}>
          {projects.map(project => (
            <div key={project.number} style={styles.card}>
              <p style={{
                color: "#a98bd8",
                fontSize: "14px",
                letterSpacing: "2px"
              }}>
                PROJECT {project.number}
              </p>

              <h3 style={{
                fontSize: "23px",
                color: "#e8dcff",
                marginBottom: "8px"
              }}>
                {project.name}
              </h3>

              <p style={{
                color: "#b99be9",
                fontSize: "14px"
              }}>
                {project.subtitle}
              </p>

              <p style={{
                color: "#b8adc9",
                lineHeight: 1.8,
                fontSize: "15px"
              }}>
                {project.description}
              </p>

              <div style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
                marginTop: "20px"
              }}>
                {project.tech.map(tech => (
                  <span key={tech} style={{
                    background: "#33244b",
                    color: "#d9c5ff",
                    padding: "7px 11px",
                    borderRadius: "6px",
                    fontSize: "12px"
                  }}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={styles.section}>
        <h2 style={styles.heading}>Let's Connect</h2>

        <div style={styles.card}>
          <h3 style={{
            color: "#e8dcff",
            fontSize: "23px"
          }}>
            Have an opportunity or an idea?
          </h3>

          <p style={{
            color: "#b8adc9",
            lineHeight: 1.8
          }}>
            I'm always open to learning, connecting and exploring
            new opportunities. Feel free to reach out!
          </p>

          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            marginTop: "25px"
          }}>
            <a
              href="mailto:shanmukhapriya.choppari@gmail.com"
              style={{ color: "#c4a5ff", textDecoration: "none" }}
            >
              ✉ Email: shanmukhapriya.choppari@gmail.com
            </a>

            <a
              href="tel:+916281565746"
              style={{ color: "#c4a5ff", textDecoration: "none" }}
            >
              ☎ Phone: +91 6281565746
            </a>

            <a
              href="https://www.linkedin.com/in/shanmukha-priya-choppari-a9432b383?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noreferrer"
              style={{ color: "#c4a5ff", textDecoration: "none" }}
            >
              ↗ LinkedIn Profile
            </a>

            <a
              href="https://github.com/shanmukhapriya-svg"
              target="_blank"
              rel="noreferrer"
              style={{ color: "#c4a5ff", textDecoration: "none" }}
            >
              ↗ GitHub Profile
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        textAlign: "center",
        padding: "25px",
        borderTop: "1px solid #302342",
        color: "#9285a8",
        fontSize: "13px"
      }}>
        © 2026 C. Shanmukha Priya | Built with React JS
      </footer>

    </div>
  );
}

export default App;
