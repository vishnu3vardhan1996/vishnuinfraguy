import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight, Github, Linkedin, Mail, Phone, MapPin, Cloud, ShieldCheck,
  Boxes, Workflow, Activity, Menu, Download, ExternalLink, Server, Terminal,
  Network, LockKeyhole, ChevronRight
} from "lucide-react";
import "./styles.css";

const skills = [
  { title: "Cloud platforms", items: ["Google Cloud Platform", "Microsoft Azure", "GKE", "AKS", "Cloud networking"] },
  { title: "Infrastructure & containers", items: ["Terraform", "Kubernetes", "Docker", "Helm", "Ansible", "Linux / AIX"] },
  { title: "Delivery & automation", items: ["Jenkins", "Azure DevOps", "GitLab CI/CD", "Argo CD", "Git"] },
  { title: "Security & observability", items: ["IAM", "Secrets management", "Network security", "Zero Trust", "Prometheus", "Grafana"] }
];

const experience = [
  {
    company: "Deloitte", role: "Senior Cloud & DevSecOps Engineer", period: "2025 — Present",
    points: [
      <>Led an on-premises to GCP microservices migration, establishing private <b>GKE</b>, <b>Apigee</b> and <b>Cloud SQL</b> with security and governance controls; supporting growth from <b>30M to 125M users</b>.</>,
      <>Automated GCP infrastructure provisioning with <b>Terraform</b>, reducing manual configuration time by <b>70%</b>.</>,
      <>Implemented IAM, network isolation and secrets-management practices to strengthen the DevSecOps posture.</>,
      <>Built CI/CD with Azure DevOps and Jenkins, and GitOps delivery with Argo CD, reducing deployment time by <b>50%</b>.</>,
      <>Introduced Cloud Logging, Cloud Monitoring, Istio, Grafana and Prometheus, helping reduce MTTD by <b>35%</b>.</>
    ]
  },
  {
    company: "T-Systems ICT India Pvt Ltd", role: "Senior Cloud & DevOps Engineer", period: "2022 — 2025",
    points: [
      <>Migrated on-premises applications to Microsoft Azure using a lift-and-shift approach with minimal downtime.</>,
      <>Designed and deployed AKS, Azure SQL, VNets and Storage Accounts for scalable cloud architecture.</>,
      <>Provisioned Azure infrastructure using Terraform, reducing provisioning time by approximately <b>60%</b>.</>,
      <>Automated multi-environment deployments using Ansible on GCP Compute Engine, reducing manual effort by <b>80%</b>.</>,
      <>Built GitLab and Jenkins pipelines; managed Docker, Kubernetes, Helm and network infrastructure.</>,
      <>Created Grafana dashboards and alerts for key performance metrics.</>
    ]
  },
  {
    company: "Accenture", role: "DevOps Engineer", period: "2021 — 2022",
    points: [
      <>Optimized GitLab CI/CD pipelines and Rancher Kubernetes clusters to improve deployment reliability.</>,
      <>Monitored application performance using AppDynamics, reducing downtime by approximately <b>30%</b>.</>
    ]
  },
  {
    company: "Tata Consultancy Services", role: "DevOps Engineer", period: "2018 — 2021",
    points: [
      <>Containerized legacy applications using Docker and Docker Swarm, reducing deployment time by approximately <b>40%</b>.</>,
      <>Automated application workflows with Jenkins CI/CD, reducing manual effort by approximately <b>50%</b> and saving 10+ hours per week.</>
    ]
  }
];

const certifications = [
  ["Google Cloud Certified Associate Cloud Engineer", "2024"],
  ["Google Cloud Certified Cloud Digital Leader", "2024"],
  ["Microsoft Azure AZ-900", "2025"],
  ["Certified Kubernetes Administrator (CKA) — Udemy", "2024"],
  ["Dive Into Ansible — Udemy", "2023"],
  ["The Complete Web Development Bootcamp — Udemy", "2023"]
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <>
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">V</span><span>Vishnu<span className="brand-dot">.</span></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation"><Menu size={21}/></button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {["About", "Expertise", "Experience", "Certifications", "Contact"].map(x =>
            <a key={x} href={`#${x.toLowerCase()}`} onClick={closeMenu}>{x}</a>
          )}
          <a className="nav-cta" href="/Vishnu-Resume.pdf" target="_blank" rel="noreferrer">Resume <Download size={14}/></a>
        </nav>
      </header>

      <main>
        <section className="hero wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot"/> CLOUD • DEVSECOPS • PLATFORM ENGINEERING</div>
            <h1>Building secure,<br/><span>scalable cloud</span><br/>infrastructure.</h1>
            <p className="hero-lead">I'm Vishnuvardhan — a Senior Cloud & DevSecOps Engineer focused on cloud architecture, Kubernetes platforms and reliable automation across GCP and Azure.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#experience">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button button-quiet" href="mailto:vishnu3vardhan1996@gmail.com">Get in touch <Mail size={16}/></a>
            </div>
            <div className="hero-meta"><span><MapPin size={14}/> Bangalore, India</span><span className="meta-divider"/> <span>7+ years in cloud & DevOps</span></div>
          </div>
          <div className="hero-visual" aria-label="Cloud engineering illustration">
            <div className="visual-grid"/>
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
            <div className="core"><Cloud size={58} strokeWidth={1.25}/><span>cloud-native</span></div>
            <div className="float-card card-top"><span className="mini-icon"><ShieldCheck size={17}/></span><span><b>Security first</b><small>Built into delivery</small></span></div>
            <div className="float-card card-bottom"><span className="mini-icon"><Boxes size={17}/></span><span><b>Platform engineering</b><small>Automate. Scale. Observe.</small></span></div>
            <div className="visual-caption">DESIGN · AUTOMATE · OPERATE</div>
          </div>
        </section>

        <section className="proof-strip"><div className="wrap proof-grid">
          <div><strong>7+</strong><span>Years of experience</span></div>
          <div><strong>125M</strong><span>Users supported at scale</span></div>
          <div><strong>70%</strong><span>Less manual provisioning</span></div>
          <div><strong>35%</strong><span>Lower MTTD</span></div>
        </div></section>

        <section className="section wrap" id="about">
          <div className="section-label">01 / ABOUT</div>
          <div className="about-grid">
            <div><h2>Engineering for<br/><span>real-world scale.</span></h2></div>
            <div className="about-text">
              <p className="large-copy">I design, build and operate cloud platforms that help teams ship dependable software securely.</p>
              <p>Across more than seven years in cloud and DevOps engineering, I've worked on large-scale migrations, Kubernetes platforms, infrastructure as code, CI/CD automation and observability. I enjoy connecting architecture decisions with hands-on implementation — from network foundations and security controls to production delivery.</p>
              <div className="inline-facts"><span><MapPin size={15}/> Bangalore, Karnataka</span><span><Terminal size={15}/> Hands-on engineering</span></div>
            </div>
          </div>
        </section>

        <section className="section section-tint" id="expertise"><div className="wrap">
          <div className="section-label">02 / TECHNICAL EXPERTISE</div>
          <div className="section-heading"><h2>Tools I work with.</h2><p>A practical toolkit for building and operating cloud-native environments.</p></div>
          <div className="skill-grid">{skills.map((group, i) => {
            const icons = [Cloud, Server, Workflow, LockKeyhole]; const Icon = icons[i];
            return <article className="skill-card" key={group.title}><div className="skill-icon"><Icon size={20}/></div><h3>{group.title}</h3><div className="chips">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>
          })}</div>
        </div></section>

        <section className="section wrap" id="experience">
          <div className="section-label">03 / EXPERIENCE</div>
          <div className="section-heading"><h2>Where I've made an impact.</h2><p>Selected responsibilities and outcomes across my career.</p></div>
          <div className="timeline">{experience.map((job, i) => <article className="job" key={job.company}>
            <div className="job-marker">{String(i + 1).padStart(2, "0")}</div>
            <div className="job-content"><div className="job-top"><div><h3>{job.company}</h3><p>{job.role}</p></div><span className="period">{job.period}</span></div>
              <ul>{job.points.map((point, j) => <li key={j}>{point}</li>)}</ul>
            </div>
          </article>)}</div>
        </section>

        <section className="impact-section"><div className="wrap">
          <div className="section-label">04 / SELECTED IMPACT</div><h2>Outcomes over output.</h2>
          <div className="impact-grid">
            <div><strong>30M <i>→</i> 125M</strong><span>Production user scale enabled through GCP migration</span></div>
            <div><strong>50%</strong><span>Faster deployments through CI/CD and GitOps automation</span></div>
            <div><strong>70%</strong><span>Less manual infrastructure configuration with Terraform</span></div>
            <div><strong>35%</strong><span>Reduction in mean time to detect through observability improvements</span></div>
          </div>
        </div></section>

        <section className="section wrap" id="certifications">
          <div className="section-label">05 / CERTIFICATIONS & EDUCATION</div>
          <div className="credential-grid">
            <div><h2>Continuous<br/><span>learning.</span></h2><div className="education"><span className="micro-label">EDUCATION</span><h3>PSG College of Technology, Coimbatore</h3><p>B.E. · Production Engineering</p><small>2014 — 2018</small></div></div>
            <div className="cert-list">{certifications.map(([name, year]) => <div className="cert" key={name}><div className="cert-check"><ShieldCheck size={17}/></div><span>{name}</span><small>{year}</small></div>)}</div>
          </div>
        </section>

        <section className="contact-section" id="contact"><div className="wrap contact-inner">
          <div className="section-label">06 / CONTACT</div><h2>Have an interesting<br/><span>engineering challenge?</span></h2>
          <p>I'm always happy to connect about cloud platforms, DevSecOps, infrastructure automation and engineering.</p>
          <a className="button button-primary" href="mailto:vishnu3vardhan1996@gmail.com">Start a conversation <ArrowUpRight size={17}/></a>
          <div className="contact-links">
            <a href="mailto:vishnu3vardhan1996@gmail.com"><Mail size={16}/> vishnu3vardhan1996@gmail.com</a>
            <a href="tel:+919976235968"><Phone size={16}/> +91 99762 35968</a>
            <a href="https://github.com/vishnu3vardhan1996" target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ExternalLink size={12}/></a>
            <a href="https://www.linkedin.com/in/vishnuvardhan-chellamuthu-509424206" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ExternalLink size={12}/></a>
          </div>
        </div></section>
      </main>
      <footer className="footer"><div className="wrap"><a className="brand" href="#home"><span className="brand-mark">V</span><span>Vishnu<span className="brand-dot">.</span></span></a><span>Designed & built with care · © {new Date().getFullYear()} Vishnuvardhan Chellamuthu</span><a href="#home" className="back-top">Back to top ↑</a></div></footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
