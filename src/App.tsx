
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Menu,
  X,
  Sun,
  Moon,
  Home,
  UserRound,
  BriefcaseBusiness,
  GraduationCap,
  Code2,
  Mail,
  Link,
  ArrowUpRight,
  Sparkles,
  Phone,
} from "lucide-react";
import "./index.css";

const navigation = [
  { label: "Home", id: "home", icon: Home },
  { label: "About", id: "about", icon: UserRound },
  { label: "Experience", id: "experience", icon: BriefcaseBusiness },
  { label: "Beyond the Resume", id: "story", icon: Sparkles },
  { label: "Education", id: "education", icon: GraduationCap },
  { label: "Skills", id: "skills", icon: Code2 },
  { label: "Contact", id: "contact", icon: Mail },
];

const experiences = [
  {
    role: "Software Developer",
    company: "Aspire Systems",
    location: "Chennai",
    period: "January 2024 – April 2026",
    points: [
      "Contributed to a document management solution using .NET, C#, ReactJS and SQL.",
      "Developed a library-based Dark Mode proof of concept and presented it in a client demonstration.",
      "Contributed to application enhancements, proof of concepts and a fixed-bid client project.",
      "Collaborated with technical teams and incorporated feedback to improve project deliverables.",
    ],
    technologies: [".NET", "C#", "ReactJS", "SQL", "AngularJS"],
  },
  {
    role: "Sales Associate Intern",
    company: "Frigate Engineering Pvt Ltd",
    location: "Coimbatore",
    period: "September 2023 – January 2024",
    points: [
      "Managed customer information using Zoho CRM and prepared sales analytics for business reviews.",
      "Handled a government-sector lead and coordinated customer requirements.",
      "Supported the order process, supplier quotations, estimates and commercial negotiations.",
      "Participated in supplier evaluation, onboarding and business development activities.",
    ],
    technologies: ["Zoho CRM", "Zoho Books", "Excel", "Apollo.io", "PowerPoint"],
  },
];

const skillGroups = [
  {
    title: "Business & Commercial",
    skills: [
      "Business Analysis",
      "Financial & Sales Analytics",
      "Commercial Negotiation",
      "Key Account Management",
      "Customer Relationship Management",
      "Supplier Evaluation",
    ],
  },
  {
    title: "Technology & Tools",
    skills: [
      "MS Excel",
      "SQL",
      "Zoho CRM",
      "Zoho Books",
      "Apollo.io",
      "C# / .NET",
      "ReactJS",
      "MS PowerPoint",
    ],
  },
  {
    title: "Professional Skills",
    skills: [
      "Analytical Problem-Solving",
      "Stakeholder Management",
      "Cross-Functional Collaboration",
      "Client Communication",
      "Critical Thinking",
    ],
  },
];

// 1. Imports
import "./index.css";

// 2. Existing helper components (if any)

// 3. LinkedIn icon component
function LinkedInIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.78C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.78 24h20.44c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function App() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const savedTheme = localStorage.getItem("sathya-theme");
    if (savedTheme === "light" || savedTheme === "dark") return savedTheme;

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("sathya-theme", theme);
  }, [theme]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio,
          );

        if (visibleSections[0]) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 } 
    );

    navigation.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const reveal = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.65 },
      };

  return (
    <div className="portfolio">
      <header className="mobile-header">
        <a className="mobile-brand" href="#home" onClick={closeMobileMenu}>
          SM<span>.</span>
        </a>

        <div className="mobile-header-actions">
          <button
            className="icon-button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? <Moon size={19} /> : <Sun size={19} />}
          </button>

          <button
            className="icon-button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label="Toggle navigation"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <button
          className="mobile-backdrop"
          aria-label="Close navigation"
          onClick={closeMobileMenu}
        />
      )}

      <aside className={`sidebar ${mobileMenuOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-top">
        <a
  href="#home"
  className="profile-mark"
  onClick={closeMobileMenu}
  aria-label="Sathya Moorthy - Home"
>
  <img
    src="/images/sathya-profile.webp"
    alt="Sathya Moorthy"
    className="profile-photo"
  />
</a>

          <h2 className="sidebar-name">Sathya Moorthy</h2>
          <p className="sidebar-role">MBA Candidate</p>
          <p className="sidebar-specialisation">Marketing & Finance</p>

          <div className="social-links">
            <a
              href="https://www.linkedin.com/in/sathya-moorthy-/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon />
            </a>
            <a
              href="mailto:sathyamoorthy594@gmail.com"
              aria-label="Send email"
            >
              <Mail size={17} />
            </a>
            <a
              href="tel:+917708811403"
              aria-label="Call Sathya Moorthy"
              title="7708811403"
            >
            <Phone size={17} />
            </a>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          {navigation.map(({ label, id, icon: Icon }) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeSection === id ? "nav-link active" : "nav-link"}
              onClick={closeMobileMenu}
            >
              <Icon size={18} strokeWidth={1.8} />
              <span>{label}</span>
            </a>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button className="theme-button" onClick={toggleTheme}>
            {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
            <span>{theme === "light" ? "Dark mode" : "Light mode"}</span>
            <span className="theme-indicator" />
          </button>
          <p className="sidebar-copyright">© {new Date().getFullYear()} Sathya Moorthy</p>
        </div>
      </aside>

      <main className="main-content">
        <section id="home" className="hero section">
          <div className="hero-decoration hero-decoration-one" />
          <div className="hero-decoration hero-decoration-two" />

          <motion.div className="hero-content" {...reveal}>
            <div className="eyebrow">
              <span className="status-dot" />
              MBA CANDIDATE · MARKETING & FINANCE
            </div>

            <p className="hero-greeting">Hello, I'm Sathya.</p>

            <h1>
              Connecting business thinking with{" "}
              <span className="gradient-text">analytical action.</span>
            </h1>

            <p className="hero-description">
              I bring together experience in software development and
              manufacturing operations with an MBA focus on marketing,
              finance and strategic decision-making.
            </p>

            <div className="hero-actions">
              <a href="#experience" className="primary-button">
                Explore my experience
                <ArrowUpRight size={17} />
              </a>
              <a href="#about" className="secondary-button">
                Discover my journey
              </a>
              <a href="#story" className="button-story">
                <span className="story-play-icon">▶</span>
                    From Insight to Action
                <span className="story-arrow">↗</span>
              </a>
            </div>

            <div className="hero-bottom-note">
              <Sparkles size={16} />
              <span>Curious by nature. Analytical by approach.</span>
            </div>
          </motion.div>

          <div className="hero-side-note">
            <span>01 / 06</span>
            <span className="vertical-line" />
            <span>SCROLL TO EXPLORE</span>
          </div>
        </section>

        <section id="about" className="section content-section">
          <motion.div {...reveal}>
            <p className="section-kicker">GET TO KNOW ME</p>
            <h2 className="section-heading">
              A little about <span className="gradient-text">my journey.</span>
            </h2>

            <div className="about-grid">
              <div className="about-main">
                <p className="large-paragraph">
                  My professional journey began in technology and expanded
                  into customer-facing commercial operations. Today, I am
                  building on those experiences through management education.
                </p>
                <p>
                  At Aspire Systems, I contributed to software development
                  and client delivery. At Frigate Engineering, I gained
                  exposure to sales analytics, customer coordination,
                  supplier evaluation and commercial negotiations.
                </p>
                <p>
                  As an MBA candidate at Amrita School of Business, I am
                  developing my understanding of marketing, finance and
                  business decision-making.
                </p>
              </div>

              <div className="about-highlight">
                <div className="highlight-icon">
                  <BriefcaseBusiness size={23} />
                </div>
                <h3>Technology meets business.</h3>
                <p>
                  An interdisciplinary perspective shaped by software
                  development, commercial operations and management learning.
                </p>
                <div className="highlight-divider" />
                <p className="highlight-caption">
                  CURRENTLY PURSUING
                </p>
                <h4>MBA · Marketing & Finance</h4>
                <p>Amrita School of Business, Coimbatore</p>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="experience" className="section content-section">
          <motion.div {...reveal}>
            <p className="section-kicker">WHERE I'VE WORKED</p>
            <h2 className="section-heading">
              Professional <span className="gradient-text">experience.</span>
            </h2>

            <div className="timeline">
              {experiences.map((experience, index) => (
                <article className="timeline-item" key={experience.company}>
                  <div className="timeline-marker">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>

                  <div className="experience-card">
                    <div className="experience-header">
                      <div>
                        <p className="experience-period">{experience.period}</p>
                        <h3>{experience.role}</h3>
                        <p className="experience-company">
                          {experience.company} · {experience.location}
                        </p>
                      </div>
                      <ArrowUpRight className="experience-arrow" size={21} />
                    </div>

                    <ul className="experience-points">
                      {experience.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>

                    <div className="tag-list">
                      {experience.technologies.map((technology) => (
                        <span className="tag" key={technology}>
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </motion.div>
        </section>




<section id="story" className="section content-section story-section">
  <motion.div {...reveal}>
    <p className="section-kicker">BEYOND THE RESUME</p>

    <h2 className="section-heading">
      Every journey has a story.
      <span className="gradient-text"> Here's mine.</span>
    </h2>

    <div className="story-grid">
      {/* YouTube Video */}
      <div className="story-video">
        <iframe
          src="https://www.youtube-nocookie.com/embed/lyEqOYQXb-w"
          title="Sathya Moorthy - Jio and Paytm FASTag Story"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>

      {/* Story Description */}
      <div className="story-content">
        <span className="story-label">
          THE STORY BEHIND THE JOURNEY
        </span>

        <h3>It started with spotting opportunities.</h3>

        <p>
          My entrepreneurial journey began with recognising
          market opportunities and finding ways to turn them
          into action.
        </p>

        <p>
          During my undergraduate years, I explored the Jio
          Associate programme, promoting Jio dongles and
          assisting customers with recharge services through
          direct outreach.
        </p>

        <p>
          Later, as a Paytm Associate, I recognised an opportunity
          around FASTag adoption. I used doorstep sales and
          Facebook Marketplace to reach potential customers
          and generate leads.
        </p>

        <p>
          These experiences shaped my approach to market
          opportunity identification, customer acquisition,
          go-to-market strategy and execution.
        </p>

        <a
          href="https://www.youtube.com/watch?v=lyEqOYQXb-w"
          target="_blank"
          rel="noreferrer"
          className="story-watch-link"
        >
          Watch the full story on YouTube ↗
        </a>
      </div>
    </div>
  </motion.div>
</section>



        <section id="education" className="section content-section">
          <motion.div {...reveal}>
            <p className="section-kicker">ACADEMIC BACKGROUND</p>
            <h2 className="section-heading">
              Learning that <span className="gradient-text">moves me forward.</span>
            </h2>

            <div className="education-grid">
              <article className="education-card featured-education">
                <span className="education-label">CURRENTLY PURSUING</span>
                <GraduationCap size={27} />
                <h3>Master of Business Administration</h3>
                <p>Amrita School of Business</p>
                <span className="education-detail">Marketing & Finance</span>
                <span className="education-year">Expected 2028 · Trimester 1 CGPA 8.78</span>
              </article>

              <article className="education-card">
                <span className="education-label">UNDERGRADUATE</span>
                <GraduationCap size={27} />
                <h3>Bachelor of Engineering</h3>
                <p>Electronics and Communication Engineering</p>
                <span className="education-detail">
                  Sri Ramakrishna Engineering College
                </span>
                <span className="education-year">2023 · CGPA 7.83</span>
              </article>
            </div>
          </motion.div>
        </section>

        <section id="skills" className="section content-section">
          <motion.div {...reveal}>
            <p className="section-kicker">WHAT I BRING</p>
            <h2 className="section-heading">
              Skills & <span className="gradient-text">capabilities.</span>
            </h2>

            <div className="skills-grid">
              {skillGroups.map((group) => (
                <article className="skill-card" key={group.title}>
                  <h3>{group.title}</h3>
                  <div className="tag-list">
                    {group.skills.map((skill) => (
                      <span className="tag" key={skill}>{skill}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </motion.div>
        </section>

        <section id="contact" className="section content-section contact-section">
          <motion.div {...reveal}>
            <p className="section-kicker">LET'S CONNECT</p>
            <h2 className="section-heading">
              Have an opportunity or an idea?
            </h2>
            <p className="contact-description">
              I'm open to meaningful conversations, professional connections
              and opportunities to learn and contribute.
            </p>

            <a
              href="mailto:sathyamoorthy594@gmail.com?subject=Professional%20Enquiry"
              className="primary-button"
            >
              Get in touch
              <ArrowUpRight size={17} />
            </a>

            <a
              className="contact-email"
              href="mailto:sathyamoorthy594@gmail.com"
            >
              sathyamoorthy594@gmail.com
            </a>
          </motion.div>
        </section>

        <footer className="main-footer">
          <span>Designed & built with purpose.</span>
          <a href="#home">Back to top ↑</a>
        </footer>
      </main>
    </div>
  );
}

export default App;
