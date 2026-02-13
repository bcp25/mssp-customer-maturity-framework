# MSSP Customer Maturity Framework

A professional website showcasing the MSSP Customer Maturity Framework - a systematic approach to bridging the gap between deterministic contracts and non-deterministic cybersecurity threats.

## Overview

This framework addresses the fundamental industry challenge facing Managed Security Service Providers (MSSPs): traditional cybersecurity contracts promise deterministic outcomes for inherently non-deterministic problems. The dual-engine architecture provides a structured path from prospect to mature security partner.

## Framework Components

### Growth Engine (6-8 Weeks)
Transforms prospects into qualified customers with realistic expectations through:
- **Discovery & Engagement**: Customer profiling, stakeholder discovery, controls assessment
- **Roadmap Design**: Outcome prioritization, CSM engagement, success approach design
- **Roadmap Execution**: Contract finalization with realistic SLOs

### Fulfilment Engine (12+ Months)
Develops customers into mature, effectively monitorable organizations through:
- **Phase 1: Foundation** - Minimum Viable Monitoring
- **Phase 2: Detection Engineering** - Smart correlation and behavioral analytics
- **Phase 3: Risk Prioritization** - Crown jewel analysis and threat intelligence
- **Phase 4: SIEM Configuration** - Cost optimization through intelligent filtering
- **Phase 5: Operational Maturity** - PDCA continuous improvement

## Key Features

- **60-80% SIEM Cost Reduction** - Through intelligent log filtering and source prioritization
- **SLO-Based Service Delivery** - Realistic service level objectives for dynamic cybersecurity
- **Stakeholder Alignment** - Targeted value propositions for Sales, GRC, Solutions, CSM, and SOC
- **Maturity Progression** - Structured advancement through defined security maturity levels

## Technology Stack

- **Frontend**: React 18 (vanilla, no build process)
- **Styling**: Custom CSS with IBM Plex Sans and JetBrains Mono fonts
- **Hosting**: Netlify (recommended) or GitHub Pages
- **Security**: RFC 9116 compliant security.txt, comprehensive CSP headers

## Quick Start

### Local Development
```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/mssp-customer-maturity-framework.git
cd mssp-customer-maturity-framework

# Start local server (Python 3)
python3 -m http.server 8000

# Visit http://localhost:8000
```

### Deployment
See [DEPLOYMENT.md](DEPLOYMENT.md) for complete deployment instructions to Netlify.

## Project Structure

```
/
├── index.html          # Main HTML entry point
├── app.jsx             # React application (all components)
├── styles.css          # Complete styling
├── netlify.toml        # Deployment config with security headers
├── .well-known/
│   └── security.txt    # Security contact info (RFC 9116)
├── DEPLOYMENT.md       # Deployment guide
└── README.md           # This file
```

## Security Features

- Content Security Policy (CSP) headers
- X-Frame-Options: DENY (clickjacking protection)
- Strict Transport Security (HSTS with preload)
- X-Content-Type-Options: nosniff
- Privacy-first (no analytics/tracking)
- RFC 9116 compliant security.txt

## Framework Author

**Bryant Pritchard**  
MSSP Solutions Architect | SOC Operations Leader

15+ years of progressive experience across managed security services, security infrastructure engineering, and customer-facing service delivery. Currently managing 24×7 SOC operations for twelve enterprise customers while pioneering customer success methodologies.

**Platform Expertise**: Built 9 SIEM and threat intelligence platforms from scratch including ArcSight ESM, Splunk, Elastic Stack, TheHive, MISP, OpenCTI, Wazuh, and Security Onion.

## Framework Availability

This framework is vendor-agnostic and designed for MSSP adoption. For framework inquiries or implementation discussions, contact:

**Email**: bryant.pritchard@outlook.com

## License

Framework content and website design © 2026 Bryant Pritchard. All rights reserved.

The framework methodology is available for MSSP implementation. Contact for licensing details.

## Acknowledgments

Framework design based on industry best practices including:
- NIST Cybersecurity Framework
- MITRE ATT&CK Framework
- CMMI (Capability Maturity Model Integration)
- C2M2 (Cybersecurity Capability Maturity Model)

---

**Website**: [msspcustomermaturity.com](https://msspcustomermaturity.com)  
**Last Updated**: February 2026  
**Version**: 1.0
