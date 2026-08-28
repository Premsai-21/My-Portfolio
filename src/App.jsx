import { useState } from "react";
import Header from "./Header.jsx";
import Reveal from "./Reveal.jsx";

const SKILL_CATEGORIES = [
  {
    title: "Programming Languages",
    items: ["Java", "Python (Basic)"],
  },
  {
    title: "Web Technologies",
    items: ["HTML", "CSS", "JavaScript", "React.js"],
  },
  {
    title: "Frameworks",
    items: ["Spring Boot", "Spring MVC", "Spring Data JPA", "Spring Security"],
  },
  {
    title: "Backend",
    items: ["JDBC", "RESTful APIs", "Servlets", "JSP"],
  },
  {
    title: "Database",
    items: ["MySQL", "MongoDB (Basic)"],
  },
  {
    title: "Tools & IDEs",
    items: [
      "VS Code",
      "Git",
      "GitHub",
      "MySQL Workbench",
      "Spring Tool Suite (STS)",
      "Eclipse",
      "Postman",
    ],
  },
];

export default function App() {
  const year = new Date().getFullYear();
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("premsaidonepudi58@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Message from ${formState.name || "Visitor"}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
    );
    window.location.href = `mailto:premsaidonepudi58@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-inner">
            <Reveal as="div" className="eyebrow">
              <span className="eyebrow-ping" aria-hidden="true" />
              <span>Hyderabad, India</span>
            </Reveal>
            <Reveal as="h1" className="hero-title">
              Hi, I’m <span className="name">Prem Sai Donepudi</span>
            </Reveal>
            <Reveal as="p" className="hero-sub" delayClass="reveal-d1">
              Computer Science graduate focused on <strong>Java</strong>,{" "}
              <strong>Spring Boot</strong>, and modern web with{" "}
              <strong>React</strong>. I like shipping clear UIs and reliable
              backends.
            </Reveal>
            <Reveal as="div" className="hero-actions" delayClass="reveal-d2">
              <a className="btn btn-primary" href="#projects">
                View projects
              </a>
              <a className="btn btn-outline" href="#contact">
                Get in touch
              </a>
              <a
                className="btn btn-ghost"
                href="https://www.linkedin.com/in/prem-sai-donepudi-23388a254/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a
                className="btn btn-ghost"
                href="https://github.com/Premsai-21"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </Reveal>
          </div>
          <div className="hero-accent" aria-hidden="true" />
        </section>

        <section className="section about" id="about">
          <Reveal as="div" className="section-head">
            <h2>About</h2>
            <p className="lede">
              I’m eager to grow as an engineer—learn new stacks, ship real
              products, and contribute to a team that values quality and
              curiosity.
            </p>
          </Reveal>
          <Reveal as="div" className="about-grid" delayClass="reveal-d1">
            <div className="card">
              <h3>Focus</h3>
              <p>
                Full-stack leaning: REST APIs with Spring Boot, relational data
                with MySQL, and interactive front ends with React, HTML, CSS,
                and JavaScript.
              </p>
            </div>
            <div className="card">
              <h3>Education</h3>
              <ul className="timeline compact">
                <li>
                  <strong>B.Tech, Computer Science Engineering</strong>
                  <span>
                    Seshadri Rao Gudlavalleru Engineering College · Sep 2022 –
                    Apr 2025
                  </span>
                  <span className="meta">CGPA 7.9 / 10</span>
                </li>
                <li>
                  <strong>Diploma, Computer Engineering</strong>
                  <span>
                    AANM &amp; VVRSR Polytechnic College · Jul 2019 – May 2022
                  </span>
                  <span className="meta">Score: 90%</span>
                </li>
              </ul>
            </div>
          </Reveal>
        </section>

        <section className="section skills" id="skills">
          <Reveal as="div" className="section-head">
            <h2>Technical skills</h2>
            <p className="lede">Core technologies, frameworks, and developer tooling.</p>
          </Reveal>
          <Reveal as="div" className="skills-grid" delayClass="reveal-d1">
            {SKILL_CATEGORIES.map((category) => (
              <div className="skill-card" key={category.title}>
                <h3>{category.title}</h3>
                <ul className="skill-list" aria-label={category.title}>
                  {category.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
        </section>

        <section className="section projects" id="projects">
          <Reveal as="div" className="section-head">
            <h2>Projects</h2>
            <p className="lede">Featured full-stack and web applications.</p>
          </Reveal>
          <ul className="project-list">
            <Reveal as="li" className="project">
              <div className="project-top">
                <span className="pill">Java · Spring Boot</span>
                <time dateTime="2026-01">Jan 2026</time>
              </div>
              <h3>Foodie Hub Delivery System</h3>
              <p>
                Full-stack system for browsing restaurants, placing orders,
                tracking deliveries, and handling payments via{" "}
                <strong>REST APIs</strong> with{" "}
                <strong>MySQL</strong> persistence and secure access patterns.
              </p>
              <div className="project-links">
                <a
                  className="project-link-btn primary"
                  href="https://github.com/Premsai-21"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                  Code on GitHub
                </a>
              </div>
            </Reveal>
            <Reveal as="li" className="project">
              <div className="project-top">
                <span className="pill">React.js</span>
                <time dateTime="2025-09">Sep 2025</time>
              </div>
              <h3>Online Movie Ticket Booking</h3>
              <p>
                Responsive web app for browsing films, picking seats, and
                managing showtimes. Seat state and bookings persist in{" "}
                <strong>local storage</strong>; automatic pricing and input
                validation; deployed with a live demo.
              </p>
              <div className="project-links">
                <a
                  className="project-link-btn"
                  href="https://github.com/Premsai-21/Movie-Seat-Booking"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                  Code on GitHub
                </a>
                <a
                  className="project-link-btn primary"
                  href="https://movie-seat-booking-red.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                  </svg>
                  Live Demo
                </a>
              </div>
            </Reveal>
            <Reveal as="li" className="project">
              <div className="project-top">
                <span className="pill">ML · HTML · CSS · JS</span>
                <time dateTime="2025-04">Apr 2025</time>
              </div>
              <h3>FARM PREDICT — Crop suitability &amp; yield</h3>
              <p>
                Site connecting farmers with consumers, plus ML-driven crop
                recommendations using rainfall, temperature, pesticide use, and
                geography. Yield estimates per hectare support planning and
                leaner pesticide use.
              </p>
              <div className="project-links">
                <a
                  className="project-link-btn primary"
                  href="https://github.com/Premsai-21"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                  GitHub Profile
                </a>
              </div>
            </Reveal>
          </ul>
        </section>

        <section className="section creds" id="certificates">
          <Reveal as="div" className="section-head">
            <h2>Certificates</h2>
            <p className="lede">
              Formal certifications in cloud, networking, full-stack development, and cybersecurity.
            </p>
          </Reveal>
          <Reveal as="div" className="creds-body">
            <div className="card">
              <ul className="bullet">
                <li>
                  <a
                    href="https://www.credly.com/badges/76686470-b30b-4828-be39-63a1dd5b6242/public_url"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Microsoft Certified: Azure Fundamentals (AZ-900)
                  </a>
                </li>
                <li>
                  <a
                    href="https://drive.google.com/file/d/1BLsiKRO96_dXjcvY0qiTumG9zCLMveYv/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Introduction to Networks — Cisco Networking Academy
                  </a>
                </li>
                <li>
                  <a
                    href="https://drive.google.com/file/d/1GuBx8ra6K_IxNADAlSFsMenLIhwCBOkr/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    DotNet Full Stack — Wipro Talent Next
                  </a>
                </li>
                <li>
                  <a
                    href="https://drive.google.com/file/d/16Hi_fI6ZpuNHWjc3Sq_GI-IfqyGLzN8x/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Privacy and Security in Online Social Media — NPTEL
                  </a>
                </li>
              </ul>
            </div>
          </Reveal>
        </section>

        <section className="section creds" id="internships">
          <Reveal as="div" className="section-head">
            <h2>Internships</h2>
            <p className="lede">
              Practical industry programs in cloud, Android development, ML, and analytics.
            </p>
          </Reveal>
          <Reveal as="div" className="creds-body" delayClass="reveal-d1">
            <div className="card">
              <ul className="bullet">
                <li>
                  <a
                    href="https://drive.google.com/file/d/1-tfjv7YdsUDRU0XSNzlsO5YWMsJA3bfS/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    AWS Academy Cloud Virtual Internship
                  </a>
                </li>
                <li>
                  <a
                    href="https://drive.google.com/file/d/1BsylbrgSREcHOvPZQaRQckzAXBkvCDOo/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Android Developer Virtual Internship — EduSkills (APSCHE)
                  </a>
                </li>
                <li>
                  <a
                    href="https://drive.google.com/file/d/1f6TUqj7s5NkcovpAI0_tCjDJhBNhkSs-/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Machine Learning — Smart Bridge (APSCHE)
                  </a>
                </li>
                <li>
                  Data Analytics with Power BI — Smart Bridge (APSCHE)
                </li>
              </ul>
            </div>
          </Reveal>
        </section>

        <section className="section creds" id="training">
          <Reveal as="div" className="section-head">
            <h2>Training</h2>
            <p className="lede">
              Structured full-stack program to deepen Java and web skills.
            </p>
          </Reveal>
          <Reveal as="div" className="creds-body" delayClass="reveal-d1">
            <div className="card">
              <ul className="bullet">
                <li>
                  <a
                    href="https://drive.google.com/file/d/1REme0ZcOlzM37BlhlX9-jSkmeesykZIC/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Java Full Stack Development — 10000 Coders Institute
                  </a>
                </li>
              </ul>
            </div>
          </Reveal>
        </section>

        <section className="section creds" id="soft-skills">
          <Reveal as="div" className="section-head">
            <h2>Soft skills</h2>
            <p className="lede">
              Strengths I rely on when learning, collaborating, and shipping work.
            </p>
          </Reveal>
          <Reveal as="div" className="creds-body" delayClass="reveal-d1">
            <div className="card">
              <ul className="bullet">
                <li>Time management</li>
                <li>Patience &amp; Perseverance</li>
                <li>Problem Solving &amp; Debugging</li>
                <li>Adaptability</li>
                <li>Effective Communication</li>
              </ul>
            </div>
          </Reveal>
        </section>

        <section className="section contact" id="contact">
          <Reveal as="div" className="section-head">
            <h2>Get in Touch</h2>
            <p className="lede">
              I’m actively looking for junior full-stack roles, software engineer opportunities, and project collaborations.
            </p>
          </Reveal>

          <Reveal as="div" className="contact-layout">
            <div className="contact-info-card">
              <div>
                <h3>Contact Details</h3>
                <p className="lede">Feel free to reach out via email, phone, or LinkedIn.</p>

                <ul className="contact-list">
                  <li className="contact-item">
                    <div className="contact-item-left">
                      <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                        <polyline points="22,6 12,13 2,6"/>
                      </svg>
                      <span>premsaidonepudi58@gmail.com</span>
                    </div>
                    <button
                      type="button"
                      className="copy-btn"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                        <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
                      </svg>
                      {copied ? "Copied!" : "Copy"}
                    </button>
                  </li>

                  <li className="contact-item">
                    <div className="contact-item-left">
                      <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
                      </svg>
                      <span>+91 99492 10688</span>
                    </div>
                    <a className="copy-btn" href="tel:+919949210688">
                      Call
                    </a>
                  </li>

                  <li className="contact-item">
                    <div className="contact-item-left">
                      <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                        <circle cx="12" cy="10" r="3"/>
                      </svg>
                      <span>Hyderabad, Telangana, India</span>
                    </div>
                  </li>
                </ul>
              </div>

              <div>
                <p style={{ fontSize: "0.875rem", color: "var(--muted)", margin: "0 0 0.5rem" }}>
                  Connect on professional networks:
                </p>
                <div className="social-grid">
                  <a
                    className="social-chip"
                    href="https://www.linkedin.com/in/prem-sai-donepudi-23388a254/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                    LinkedIn
                  </a>
                  <a
                    className="social-chip"
                    href="https://github.com/Premsai-21"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                    GitHub
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-form-card">
              <h3>Send a Message</h3>
              <p className="lede">Send me a direct note and I’ll get back to you promptly.</p>

              <form className="contact-form" onSubmit={handleFormSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    className="form-control"
                    placeholder="e.g. John Doe"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    className="form-control"
                    placeholder="e.g. john@example.com"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    className="form-control"
                    placeholder="Hi Prem, I’d like to talk about an opportunity..."
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ marginTop: "0.5rem" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                  {sent ? "Opening Mail Client..." : "Send Message"}
                </button>
              </form>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="footer">
        <p>
          © {year} Prem Sai Donepudi · Full Stack Developer
        </p>
      </footer>

      {copied && (
        <div className="toast" role="alert">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          Email address copied to clipboard!
        </div>
      )}
    </>
  );
}
