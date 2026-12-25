import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Code2,
  Database,
  Download,
  ExternalLink,
  GraduationCap,
  Linkedin,
  Layers3,
  Mail,
  MapPin,
  Menu,
  Phone,
  RadioTower,
  Search,
  Terminal,
  X,
} from 'lucide-react';
import './styles.css';

const skills = [
  {
    group: 'Backend engineering',
    icon: Code2,
    items: [
      'Java 8 / 11 / 17 / 21', 'Core Java', 'OOP', 'Collections', 'Stream API',
      'Multithreading', 'Concurrency', 'Spring', 'Spring Boot', 'Spring Security',
      'Hibernate', 'JPA', 'REST APIs', 'Microservices', 'Design patterns', 'SOLID',
    ],
  },
  {
    group: 'Messaging & integration',
    icon: RadioTower,
    items: ['Apache Kafka', 'Kafka consumers', 'IBM MQ', 'IBM API Connect', 'SOAP', 'Async processing', 'API integration'],
  },
  {
    group: 'Databases & data',
    icon: Database,
    items: ['SQL', 'PL/SQL', 'Oracle', 'MySQL', 'SQL Server', 'Hive', 'Hadoop'],
  },
  {
    group: 'Testing & quality',
    icon: Terminal,
    items: ['JUnit 5', 'Mockito', 'Unit & integration testing', 'Bruno', 'API testing', 'Snyk', 'Fortify', 'SonarQube'],
  },
  {
    group: 'Cloud & delivery',
    icon: Layers3,
    items: ['AWS / Amazon EKS', 'OpenShift', 'Docker', 'Maven', 'Jenkins', 'Nexus', 'Git', 'Bitbucket', 'CI/CD'],
  },
  {
    group: 'Monitoring & tools',
    icon: Terminal,
    items: ['Datadog', 'Production support', 'Log analysis', 'Jira', 'IntelliJ IDEA', 'Eclipse', 'Postman', 'Linux / UNIX'],
  },
  {
    group: 'Frontend & ways of working',
    icon: Code2,
    items: ['JavaScript', 'React', 'jQuery', 'HTML', 'CSS', 'Agile / Scrum', 'Data structures & algorithms'],
  },
];

const skillFilters = [
  { label: 'All', group: null },
  { label: 'Backend', group: 'Backend engineering' },
  { label: 'Messaging', group: 'Messaging & integration' },
  { label: 'Data', group: 'Databases & data' },
  { label: 'Testing', group: 'Testing & quality' },
  { label: 'Cloud', group: 'Cloud & delivery' },
  { label: 'Tools', group: 'Monitoring & tools' },
  { label: 'Frontend', group: 'Frontend & ways of working' },
];

const experience = [
  {
    company: 'Tata Consultancy Services',
    timelineLabel: 'TCS · HOBS (3UK)',
    timelinePeriod: '2020 – 2024',
    role: 'Software Engineer · Full Stack Developer',
    period: 'Nov 2020 – Sep 2024',
    context: 'Enterprise client-data workflows',
    highlight: 'Full stack engineering',
    points: [
      'Developed Java 8, Spring, and Hibernate applications with Oracle SQL for client-data workflows.',
      'Built SOAP services and microservices for client-data retrieval and persistence, plus frontend components in JavaScript, jQuery, HTML, and CSS.',
      'Optimized SQL queries and backend workflows and supported an Azure HDInsight / Hadoop platform upgrade with Network and Linux teams.',
      'Contributed to Agile delivery through defect resolution and production support.',
    ],
  },
  {
    company: 'Infosys',
    timelineLabel: 'Infosys · Westpac',
    timelinePeriod: '2024 – 2025',
    role: 'Java Backend Developer · Westpac banking domain',
    period: 'Oct 2024 – Nov 2025',
    context: 'Banking domain · Infosys',
    highlight: '70% faster API response',
    points: [
      'Developed Java and Spring Boot backend services for banking applications and REST-based integrations.',
      'Implemented Kafka consumers and listeners for real-time event processing and asynchronous workflows.',
      'Optimized SQL queries and caching, reducing API response time by 70%.',
      'Resolved application and production issues, delivering fixes through sprint work, pull requests, and code reviews.',
    ],
  },
  {
    company: 'Infosys',
    timelineLabel: 'Infosys · Citizens',
    timelinePeriod: '2025 – Present',
    role: 'Specialist Programmer · Java Backend Developer',
    period: 'Oct 2024 – Present',
    context: 'Banking and payments · Infosys',
    highlight: '136 APIs supported',
    points: [
      'Develop and support Java and Spring Boot microservices for banking and payment workflows, REST API integration, and backend processing.',
      'Support customer adoption of 136 APIs with cross-functional onboarding; rollout is planned across three quarters.',
      'Build and troubleshoot asynchronous Kafka and IBM MQ workflows, API Connect gateway routing, and downstream integrations.',
      'Contribute to the Java 11-to-21 upgrade and improve resilience with circuit breakers, fallbacks, health checks, validation, and exception handling.',
      'Write JUnit 5, Mockito, integration, and Bruno API tests; deploy and troubleshoot on Amazon EKS and OpenShift, monitoring services with Datadog.',
      'Support Jenkins delivery and Nexus, Snyk, Fortify, and SonarQube quality gates; collaborate on production and environment issues.',
    ],
  },
];

const projects = [
  {
    name: 'OrderFlow · Order fulfillment platform',
    type: 'Personal project · Event-driven microservices',
    description: 'An end-to-end order fulfillment platform with a React operations dashboard, Java 21 microservices, Kafka event flows, PostgreSQL, transactional outboxes, and idempotent consumers.',
    tags: ['React', 'Java 21', 'Spring Boot', 'Kafka', 'Redpanda', 'PostgreSQL', 'Docker'],
    sourceUrl: 'https://github.com/Jas-Panesar/orderflow-platform',
    liveUrl: 'https://orderflow-dashboard-nine.vercel.app',
  },
  {
    name: 'Westpac · Banking services',
    type: 'Enterprise banking · Backend',
    description: 'Java and Spring Boot services, REST integrations, and Kafka event processing. SQL and caching improvements reduced API response time by 70%.',
    tags: ['Java', 'Spring Boot', 'Kafka', 'SQL', 'REST APIs'],
  },
  {
    name: 'Social Network Web Application',
    type: 'Personal project · Full stack',
    description: 'A React application with posts, likes, comments, friend requests, messaging, profiles, routing, state management, JWT authentication, and microservices-based API communication.',
    tags: ['React', 'React Router', 'Axios', 'Context API', 'JWT', 'Bootstrap'],
  },
];

const recognitions = [
  'Citizens CREDO Champion · 2026',
  'Outstanding Contribution to Middleware Team',
  'Exceptional Cross-Collaboration & Teamwork',
  'Exceeding Customer Expectations',
  'Decision-Making & Successful Contribution',
];

const certifications = [
  'Infosys Certified Java Developer',
  'Infosys Certified Frontend Developer',
  { label: 'HackerRank Problem Solving', href: 'https://www.hackerrank.com/certificates/68beb74eb983' },
  { label: 'HackerRank SQL Intermediate', href: 'https://www.hackerrank.com/certificates/961ed3b92524' },
  '25th rank · TCS Global Competitive Coding Contest',
  'GATE qualified',
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [photoOpen, setPhotoOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState('home');
  const [selectedExperience, setSelectedExperience] = React.useState(experience.length - 1);
  const [skillCategory, setSkillCategory] = React.useState(() =>
    window.matchMedia('(max-width: 600px)').matches ? 'Backend' : 'All'
  );
  const [skillQuery, setSkillQuery] = React.useState('');
  const photoDialogRef = React.useRef(null);
  const close = () => setMenuOpen(false);
  const navigation = ['About', 'Skills', 'Experience', 'Projects', 'Education', 'Recognition', 'Contact'];
  const selectedJob = experience[selectedExperience];
  const activeSkillFilter = skillFilters.find((filter) => filter.label === skillCategory) ?? skillFilters[0];
  const normalizedSkillQuery = skillQuery.trim().toLowerCase();
  const visibleSkillGroups = skills.map((skillGroup) => {
    const groupMatches = normalizedSkillQuery && skillGroup.group.toLowerCase().includes(normalizedSkillQuery);
    return {
      ...skillGroup,
      visibleItems: groupMatches
        ? skillGroup.items
        : skillGroup.items.filter((item) => item.toLowerCase().includes(normalizedSkillQuery)),
      groupMatches,
    };
  }).filter((skillGroup) =>
    (!activeSkillFilter.group || activeSkillFilter.group === skillGroup.group) &&
    (!normalizedSkillQuery || skillGroup.groupMatches || skillGroup.visibleItems.length > 0)
  );

  React.useEffect(() => {
    if (photoOpen) photoDialogRef.current?.showModal();
  }, [photoOpen]);

  React.useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const targets = ['home', ...navigation.map((item) => item.toLowerCase())]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-18% 0px -68% 0px', threshold: [0, 0.1, 0.25, 0.5] });
    targets.forEach((target) => sectionObserver.observe(target));

    const revealTargets = document.querySelectorAll('.section-wrap.section, .skill-card, .timeline-item, .project-card, .credential-card, .resume-band');
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((target) => {
      target.classList.add('reveal-on-scroll');
      revealObserver.observe(target);
    });

    return () => {
      sectionObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  return <>
    <header className="topbar">
      <div className="brand">
        <button className="brand-mark" type="button" aria-label="Enlarge profile photo" onClick={() => setPhotoOpen(true)}>
          <img className="brand-avatar" src="/jaskarn-singh.jpg" alt="" />
        </button>
        <a className="brand-name" href="#home" onClick={close}>Jaskarn Singh</a>
      </div>
      <button
        className="mobile-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X aria-hidden="true"/> : <Menu aria-hidden="true"/>}
      </button>
      <nav id="site-navigation" className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
        {navigation.map((item) => {
          const id = item.toLowerCase();
          const isActive = activeSection === id;
          return <a key={item} className={isActive ? 'is-active' : undefined} aria-current={isActive ? 'location' : undefined} href={`#${id}`} onClick={close}>{item}</a>;
        })}
        <a className="nav-cta" href="#resume" onClick={close}>Resume <ArrowUpRight size={14} aria-hidden="true"/></a>
      </nav>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"/> JAVA BACKEND DEVELOPER <span className="eyebrow-line"/></div>
          <h1>Building reliable<br/><span className="gradient-text">backend systems.</span></h1>
          <p className="hero-lead">I’m Jaskarn Singh, a Java backend developer with 6 years of experience building and supporting enterprise applications in banking and financial services. I work with Java, Spring Boot, microservices, Kafka, IBM MQ, and SQL.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} aria-hidden="true"/></a>
            <a className="button button-quiet" href="#contact">Get in touch <ArrowDown size={16} aria-hidden="true"/></a>
          </div>
          <div className="hero-meta"><span><MapPin size={15} aria-hidden="true"/> Chandigarh / Gurgaon</span><span className="meta-divider"/><span>Open to relevant opportunities</span></div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="core"><span className="core-bracket">{'{ }'}</span><span>JAVA</span></div>
          <div className="float-card card-a"><span className="tiny-dot"/> Spring Boot</div>
          <div className="float-card card-b"><Database size={15}/> Database</div>
          <div className="float-card card-c"><Layers3 size={15}/> Microservices</div>
          <div className="art-caption">ENGINEERING / BUILD / DELIVER</div>
        </div>
        <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span/></a>
      </section>

      <section className="section-wrap section" id="about">
        <div className="section-kicker">01 / ABOUT</div>
        <div className="section-grid">
          <h2>Engineering with<br/><span className="muted-heading">clarity & purpose.</span></h2>
          <div className="section-body">
            <p className="body-large">A backend engineer focused on dependable services, thoughtful integrations, and practical improvements to production systems.</p>
            <p>At Infosys, I work across banking and financial services applications, including API onboarding, asynchronous processing, platform upgrades, automated testing, and production support. My experience also includes full stack development and enterprise client-data workflows at TCS.</p>
            <div className="quick-facts"><div><strong>6 years</strong><span>Experience</span></div><div><strong>Java 8 / 11 / 17 / 21</strong><span>Across application work</span></div><div><strong>70%</strong><span>Faster API response on Westpac work</span></div></div>
          </div>
        </div>
      </section>

      <section className="section-wrap section" id="skills">
        <div className="section-kicker">02 / TOOLKIT</div>
        <div className="section-heading-row"><h2>Technical <span className="muted-heading">stack.</span></h2><p>Technologies and practices from backend, integration, cloud, testing, and full stack work.</p></div>
        <div className="skill-explorer">
          <div className="skill-search-wrap">
            <Search size={16} aria-hidden="true" />
            <input type="search" aria-label="Search technologies" placeholder="Search technologies…" value={skillQuery} onChange={(event) => setSkillQuery(event.target.value)} />
            {skillQuery && <button type="button" className="skill-clear" onClick={() => setSkillQuery('')}>Clear</button>}
          </div>
          <div className="skill-filters" role="group" aria-label="Filter technologies by category">
            {skillFilters.map((filter) => <button type="button" className={skillCategory === filter.label ? 'skill-filter is-selected' : 'skill-filter'} aria-pressed={skillCategory === filter.label} key={filter.label} onClick={() => setSkillCategory(filter.label)}>{filter.label}</button>)}
          </div>
          <p className="skill-result-count" aria-live="polite">{normalizedSkillQuery ? `${visibleSkillGroups.reduce((count, group) => count + (group.groupMatches ? group.items.length : group.visibleItems.length), 0)} matching technologies` : `${visibleSkillGroups.reduce((count, group) => count + group.visibleItems.length, 0)} technologies`}</p>
        </div>
        {visibleSkillGroups.length > 0 ? <div className="skill-grid">{visibleSkillGroups.map(({ group, icon: Icon, visibleItems }) => <article className="skill-card" key={group}>
          <div className="skill-icon"><Icon size={20} aria-hidden="true"/></div><h3>{group}</h3>
          <div className="tag-list">{visibleItems.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
        </article>)}</div> : <p className="skill-empty" role="status">No technologies match “{skillQuery}”. Try another search or category.</p>}
      </section>

      <section className="section-wrap section" id="experience">
        <div className="section-kicker">03 / EXPERIENCE</div>
        <div className="section-heading-row"><h2>Where I’ve <span className="muted-heading">contributed.</span></h2><p>Enterprise software engineering across banking and client-data applications.</p></div>
        <div className="experience-timeline">
          <div
            className="experience-track"
            role="group"
            aria-label="Select a career milestone"
            style={{ '--progress-width': `${selectedExperience * 33.333}%` }}
          >
            {experience.map((job, index) => <button
              className={`timeline-stop${selectedExperience === index ? ' selected' : ''}`}
              type="button"
              key={`${job.timelineLabel}-${job.timelinePeriod}`}
              aria-pressed={selectedExperience === index}
              aria-controls="experience-detail"
              onClick={() => setSelectedExperience(index)}
            >
              <span className="timeline-stop-node"><span>{String(index + 1).padStart(2, '0')}</span></span>
              <span className="timeline-stop-label">{job.timelineLabel}</span>
              <span className="timeline-stop-period">{job.timelinePeriod}</span>
            </button>)}
          </div>
          <article className="experience-detail" id="experience-detail" aria-live="polite" key={`${selectedJob.timelineLabel}-${selectedJob.timelinePeriod}`}>
            <div className="experience-detail-head">
              <div>
                <p className="experience-context">{selectedJob.context}</p>
                <h3>{selectedJob.role}</h3>
                <p className="experience-company">{selectedJob.company}</p>
              </div>
              <div className="experience-detail-meta">
                <span className="period">{selectedJob.period}</span>
                <span className="experience-highlight">{selectedJob.highlight}</span>
              </div>
            </div>
            <ul className="experience-points">{selectedJob.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </article>
        </div>
      </section>

      <section className="section-wrap section" id="projects">
        <div className="section-kicker">04 / SELECTED WORK</div>
        <div className="section-heading-row"><h2>Projects & <span className="muted-heading">practice.</span></h2><p>Event-driven fulfillment, banking services, and a full stack social application.</p></div>
        <div className="project-grid">{projects.map((project, index) => <article className="project-card" key={project.name}>
          <div className="project-top"><span>PROJECT / 0{index + 1}</span><BriefcaseBusiness size={19} aria-hidden="true"/></div>
          <div><div className="project-type">{project.type}</div><h3>{project.name}</h3><p>{project.description}</p></div>
          <div className="tag-list">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
          {project.sourceUrl && <a className="project-source" href={project.sourceUrl} target="_blank" rel="noreferrer">View source <ArrowUpRight size={14} aria-hidden="true"/></a>}
          {project.liveUrl && <a className="project-source" style={{marginLeft: 18}} href={project.liveUrl} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={14} aria-hidden="true"/></a>}
        </article>)}</div>
      </section>

      <section className="section-wrap section" id="education">
        <div className="section-kicker">05 / EDUCATION</div>
        <div className="section-heading-row"><h2>Learning & <span className="muted-heading">credentials.</span></h2><p>Academic background, certifications, and competitive achievements.</p></div>
        <div className="education-grid">
          <article className="credential-card"><div className="skill-icon"><GraduationCap size={20} aria-hidden="true"/></div><h3>M.Tech · Computer Science & Engineering</h3><p>Guru Nanak Dev University, Amritsar</p><span className="credential-detail">2020 · CGPA 8.1 / 10</span></article>
          <article className="credential-card"><div className="skill-icon"><GraduationCap size={20} aria-hidden="true"/></div><h3>B.Tech · Computer Science & Engineering</h3><p>D.A.V. Institute of Engineering & Technology, Jalandhar</p><span className="credential-detail">80%</span></article>
        </div>
        <div className="credential-grid">
          <article className="credential-card"><div className="skill-icon"><Code2 size={20} aria-hidden="true"/></div><h3>Certifications & achievements</h3><ul className="credential-list">{certifications.map((item) => <li key={typeof item === 'string' ? item : item.label}>{typeof item === 'string' ? item : <a href={item.href} target="_blank" rel="noreferrer">{item.label} <ExternalLink size={13} aria-hidden="true"/></a>}</li>)}</ul></article>
          <article className="credential-card" id="recognition"><div className="skill-icon"><Award size={20} aria-hidden="true"/></div><h3>Awards & recognition</h3><ul className="credential-list">{recognitions.map((item) => <li key={item}>{item}</li>)}</ul></article>
        </div>
      </section>

      <section className="section-wrap resume-band" id="resume">
        <div className="resume-icon"><Download size={24} aria-hidden="true"/></div>
        <div><div className="section-kicker">06 / RESUME</div><h2>Want the full <span className="muted-heading">story?</span></h2><p>Download my resume for a complete overview of my experience, skills, and education.</p></div>
        <a className="button button-primary" href="/resume.pdf" download>Download resume <Download size={16} aria-hidden="true"/></a>
      </section>

      <section className="section-wrap section contact-section" id="contact">
        <div className="section-kicker">07 / CONTACT</div>
        <h2>Let’s build something<br/><span className="gradient-text">that matters.</span></h2>
        <p className="contact-copy">For backend engineering opportunities or collaboration, reach out by email or phone.</p>
        <div className="contact-links">
          <a href="mailto:jaskarns22@gmail.com"><Mail size={18} aria-hidden="true"/> jaskarns22@gmail.com <ArrowUpRight size={15} aria-hidden="true"/></a>
          <a href="tel:+917888534191"><Phone size={18} aria-hidden="true"/> +91 78885 34191 <ArrowUpRight size={15} aria-hidden="true"/></a>
          <a href="https://www.linkedin.com/in/jaskarn-singh-b8463a245/" target="_blank" rel="noreferrer"><Linkedin size={18} aria-hidden="true"/> LinkedIn <ArrowUpRight size={15} aria-hidden="true"/></a>
          <a href="https://leetcode.com/u/jaskarn_singh/" target="_blank" rel="noreferrer"><Code2 size={18} aria-hidden="true"/> LeetCode <ArrowUpRight size={15} aria-hidden="true"/></a>
          <a href="https://www.geeksforgeeks.org/profile/jaskarw045" target="_blank" rel="noreferrer"><GraduationCap size={18} aria-hidden="true"/> GeeksforGeeks <ArrowUpRight size={15} aria-hidden="true"/></a>
        </div>
        <p className="contact-note">Chandigarh / Gurgaon</p>
      </section>
    </main>

    <dialog
      ref={photoDialogRef}
      className="photo-dialog"
      aria-label="Jaskarn Singh profile photo"
      onClose={() => setPhotoOpen(false)}
      onClick={(event) => {
        if (event.target === photoDialogRef.current) photoDialogRef.current.close();
      }}
    >
      <button className="photo-dialog-close" type="button" aria-label="Close photo" onClick={() => photoDialogRef.current?.close()}>
        <X size={20} aria-hidden="true" />
      </button>
      <div className="photo-dialog-crop">
        <img src="/jaskarn-singh.jpg" alt="Jaskarn Singh in a suit and red turban." />
      </div>
    </dialog>

    <footer className="footer">
      <div className="brand">
        <button className="brand-mark" type="button" aria-label="Enlarge profile photo" onClick={() => setPhotoOpen(true)}>
          <img className="brand-avatar" src="/jaskarn-singh.jpg" alt="" />
        </button>
        <a className="brand-name" href="#home">Jaskarn Singh</a>
      </div>
      <span>© {new Date().getFullYear()} Jaskarn Singh. Built with React.</span>
      <a href="#home">Back to top ↑</a>
    </footer>
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
