// Two groups:
//  • ownProjects     — projects Arpita built herself; shown as showcase rows with a screenshot gallery.
//                      Screenshots live in /public/projects/<slug>/ (1440×900 WebP).
//  • companyProjects — production systems built at Kevision Systems; client code, no public screenshots.
const shot = (slug, file, caption) => ({ src: `/projects/${slug}/${file}`, caption });

export const ownProjects = [
  {
    name: 'Industrial WebSCADA — 3D Plant View, 21 CFR Part 11',
    tag: 'WebSCADA',
    description:
      'Web SCADA for pharma and packaging plants, built for 21 CFR Part 11 compliance: live machine data, recipe approvals and a complete audit trail in one secure web application.',
    highlights: [
      'Interactive 3D plant view: every production line and machine with live status',
      'Live dashboard for 24 machines: connection, alarms and configured tags',
      'Reads live PLC data over OPC-UA / Modbus into the database',
      'Recipe review and approval workflow with electronic signatures',
      'Full audit trail of every change (who, what, when, why); users, groups, access rights and security policy',
      'Batch, alarm and recipe reports; touch-panel friendly UI',
    ],
    stack: ['Angular', 'TypeScript', 'Python', 'FastAPI', 'OPC-UA', 'Modbus', '21 CFR Part 11'],
    // TODO: add github: 'https://github.com/aarppitta/webscada' once the repo is public
    screenshots: [
      shot('webscada', 'plant-view-line.webp', '3D plant view — one production line with live machine status'),
      shot('webscada', 'plant-dashboard.webp', 'Plant dashboard — live status, alarms and tags for every registered machine'),
      shot('webscada', 'recipe-approval.webp', 'Recipes — versioned review and approval workflow'),
      shot('webscada', 'plant-view-factory.webp', '3D plant view — whole factory floor across four production lines'),
    ],
  },
  {
    name: 'MATE-link SCADA — Tablet Press Monitoring',
    tag: 'SCADA',
    description:
      'SCADA application for a pharmaceutical tablet press machine, designed for operators on the production floor.',
    highlights: [
      'Interactive 3D machine mimic: rotate, zoom and tap any part to see its live values',
      'Auto, Manual and Test run modes with live turret speed, compaction force control, feeder and punch parameters',
      'Batch production tracking: good / rejected / sampled tablets and batch progress in real time',
      'Safety interlocks and guided procedures (turret change-over) that block machine start until preconditions are met',
      'Alarms, diagnosis, graphs and reports, audit trail and electronic records (21 CFR Part 11)',
      'Role-based login, on-screen keyboard, dark mode and full-screen kiosk mode',
    ],
    stack: ['Angular', 'TypeScript', 'Python', 'FastAPI', 'Modbus', 'SCADA'],
    // TODO: add github: 'https://github.com/aarppitta/Mate-link-Scada' once the repo is public
    screenshots: [
      shot('mate-link-scada', 'machine-mimic.webp', '3D machine mimic with live parameters, production and interlock status'),
      shot('mate-link-scada', 'auto-run.webp', 'Auto Run — compaction force control, turret speed and tablet output'),
      shot('mate-link-scada', 'interlocks.webp', 'Turret change-over — guided procedure with safety preconditions'),
    ],
  },
  {
    name: 'AutoNXT OEE — Production Efficiency Dashboard',
    tag: 'Industrial Analytics',
    description:
      'Live OEE (Overall Equipment Effectiveness) platform for pharma packaging lines: every machine, every shift, one clear OEE number.',
    highlights: [
      'Live dashboard of all machines: OEE gauge plus availability, performance and quality, running status and pass / fail counts',
      'Machine-wise and batch-wise analytics, filterable by machine type and line',
      'Production report in 5-minute intervals per machine, product and batch, with downtime filter, print and PDF export',
      'Audit report of every user action and login for regulated manufacturing',
      'Machine registration, user management with security policy, OEE configuration, backup and restore',
    ],
    stack: ['Angular', 'TypeScript', 'Python', 'FastAPI', 'Data Visualization'],
    // TODO: add github: 'https://github.com/aarppitta/OEE' once the repo is public
    screenshots: [
      shot('autonxt-oee', 'live-oee.webp', 'Live OEE dashboard — availability, quality and performance per machine'),
      shot('autonxt-oee', 'production-report.webp', 'Production report — 5-minute intervals per machine, product and batch'),
    ],
  },
  {
    name: 'Job Application — Job Search & Application Tracker',
    tag: 'Full Stack',
    description:
      'Web app that collects software jobs from 75+ company career sites and recruiter job pages, removes duplicates and hides closed jobs.',
    highlights: [
      'Scores each job against the CV and shows missing skills',
      'Tracks applications, interviews and follow-ups',
      'Creates a CV and cover letters, and fills company application forms automatically (Playwright)',
      'LLM features (Anthropic API): structured job-description extraction and company research with verified sources',
      'Live on Vercel with a Supabase PostgreSQL database',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL (Supabase)', 'React', 'TypeScript', 'Playwright', 'LLM (Anthropic API)'],
    github: 'https://github.com/aarppitta/Job-Application',
    screenshots: [
      shot('job-application', 'jobs-match-scores.webp', 'Jobs list — every job scored against the CV, with filters and sponsorship status'),
    ],
  },
];

export const companyProjects = [
  {
    name: 'L2 LineSync — WebSCADA System',
    tag: 'Production System',
    description:
      'L2 process-monitoring platform that acquires real-time data from the L1 server and shows live machine status, alarms and process values across production lines. Recipe management, multi-tier RBAC, machine configuration, database backup/restore, and 21 CFR Part 11 digital signatures with a tamper-evident audit trail. The FastAPI backend ships as a PyInstaller executable running as an NSSM Windows service.',
    stack: ['Angular', 'FastAPI', 'Python', 'MySQL', 'PyInstaller', 'NSSM', '21 CFR Part 11'],
  },
  {
    name: 'OPC Server — Custom Industrial Data Gateway',
    tag: 'Production System',
    description:
      'Custom Python OPC server built from scratch as an open-source alternative to Kepware, at zero licensing cost. A pluggable, protocol-agnostic driver architecture ships four production drivers (Modbus TCP/RTU, FINS Serial, FINS Ethernet, OPC-UA) and persists live PLC data into a normalised MySQL schema for historical analysis, trends and alarm logging.',
    stack: ['Python', 'Django', 'MySQL', 'OPC-UA', 'Modbus TCP/RTU', 'FINS Serial', 'FINS Ethernet'],
  },
  {
    name: 'Pulse Connect — OPC-UA Tag Browser & Config Generator',
    tag: 'Industrial Tooling',
    description:
      'Connects to an OPC-UA server, browses the tag namespace and lets engineers classify tags as Process or Alarm tags through a guided UI, then generates the config.ini consumed by data-logging services. Non-specialist engineers can configure data logging end to end, reducing commissioning time for new machines.',
    stack: ['Python', 'OPC-UA (asyncua)', 'Angular', 'FastAPI', 'MySQL'],
  },
  {
    name: 'Compression Machine Interface — Angular SCADA',
    tag: 'SCADA',
    description:
      'Real-time operator screens for compression machines: machine status, process values, operator controls and parameter configuration. Defined the data interface contract with the LabVIEW backend layer for fast, reliable real-time data exchange. Leading a junior developer on architecture, code review, testing and delivery.',
    stack: ['Angular', 'TypeScript', 'LabVIEW Connectivity', 'SCADA'],
  },
  {
    name: 'Pharma Processing Machine — Configuration Tool',
    tag: 'Pharma Manufacturing',
    description:
      'Python utility that generates validated config.ini files for pharma processing machines (IP addresses, database settings and trigger bits), eliminating manual INI editing errors. Deployed in a regulated pharma manufacturing environment ahead of production runs.',
    stack: ['Python', 'config.ini', 'Industrial Protocols'],
  },
];
