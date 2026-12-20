import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  ExternalLink,
  Code2,
  Layers3,
  Zap,
  Server,
  GraduationCap,
  BriefcaseBusiness,
} from "lucide-react";
import "./styles.css";

const experience = [
  {
    role: "Software Development Engineer III",
    company: "Evertz",
    place: "Bangalore, India · Remote",
    date: "Apr 2025 — Dec 2026",
    current: true,
    points: [
      "Spearheaded frontend development of an OTT management platform for broadcast operators, working with real-time and configuration-driven data.",
      "Led 2–3 junior developers and mentored 4 new joiners through code reviews, onboarding, and feature delivery.",
      "Built a self-service frontend tool to configure video quality options per OTT provider and subscription type, replacing API-only changes.",
      "Architected reusable, schema-driven UI components with validation and conditional fields; adopted across teams and reduced feature delivery time by ~30%.",
      "Improved initial page load and large-table rendering by ~40% through lazy loading, change-detection tuning, and RxJS refactoring.",
      "Enabled real-time WebSocket updates, built an Angular chat UI integrated with LLM APIs for an internal RAG chatbot, and contributed to a Python/AWS serverless service.",
    ],
  },
  {
    role: "Software Development Engineer II",
    company: "Evertz",
    place: "Bangalore, India · Remote",
    date: "Dec 2022 — Mar 2025",
    points: [
      "Owned frontend delivery of the Channel Management module, shipping core features end to end.",
      "Built an analytics feature and REST API integration to track performance of recently launched shows.",
      "Designed reusable Angular components and configuration-driven forms, reducing duplicated UI code across modules.",
      "Used Angular Material and Mabl end-to-end testing to improve UI consistency and release quality.",
      "Resolved complex form-rendering and validation issues while partnering with backend and QA teams.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Testbook Edu Solutions Pvt. Ltd.",
    place: "Navi Mumbai, India",
    date: "May 2021 — Dec 2022",
    points: [
      "Developed frontend features for Testbook Super, an ed-tech platform with 1M+ users; delivered a live Polling Leaderboard serving 800K+ live-class users.",
      "Extended the React live-class chat with pinned messages, reactions, and a redesigned layout.",
      "Enhanced a custom Angular video player built on Shaka Player with DRM playback, quality selection, and advanced controls.",
      "Delivered class and lesson rescheduling flows and redesigned lessons UI, increasing engagement time by ~10–15%.",
      "Onboarded 3 new joiners and recognized as Star Performer for Q3 FY22.",
    ],
  },
];
const skills = [
  {
    name: "Frontend",
    items: [
      "Angular",
      "React",
      "TypeScript",
      "JavaScript",
      "RxJS",
      "Angular Material",
      "HTML",
      "CSS",
    ],
    icon: Code2,
  },
  {
    name: "Backend & APIs",
    items: [
      "Node.js",
      "Express.js",
      "Python",
      "REST APIs",
      "JWT",
      "WebSockets",
      "LLM API Integration",
    ],
    icon: Server,
  },
  {
    name: "Data & Cloud",
    items: ["MongoDB", "MySQL", "DynamoDB", "AWS"],
    icon: Layers3,
  },
  {
    name: "Testing & Delivery",
    items: ["Jest", "Mabl", "CI/CD", "Jenkins", "GitHub Actions", "Git"],
    icon: Zap,
  },
];
function App() {
  return (
    <div className="app">
      <header className="nav wrap">
        <a className="logo" href="#home">
          <span className="logo-icon">SC</span>
          <span>
            SAJAL CHAKRABORTY<small>SOFTWARE ENGINEER</small>
          </span>
        </a>
        <nav>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
        </nav>
        <a className="nav-btn" href="#contact">
          Let's connect <ArrowUpRight size={15} />
        </a>
      </header>
      <main>
        <section className="hero wrap" id="home">
          <div className="hero-left">
            <div className="availability">
              <i /> OPEN TO GREAT ENGINEERING CHALLENGES
            </div>
            <p className="eyebrow">
              SENIOR SOFTWARE ENGINEER <span> / </span> FRONTEND & FULL STACK
            </p>
            <h1>
              Building for
              <br />
              <em>what's next.</em>
            </h1>
            <p className="lead">
              I'm <b>Sajal Chakraborty</b> — a software engineer with 5+ years
              of experience building scalable, frontend-heavy products across
              broadcast OTT and ed-tech.
            </p>
            <div className="hero-ctas">
              <a
                className="btn primary"
                href="/Sajal-Chakraborty-Resume.pdf"
                download="Sajal-Chakraborty-Resume.pdf"
              >
                <Download size={17} /> Download resume
              </a>
              <a className="btn secondary" href="#projects">
                Explore projects <ArrowDownRight size={17} />
              </a>
            </div>
            <div className="contact-strip">
              <a href="mailto:sajalchakraborty7@gmail.com">
                <Mail size={15} /> sajalchakraborty7@gmail.com
              </a>
              <span>
                <MapPin size={15} /> India · Remote
              </span>
            </div>
          </div>
          <div className="hero-art">
            <div className="art-top">
              <span>ENGINEERING / 2026</span>
              <span>01 — 04</span>
            </div>
            <div className="grid-art"></div>
            <div className="orbit o1"></div>
            <div className="orbit o2"></div>
            <div className="code-card">
              <div className="dots">
                <i />
                <i />
                <i />
                <span>developer.ts</span>
              </div>
              <pre>
                <span className="purple">const</span> engineer = {"{"}
                <br /> focus: <span className="green">'frontend'</span>,<br />{" "}
                mindset: <span className="green">'full-stack'</span>,<br />{" "}
                experience: <span className="orange">'5+ years'</span>,<br />{" "}
                alwaysLearning: <span className="blue">true</span>
                <br />
                {"}"};
              </pre>
              <div className="card-foot">
                <span>CRAFT · SCALE · IMPACT</span>
                <span className="pulse" />{" "}
              </div>
            </div>
            <div className="art-caption">TURNING COMPLEXITY INTO CLARITY</div>
          </div>
          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE</span>
            <div />
            <span>01 / INTRODUCTION</span>
          </div>
        </section>
        <section className="section wrap" id="about">
          <div className="section-head">
            <span>01 / ABOUT ME</span>
            <span>A LITTLE CONTEXT</span>
          </div>
          <div className="about-grid">
            <h2>
              Thoughtful systems.
              <br />
              <em>Meaningful impact.</em>
            </h2>
            <div className="about-copy">
              <p className="big">
                I enjoy solving hard product problems with clean interfaces,
                reusable architecture, and pragmatic engineering.
              </p>
              <p>
                Over the past 5+ years, I've worked across broadcast OTT and an
                ed-tech platform used by more than a million learners. I've
                owned features end to end, mentored developers, and partnered
                across frontend, backend, and QA teams to ship reliable
                experiences.
              </p>
              <p>
                My work spans Angular and React interfaces, real-time WebSocket
                experiences, Node.js services, AWS serverless, and LLM-powered
                chat UIs.
              </p>
              <div className="stats">
                <div>
                  <strong>
                    5<span>+</span>
                  </strong>
                  <small>YEARS EXPERIENCE</small>
                </div>
                <div>
                  <strong>
                    1M<span>+</span>
                  </strong>
                  <small>PLATFORM USERS</small>
                </div>
                <div>
                  <strong>
                    ~30<span>%</span>
                  </strong>
                  <small>FASTER DELIVERY</small>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section experience wrap" id="experience">
          <div className="section-head">
            <span>02 / EXPERIENCE</span>
            <span>WHERE I'VE MADE AN IMPACT</span>
          </div>
          <h2 className="section-title">
            The work <em>so far.</em>
          </h2>
          <div className="timeline">
            {experience.map((job, i) => (
              <article className="job" key={job.role + job.date}>
                <div className="job-marker">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="job-main">
                  <div className="job-meta">
                    <span>{job.date}</span>
                    {job.current && <b>RECENT ROLE</b>}
                  </div>
                  <h3>{job.role}</h3>
                  <h4>{job.company}</h4>
                  <p className="place">{job.place}</p>
                  <ul>
                    {job.points.map((p, j) => (
                      <li key={j}>{p}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="section wrap" id="skills">
          <div className="section-head">
            <span>03 / TOOLKIT</span>
            <span>TECHNOLOGIES & PRACTICES</span>
          </div>
          <div className="skills-heading">
            <h2 className="section-title">
              My engineering <em>stack.</em>
            </h2>
            <p>
              Tools I use to turn product requirements into dependable software.
            </p>
          </div>
          <div className="skill-grid">
            {skills.map(({ name, items, icon: Icon }, i) => (
              <div className="skill-card" key={name}>
                <div className="skill-card-top">
                  <span>0{i + 1}</span>
                  <Icon size={20} />
                </div>
                <h3>{name}</h3>
                <div className="chips">
                  {items.map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="section wrap" id="projects">
          <div className="section-head">
            <span>04 / FEATURED PROJECT</span>
            <span>BUILDING OUTSIDE THE DAY JOB</span>
          </div>
          <div className="project-card">
            <div className="project-visual">
              <div className="ticket-window">
                <div className="window-bar">
                  <i />
                  <i />
                  <i />
                  <span>support.desk / tickets</span>
                </div>
                <div className="dash">
                  <aside>
                    <b>SupportDesk</b>
                    <span>Workspace</span>
                    <span className="selected">Dashboard</span>
                    <span>All Tickets</span>
                    <span>+ Create Ticket</span>
                  </aside>
                  <div className="dash-main">
                    <small>OVERVIEW / TICKETS</small>
                    <h4>Support tickets</h4>
                    <div className="dash-stats">
                      <b>
                        24<small>Open</small>
                      </b>
                      <b>
                        08<small>In progress</small>
                      </b>
                      <b>
                        42<small>Resolved</small>
                      </b>
                    </div>
                    <div className="fake-row">
                      <i /> Login issue <span>HIGH</span>
                    </div>
                    <div className="fake-row">
                      <i /> Update user profile <span>MEDIUM</span>
                    </div>
                    <div className="fake-row">
                      <i /> Access request <span>LOW</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="project-detail">
              <span className="eyebrow">FULL-STACK APPLICATION</span>
              <h3>
                IT Support Ticket
                <br />
                <em>Management System</em>
              </h3>
              <p>
                A full-stack ticketing platform with role-based access for Admin
                and Member users. Includes secure JWT authentication, ticket
                workflows, user management, comments, search, filtering, and
                priority tracking.
              </p>
              <div className="chips">
                {[
                  "React",
                  "TypeScript",
                  "Node.js",
                  "Express.js",
                  "MongoDB",
                  "JWT",
                ].map((x) => (
                  <span key={x}>{x}</span>
                ))}
              </div>
              <a
                className="project-link"
                href="https://ticket-management-client.vercel.app/"
                target="_blank"
                rel="noreferrer"
              >
                View live project <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </section>
        <section className="education wrap">
          <div className="section-head">
            <span>EDUCATION</span>
            <span>FOUNDATIONS</span>
          </div>
          <div className="education-row">
            <div className="edu-icon">
              <GraduationCap />
            </div>
            <div>
              <h3>B.Tech, Computer Science and Engineering</h3>
              <p>Central Institute of Technology, Kokrajhar · 2016–2020</p>
            </div>
            <strong>
              8.00 <small>/ 10 CGPA</small>
            </strong>
          </div>
          <div className="languages">
            <span>LANGUAGES</span>
            <p>
              English <i /> Hindi <i /> Bengali <i /> Assamese
            </p>
          </div>
        </section>
        <section className="contact-section wrap" id="contact">
          <div className="section-head">
            <span>LET'S CONNECT</span>
            <span>HAVE SOMETHING INTERESTING?</span>
          </div>
          <p className="eyebrow">GOOD PRODUCTS START WITH A CONVERSATION</p>
          <h2>
            Let's build
            <br />
            <em>something useful.</em>
          </h2>
          <a className="btn primary" href="mailto:sajalchakraborty7@gmail.com">
            Get in touch <ArrowUpRight size={17} />
          </a>
          <div className="social-links">
            <a href="mailto:sajalchakraborty7@gmail.com">
              <Mail /> Email
            </a>
            <a
              href="https://linkedin.com/in/sajal-chakraborty-12a620144/"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin /> LinkedIn <ExternalLink size={13} />
            </a>
            <a
              href="https://github.com/sajalch"
              target="_blank"
              rel="noreferrer"
            >
              <Github /> GitHub <ExternalLink size={13} />
            </a>
          </div>
        </section>
      </main>
      <footer className="footer wrap">
        <a className="logo" href="#home">
          <span className="logo-icon">SC</span>
          <span>
            SAJAL CHAKRABORTY<small>SOFTWARE ENGINEER</small>
          </span>
        </a>
        <span>© 2026 SAJAL CHAKRABORTY · BUILT WITH REACT</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
