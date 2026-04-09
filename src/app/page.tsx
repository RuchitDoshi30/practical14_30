import ContactForm from "@/components/ContactForm";
import styles from "./page.module.css";
import { 
  ExternalLink, 
  Terminal, 
  Briefcase, 
  User, 
  Mail, 
  ChevronRight,
  Code
} from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";

export default function Home() {
  const projects = [
    {
      title: "Real-time Collaboration Engine",
      description: "A high-performance engine for distributed teams using WebSockets and CRDTs for conflict-free state syncing.",
      stack: ["Next.js", "Redis", "Socket.io", "TypeScript"],
      link: "#"
    },
    {
      title: "AI-Powered CRM Suite",
      description: "End-to-end customer management platform with integrated LLM for automated lead scoring and sentiment analysis.",
      stack: ["Node.js", "OpenAI API", "PostgreSQL", "React"],
      link: "#"
    },
    {
      title: "Decentralized Auth Protocol",
      description: "Secure, privacy-first authentication layer leveraging zero-knowledge proofs for cross-platform identity management.",
      stack: ["Rust", "WASM", "Solidity", "TypeScript"],
      link: "#"
    },
    {
      title: "Edge-computed Analytics",
      description: "A serverless analytics platform running on the edge, providing sub-50ms latency for global traffic monitoring.",
      stack: ["Cloudflare Workers", "ClickHouse", "Hono", "React"],
      link: "#"
    }
  ];

  const experience = [
    {
      role: "Senior Full-Stack Developer",
      company: "TechNexus Systems",
      period: "2023 - Present",
      description: "Architecting scalable cloud-native solutions and leading a team of 12 developers in delivering mission-critical SaaS products. Reduced infrastructure costs by 40% while improving system uptime to 99.99%."
    },
    {
      role: "Software Engineer III",
      company: "QuantFlow Labs",
      period: "2021 - 2023",
      description: "Developed low-latency data processing pipelines and optimized high-traffic API gateways handling 50k+ req/sec. Championed the migration from REST to GraphQL."
    },
    {
      role: "Frontend Engineer",
      company: "Creative Form",
      period: "2019 - 2021",
      description: "Built award-winning interactive web experiences and marketing sites using React, Three.js, and Framer Motion."
    }
  ];

  return (
    <div className={styles.page}>
      <div className={styles.bgGlow} />
      <div className={styles.bgGlow2} />

      <nav className={styles.nav}>
        <div className={styles.logo}>
          <Terminal size={24} color="var(--accent)" />
          DEV.
        </div>
        <div className={styles.navLinks}>
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <div className={styles.socials}>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer"><FaGithub size={20} /></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedin size={20} /></a>
          </div>
        </div>
      </nav>

      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={`${styles.badge} ${styles.animate1}`}>
            <span className={styles.pulse}></span>
            Available for high-impact projects
          </div>
          <h1 className={`${styles.title} ${styles.animate2}`}>
            Building <span className={styles.accent}>Digital Experiences</span> that Scale.
          </h1>
          <p className={`${styles.description} ${styles.animate3}`}>
            Senior Full-stack Developer specializing in high-performance architectures, 
            distributed systems, and modern web ecosystems. Turning complex problems 
            into elegant, maintainable code.
          </p>
          <div className={`${styles.heroCtas} ${styles.animate3}`}>
            <a href="#work" className={styles.primaryBtn}>
              View Work <ChevronRight size={18} />
            </a>
            <a href="#contact" className={styles.secondaryBtn}>
              <Mail size={18} /> Get in touch
            </a>
          </div>
        </section>

        <section id="work" className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <Code size={32} color="var(--accent)" /> Selected Works
          </h2>
          <div className={styles.bentoGrid}>
            {projects.map((p, i) => (
              <div key={i} className={styles.card}>
                <div className={styles.cardContent}>
                  <h3>
                    {p.title}
                    <a href={p.link} className={styles.cardLink} aria-label={`View ${p.title}`}>
                      <ExternalLink size={20} />
                    </a>
                  </h3>
                  <p>{p.description}</p>
                  <div className={styles.tags}>
                    {p.stack.map(s => <span key={s}>{s}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <Briefcase size={32} color="var(--accent)" /> Experience
          </h2>
          <div className={styles.timeline}>
            {experience.map((e, i) => (
              <div key={i} className={styles.timelineItem}>
                <span className={styles.period}>{e.period}</span>
                <span className={styles.company}>{e.company}</span>
                <div className={styles.roleInfo}>
                  <h3>{e.role}</h3>
                  <p>{e.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <User size={32} color="var(--accent)" /> About
          </h2>
          <p className={styles.contactIntro} style={{ marginBottom: "2rem" }}>
            With over 6 years of experience in the software industry, I bridge 
            the gap between complex business logic and intuitive user interfaces. 
            My focus is on performance, security, and developer experience.
          </p>
          <div className={styles.stackGrid}>
            <div className={styles.stackGroup}>
              <h4>Frontend</h4>
              <ul>
                <li>React / Next.js</li>
                <li>TypeScript</li>
                <li>Tailwind / SCSS</li>
                <li>WASM / Rust</li>
              </ul>
            </div>
            <div className={styles.stackGroup}>
              <h4>Backend</h4>
              <ul>
                <li>Node.js / Go</li>
                <li>PostgreSQL / Mongo</li>
                <li>Redis / Kafka</li>
                <li>GraphQL / gRPC</li>
              </ul>
            </div>
            <div className={styles.stackGroup}>
              <h4>Infra</h4>
              <ul>
                <li>AWS / GCP</li>
                <li>Docker / K8s</li>
                <li>CI/CD Pipelines</li>
                <li>Terraform</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="contact" className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <Mail size={32} color="var(--accent)" /> Let&apos;s Connect
          </h2>
          <p className={styles.contactIntro}>
            Currently open to full-stack opportunities or architectural consulting. 
            Drop a message and let&apos;s build something exceptional.
          </p>
          <ContactForm />
        </section>
      </main>

      <footer className={styles.footer}>
        <p>&copy; {new Date().getFullYear()} - Professional Developer Portfolio</p>
        <div className={styles.socials} style={{ borderLeft: 'none', paddingLeft: 0 }}>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer"><FaGithub size={20} /></a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedin size={20} /></a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaXTwitter size={20} /></a>
        </div>
      </footer>
    </div>
  );
}
