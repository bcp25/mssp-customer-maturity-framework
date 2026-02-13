const { useState, useEffect, useRef } = React;

// Utility: Intersection Observer Hook for scroll animations
const useInView = (options = {}) => {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
      }
    }, { threshold: 0.1, ...options });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return [ref, isInView];
};

// Navigation Component
const Navigation = ({ activeSection, setActiveSection }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Framework' },
    { id: 'problem', label: 'Problem' },
    { id: 'dual-engine', label: 'Solution' },
    { id: 'implementation', label: 'Implementation' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <nav className={`navigation ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="nav-brand">
          <span className="brand-mono">MSSP</span>
          <span className="brand-text">Customer Maturity</span>
        </div>
        <ul className="nav-links">
          {navItems.map(item => (
            <li key={item.id}>
              <a 
                href={`#${item.id}`}
                className={activeSection === item.id ? 'active' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                  setActiveSection(item.id);
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

// Hero Section
const HeroSection = () => {
  const [ref, isInView] = useInView();

  return (
    <section id="hero" className="hero-section" ref={ref}>
      <div className={`hero-content ${isInView ? 'visible' : ''}`}>
        <div className="hero-tag">Industry Framework</div>
        <h1 className="hero-title">
          MSSP Customer<br />
          <span className="highlight">Maturity Framework</span>
        </h1>
        <p className="hero-subtitle">
          Bridging the gap between deterministic contracts and non-deterministic cybersecurity threats
        </p>
        <div className="hero-metrics">
          <div className="metric">
            <div className="metric-value">60-80%</div>
            <div className="metric-label">SIEM Cost Reduction</div>
          </div>
          <div className="metric">
            <div className="metric-value">5 Phases</div>
            <div className="metric-label">Maturity Progression</div>
          </div>
          <div className="metric">
            <div className="metric-value">SLO-Based</div>
            <div className="metric-label">Service Delivery</div>
          </div>
        </div>
        <a href="#problem" className="cta-button">Explore Framework</a>
      </div>
      <div className="hero-visual">
        <div className="framework-diagram-mini">
          <div className="engine-box-mini growth">
            <span>Growth Engine</span>
            <small>6-8 weeks</small>
          </div>
          <div className="arrow-mini">→</div>
          <div className="engine-box-mini fulfilment">
            <span>Fulfilment Engine</span>
            <small>12+ months</small>
          </div>
        </div>
      </div>
    </section>
  );
};

// Problem Statement Section
const ProblemSection = () => {
  const [ref, isInView] = useInView();

  return (
    <section id="problem" className="problem-section" ref={ref}>
      <div className={`section-content ${isInView ? 'visible' : ''}`}>
        <h2 className="section-title">The MSSP Industry Challenge</h2>
        <div className="scqr-pyramid">
          <div className="pyramid-level situation">
            <div className="level-content">
              <strong>SITUATION</strong>
              <p>MSSP Market Growth</p>
            </div>
          </div>
          <div className="pyramid-level complication">
            <div className="level-content">
              <strong>COMPLICATION</strong>
              <p>Deterministic Contracts for Non-Deterministic Problems</p>
            </div>
          </div>
          <div className="pyramid-level question">
            <div className="level-content">
              <strong>QUESTION</strong>
              <p>How Can MSSPs Transform Service Delivery?</p>
            </div>
          </div>
          <div className="pyramid-level resolution">
            <div className="level-content">
              <strong>RESOLUTION</strong>
              <p>Dual-Engine Customer Maturity Framework with SLO-Based Delivery</p>
            </div>
          </div>
        </div>
        <div className="problem-details">
          <div className="detail-card">
            <h3>The Fundamental Mismatch</h3>
            <p>Traditional cybersecurity contracts promise deterministic outcomes for inherently non-deterministic problems. SOCs cannot guarantee 15-minute detection times when threats vary from commodity malware to sophisticated APTs.</p>
          </div>
          <div className="detail-card">
            <h3>Operational Reality</h3>
            <p>Incident complexity varies dramatically based on threat actor sophistication and environmental factors. Customer environments often lack the monitoring maturity required for effective SOC service delivery.</p>
          </div>
          <div className="detail-card">
            <h3>Business Impact</h3>
            <p>SLA-based contracts expose MSSPs to financial penalties for variables outside their control, creating unsustainable business models and misaligned customer expectations.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

// Dual Engine Section
const DualEngineSection = () => {
  const [ref, isInView] = useInView();
  const [activeEngine, setActiveEngine] = useState('growth');

  const growthPhases = [
    {
      phase: 'Discovery & Engagement',
      duration: 'Weeks 1-3',
      description: 'Customer profiling, stakeholder discovery, and controls assessment',
      deliverables: ['Business model analysis', 'Stakeholder mapping', 'Gap analysis']
    },
    {
      phase: 'Roadmap Design',
      duration: 'Weeks 3-5',
      description: 'Outcome prioritization and success approach design',
      deliverables: ['Risk priorities', 'CSM engagement', 'Success roadmap']
    },
    {
      phase: 'Roadmap Execution',
      duration: 'Weeks 5-8',
      description: 'Contract finalization with realistic SLOs',
      deliverables: ['Signed contract', 'Baseline established', 'Stakeholder alignment']
    }
  ];

  const fulfilmentPhases = [
    {
      phase: 'Phase 1: Foundation',
      duration: 'Months 1-3',
      description: 'Minimum Viable Monitoring for priority assets',
      deliverables: ['Critical infrastructure logs', 'Basic detection rules', 'Level 1 exit']
    },
    {
      phase: 'Phase 2: Detection Engineering',
      duration: 'Months 4-6',
      description: 'Smart correlation and behavioral analytics',
      deliverables: ['MITRE ATT&CK mapping', 'Correlation scenarios', 'Detection quality metrics']
    },
    {
      phase: 'Phase 3: Risk Prioritization',
      duration: 'Months 7-9',
      description: 'Crown jewel analysis and threat intelligence',
      deliverables: ['Asset criticality scores', 'TI integration', 'Level 2 consolidation']
    },
    {
      phase: 'Phase 4: SIEM Configuration',
      duration: 'Months 10-12',
      description: 'Cost optimization through intelligent filtering',
      deliverables: ['60-80% cost reduction', 'Optimized architecture', 'Level 2 achievement']
    },
    {
      phase: 'Phase 5: Operational Maturity',
      duration: 'Months 12+',
      description: 'PDCA continuous improvement cycles',
      deliverables: ['Mature processes', 'Proactive hunting', 'Level 3 progression']
    }
  ];

  const phases = activeEngine === 'growth' ? growthPhases : fulfilmentPhases;

  return (
    <section id="dual-engine" className="dual-engine-section" ref={ref}>
      <div className={`section-content ${isInView ? 'visible' : ''}`}>
        <h2 className="section-title">Dual-Engine Architecture</h2>
        <p className="section-intro">
          A systematic approach combining strategic customer development with technical implementation
        </p>
        
        <div className="engine-selector">
          <button 
            className={`engine-btn ${activeEngine === 'growth' ? 'active' : ''}`}
            onClick={() => setActiveEngine('growth')}
          >
            <span className="engine-name">Growth Engine</span>
            <span className="engine-duration">6-8 Weeks</span>
            <span className="engine-goal">Prospect → Qualified Customer</span>
          </button>
          <button 
            className={`engine-btn ${activeEngine === 'fulfilment' ? 'active' : ''}`}
            onClick={() => setActiveEngine('fulfilment')}
          >
            <span className="engine-name">Fulfilment Engine</span>
            <span className="engine-duration">12+ Months</span>
            <span className="engine-goal">Customer → Mature Partner</span>
          </button>
        </div>

        <div className="phases-container">
          {phases.map((item, index) => (
            <div key={index} className="phase-card" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="phase-header">
                <div className="phase-number">{index + 1}</div>
                <div className="phase-info">
                  <h3>{item.phase}</h3>
                  <span className="phase-duration">{item.duration}</span>
                </div>
              </div>
              <p className="phase-description">{item.description}</p>
              <div className="phase-deliverables">
                <strong>Key Deliverables:</strong>
                <ul>
                  {item.deliverables.map((deliverable, i) => (
                    <li key={i}>{deliverable}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Implementation Section
const ImplementationSection = () => {
  const [ref, isInView] = useInView();
  const [expandedStakeholder, setExpandedStakeholder] = useState(null);

  const stakeholders = [
    {
      id: 'sales',
      name: 'Sales',
      icon: '💼',
      value: 'Operational realism positioning over speed-based promises',
      activities: ['Customer profiling', 'Stakeholder discovery', 'Contract finalization']
    },
    {
      id: 'grc',
      name: 'GRC / Advisory',
      icon: '🛡️',
      value: 'Control maturity assessment and framework alignment',
      activities: ['Controls discovery', 'Gap analysis', 'Maturity model selection']
    },
    {
      id: 'solutions',
      name: 'Solutions',
      icon: '⚙️',
      value: 'Scalable architecture design for customer environments',
      activities: ['Risk prioritization', 'Success roadmap', 'Technical planning']
    },
    {
      id: 'csm',
      name: 'Customer Success',
      icon: '🎯',
      value: 'Maturity progression guidance throughout journey',
      activities: ['CSM engagement', 'Milestone tracking', 'Stakeholder communication']
    },
    {
      id: 'soc',
      name: 'SOC Operations',
      icon: '🔍',
      value: 'Operational excellence delivery with proper baselines',
      activities: ['Detection engineering', 'Event analysis', 'PDCA execution']
    }
  ];

  return (
    <section id="implementation" className="implementation-section" ref={ref}>
      <div className={`section-content ${isInView ? 'visible' : ''}`}>
        <h2 className="section-title">Stakeholder Value Alignment</h2>
        <p className="section-intro">
          Each functional area receives targeted value propositions aligned to their responsibilities
        </p>
        
        <div className="stakeholders-grid">
          {stakeholders.map((stakeholder, index) => (
            <div 
              key={stakeholder.id} 
              className={`stakeholder-card ${expandedStakeholder === stakeholder.id ? 'expanded' : ''}`}
              onClick={() => setExpandedStakeholder(expandedStakeholder === stakeholder.id ? null : stakeholder.id)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="stakeholder-icon">{stakeholder.icon}</div>
              <h3>{stakeholder.name}</h3>
              <p className="stakeholder-value">{stakeholder.value}</p>
              {expandedStakeholder === stakeholder.id && (
                <div className="stakeholder-details">
                  <strong>Key Activities:</strong>
                  <ul>
                    {stakeholder.activities.map((activity, i) => (
                      <li key={i}>{activity}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="success-metrics">
          <h3>Critical Success Metrics</h3>
          <div className="metrics-grid">
            <div className="metric-card">
              <div className="metric-icon">📊</div>
              <h4>Detection Quality</h4>
              <p>TPR ≥80%, FPR ≤5% after tuning window</p>
            </div>
            <div className="metric-card">
              <div className="metric-icon">🎯</div>
              <h4>MITRE Coverage</h4>
              <p>≥70% relevant ATT&CK techniques mapped</p>
            </div>
            <div className="metric-card">
              <div className="metric-icon">💰</div>
              <h4>Cost Control</h4>
              <p>≥60% ingestion reduction via intelligent filtering</p>
            </div>
            <div className="metric-card">
              <div className="metric-icon">⏱️</div>
              <h4>Realistic SLOs</h4>
              <p>Critical ACK ≤15min with 4hr status cadence</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// About Section
const AboutSection = () => {
  const [ref, isInView] = useInView();

  return (
    <section id="about" className="about-section" ref={ref}>
      <div className={`section-content ${isInView ? 'visible' : ''}`}>
        <h2 className="section-title">Framework Author</h2>
        
        <div className="about-content">
          <div className="about-text">
            <h3>Bryant Pritchard</h3>
            <p className="about-role">MSSP Solutions Architect | SOC Operations Leader</p>
            
            <p className="about-bio">
              MSSP solutions leader with 15+ years of progressive experience across managed security services, 
              security infrastructure engineering, and customer-facing service delivery. Currently managing 24×7 
              SOC operations for twelve enterprise customers while simultaneously designing service frameworks, 
              leading pre-sales and post-sales engagements, and pioneering customer success methodologies.
            </p>
            
            <div className="about-highlights">
              <div className="highlight-item">
                <strong>Platform Expertise</strong>
                <p>Built 9 SIEM and threat intelligence platforms from scratch including ArcSight ESM, Splunk, Elastic Stack, TheHive, MISP, OpenCTI, Wazuh, and Security Onion</p>
              </div>
              <div className="highlight-item">
                <strong>Operational Leadership</strong>
                <p>Led 24×7 SOC operations managing 24-42 analysts, processing 4,300+ daily security events with 12.5% annual turnover (significantly below industry average)</p>
              </div>
              <div className="highlight-item">
                <strong>Framework Innovation</strong>
                <p>Designed proprietary MSSP Customer Maturity Framework addressing the fundamental industry challenge of deterministic contracts for non-deterministic cybersecurity problems</p>
              </div>
            </div>

            <div className="credentials">
              <h4>Key Competencies</h4>
              <div className="competencies-tags">
                <span>MSSP Solution Architecture</span>
                <span>Pre-Sales Technical Consulting</span>
                <span>SOC Operations Management</span>
                <span>SIEM/SOAR/XDR Engineering</span>
                <span>Detection Engineering</span>
                <span>MITRE ATT&CK</span>
                <span>Service Framework Design</span>
                <span>Customer Success Management</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Contact Section
const ContactSection = () => {
  const [ref, isInView] = useInView();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('bryant.pritchard@outlook.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="contact-section" ref={ref}>
      <div className={`section-content ${isInView ? 'visible' : ''}`}>
        <h2 className="section-title">Framework Inquiries</h2>
        <p className="contact-intro">
          Interested in implementing this framework at your MSSP or discussing the approach?
        </p>
        
        <div className="contact-box">
          <div className="contact-method">
            <div className="contact-icon">✉️</div>
            <div className="contact-details">
              <h3>Email Contact</h3>
              <a href="mailto:bryant.pritchard@outlook.com" className="email-link">
                bryant.pritchard@outlook.com
              </a>
              <button className="copy-button" onClick={handleCopyEmail}>
                {copied ? '✓ Copied!' : 'Copy Address'}
              </button>
              <p className="contact-note">Click to email, or copy address for manual inquiry</p>
            </div>
          </div>
        </div>

        <div className="framework-note">
          <p>
            This framework is vendor-agnostic and designed for MSSP adoption. 
            All content represents independent research and industry best practices.
          </p>
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <div className="brand">MSSP Customer Maturity Framework</div>
          <p>Bridging deterministic contracts with non-deterministic security realities</p>
        </div>
        <div className="footer-info">
          <p>© {new Date().getFullYear()} Bryant Pritchard</p>
          <p className="footer-note">Framework available for MSSP implementation</p>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
const App = () => {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'problem', 'dual-engine', 'implementation', 'about', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const sectionId of sections) {
        const section = document.getElementById(sectionId);
        if (section) {
          const { offsetTop, offsetHeight } = section;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      <main>
        <HeroSection />
        <ProblemSection />
        <DualEngineSection />
        <ImplementationSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

// Render
ReactDOM.render(<App />, document.getElementById('root'));
