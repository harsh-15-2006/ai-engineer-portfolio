// Single source of truth for all portfolio content.
// Every claim here was checked against a source on 10 Dec 2026; the source is named in a comment.
// `needsConfirmation` notes appear only in local development (npm run dev), never on the live site.

import type { Achievement, Experience, Project, SkillGroup } from "./portfolio-types";

export const siteUrl = "https://ai-engineer-portfolio-five.vercel.app";

// Link-preview thumbnail (LinkedIn, WhatsApp, X). A static JPEG (~80 KB) so every app shows it.
// Its highlights match `achievements` below; regenerate it if those change.
export const ogImage = {
  url: "/images/og-thumbnail.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Harshini A — B.Tech AI & Data Science, Coimbatore Institute of Technology. Software engineering portfolio.",
};

export const profile = {
  name: "Harshini A",
  headline: "AI & Data Science Undergraduate · Applied AI · Software Engineering",
  heroSummary:
    "I am a third-year B.Tech student in Artificial Intelligence and Data Science at Coimbatore Institute of Technology. I learn by building: backend services in FastAPI, React front ends, optimisation and data pipelines, and IoT prototypes, mostly at hackathons and in internships.",
  openTo: "Open to software engineering and AI/ML internships",
  location: "Tamil Nadu, India",
  email: "harshinicat15@gmail.com",
  // Source: GitHub profile, HTTP 200 checked 10 Dec 2026.
  github: "https://github.com/harsh-15-2006",
  // Source: GitHub profile README and Harshini_Resume_SDE.pdf. A second URL
  // (linkedin.com/in/harshini-a-tech/) appears in harshini-resume.pdf — confirm which one is current.
  linkedin: "https://www.linkedin.com/in/harshini-a-3102bb326" as string | null,
  // Source: Downloads\Harshini_Resume_SDE.pdf (copied unchanged). It contains a phone number.
  resume: { href: "/resume/Harshini_A_Resume.pdf", label: "Resume (PDF, 1 page)", updated: "December 2026" } as
    | { href: string; label: string; updated: string }
    | null,
  // Source: Downloads\harshini.jpeg (chosen by Harshini), cropped to 4:5 and compressed.
  photo: { src: "/images/harshini-profile.jpg", available: true },
};

export const about = {
  paragraphs: [
    "I am Harshini, a B.Tech student in Artificial Intelligence and Data Science at Coimbatore Institute of Technology (2024–2028). My coursework so far covers data structures, DBMS, Python programming, probability and statistics, and an introduction to machine learning.",
    "Most of what I know beyond the classroom comes from building things under deadlines. At hackathons I have worked on a budget-constrained carbon-reduction planner using Google OR-Tools, a coastal risk dashboard in React and FastAPI, and a secure data-wiping concept for e-waste recycling. I am also one of eight co-inventors on a published Indian patent application for a LoRa-based mining safety helmet.",
    "My strongest languages are Java and Python. I work with FastAPI on the backend, React on the front end, PostgreSQL and SQLite for data, and Git for everything. I have also used Flutter, Docker, Arduino and Figma in project and internship work.",
    "I am looking for internships in software engineering, backend development or applied AI/ML, where I can work on real codebases and learn from experienced engineers.",
  ],
  facts: [
    { label: "Degree", value: "B.Tech, AI & Data Science" },
    { label: "College", value: "Coimbatore Institute of Technology" },
    { label: "Batch", value: "2024 – 2028" },
    { label: "Based in", value: "Tamil Nadu, India" },
  ],
};

export const projects: Project[] = [
  {
    // Sources: github.com/harsh-15-2006/jarvis-carbon-intelligence README and code (local copy D:\KPR_Hackthon-),
    // KPR on-duty letter (Downloads\HackathonLetter.pdf), resume achievements, live demo HTTP 200 on 10 Dec 2026.
    slug: "jarvis-carbon-intelligence",
    badge: "Top 10",
    title: "J.A.R.V.I.S. — Carbon Intelligence & Reduction Optimization",
    category: "Optimisation · Full stack · Sustainability",
    context: ["Hackathon prototype", "Team project"],
    status: "Completed prototype",
    when: "KPR hackathon, 18–19 Sep 2026",
    recognition: "Top 10 with Special Mention, KPR Hackathon",
    summary:
      "A web platform that turns a factory's emission data into a reduction plan that fits a fixed budget. Google OR-Tools CP-SAT chooses which reduction actions to fund; a language model only explains the result.",
    problem:
      "Companies can calculate their total emissions, but that number alone does not tell them which reduction projects to fund when the budget is limited. Problem statement SU-04 (Sustainability) asked for a system that goes from measurement to a reduction decision.",
    objective:
      "Measure emissions per operational source, find the hotspots, and choose the set of reduction actions that gives the largest CO₂e reduction without exceeding a given budget.",
    role: [
      "Built as Team Fourtitude (four students from CIT) during a 24-hour hackathon at KPR Institute of Engineering and Technology.",
      "The public repository is on my GitHub account and I made its commits.",
    ],
    architecture: [
      "React 19 + TypeScript (Vite) front end with Recharts dashboards.",
      "FastAPI back end in Python, with SQLAlchemy over Supabase PostgreSQL and a SQLite fallback when Postgres is unreachable.",
      "Emissions are calculated through the Climatiq API; grid carbon intensity comes from Electricity Maps.",
      "An optimisation service formulates the action selection as a bounded knapsack and solves it with OR-Tools CP-SAT.",
      "Gemini is called only to explain the optimiser's result in plain language; the optimiser's output is authoritative.",
    ],
    implementation: [
      "Six deterministic data-trust checks screen uploaded operational data before any calculation.",
      "Hotspot analysis ranks emission sources so the dashboard shows where emissions come from.",
      "The solver runs with a single worker and a fixed random seed so the same input always gives the same plan.",
      "What-if analysis and re-optimisation let a user change the budget or actions and compare plans.",
      "CSV and HTML reports, JWT authentication with bcrypt-hashed passwords, multi-tenant data, and an admin console.",
      "Fault tolerance around external APIs: retries with backoff, a circuit breaker, and Gemini model fallback on 429/503 errors.",
    ],
    technologies: [
      { name: "OR-Tools CP-SAT", usage: "Solves the budget-constrained selection of reduction actions as a bounded knapsack." },
      { name: "FastAPI", usage: "REST API for data upload, calculation, optimisation, reports and authentication." },
      { name: "React + TypeScript", usage: "Dashboard, hotspot charts, optimisation and what-if screens." },
      { name: "PostgreSQL (Supabase)", usage: "Multi-tenant storage through SQLAlchemy, with schema migrations." },
      { name: "Climatiq API", usage: "Emission factors and CO₂e calculation per activity." },
      { name: "Gemini", usage: "Plain-language explanation of the plan; never makes the decision." },
    ],
    decisions: [
      "Used an exact solver instead of an LLM or a heuristic to make the funding decision, so the plan is reproducible and can be checked.",
      "Rounded costs up and reductions down before optimising, so rounding can never make a plan overspend the budget.",
      "Kept the language model out of the decision path; it only explains a result the solver has already produced.",
    ],
    challenges: [
      {
        challenge: "Supabase's direct database connection is IPv6-only, which the deployment network could not reach.",
        solution: "Connected through Supabase's session pooler, and added a SQLite fallback so the app still starts without Postgres.",
      },
      {
        challenge: "External APIs (Gemini, emission data) can rate-limit or fail during a live demo.",
        solution: "Added retries with backoff, a circuit breaker and model fallback so one failing service does not stop the app.",
      },
    ],
    outcomes: [
      "Selected in the Top 10 with a Special Mention at the KPR hackathon.",
      "On the project's demo data, the optimiser's plan was checked against an exhaustive search of all 1,024 possible action subsets.",
      "A live demo is deployed on Render.",
    ],
    notYetImplemented: [
      "Action costs and reduction values are demo assumptions, not measured data.",
      "The original stage-1 tests predate authentication and need updating.",
      "Team invites, password reset and scheduled recalculation are not built.",
    ],
    learned: [
      "How to formulate a real decision problem as a constraint-optimisation model.",
      "Designing a backend that degrades gracefully when external services fail.",
      "Keeping AI output separate from decisions that need to be explainable and repeatable.",
    ],
    future: [
      "Replace demo action costs with measured data from a real facility.",
      "Update the test suite for authenticated endpoints and run it in CI.",
    ],
    images: [
      { src: "/images/projects/carbon-dashboard.jpg", alt: "J.A.R.V.I.S. dashboard showing emissions by source" },
      { src: "/images/projects/carbon-optimization.jpg", alt: "Optimisation screen listing the funded reduction actions within the budget" },
      { src: "/images/projects/carbon-architecture.jpg", alt: "System architecture diagram of the platform" },
    ],
    repo: "https://github.com/harsh-15-2006/jarvis-carbon-intelligence",
    demo: "https://carbon-intelligence-ui.onrender.com",
    needsConfirmation: [
      "Which parts did you personally build (backend, optimiser, frontend, deployment)? Add them to `role`.",
      "Cash prize: add the amount to `recognition` if you want it shown, and link a certificate if you have one.",
      "The live demo currently runs on the SQLite fallback (Supabase tenant not found), so demo data may not persist.",
    ],
    featured: true,
  },
  {
    // Sources: Downloads\mine_sense\Patent 2_2026.pdf (Patent Office Journal 01/2026, p. 2705), helmet.png.
    slug: "mine-sense",
    badge: "Patent app.",
    title: "Mine Sense — Smart Safety Helmet for Underground Mining",
    category: "IoT · Embedded systems · Worker safety",
    context: ["Academic project", "Team project"],
    status: "Completed prototype",
    when: "Patent application filed 18 Dec 2025",
    recognition: "Published Indian patent application No. 202541128418 A (co-inventor)",
    summary:
      "A helmet prototype with gas, temperature, motion and touch sensors that sends alerts over LoRa radio, so a miner's condition can be monitored underground where there is no internet.",
    problem:
      "Underground mines have toxic gases, heat and the risk of falls, and mobile networks usually do not reach the work area. Supervisors need to know when a worker is in danger even without connectivity.",
    objective:
      "Build a wearable that monitors the worker's environment and physical state and sends readings and emergency alerts over long-range radio without relying on the internet.",
    role: [
      "Team project at Coimbatore Institute of Technology. I am one of eight inventors named on the published patent application (applicant: CIT).",
    ],
    architecture: [
      "Arduino Uno reads all sensors on the helmet.",
      "MQ135 gas sensor (ammonia, carbon monoxide, benzene) and DHT11 temperature/humidity sensor monitor the environment.",
      "MPU6050 accelerometer/gyroscope detects falls; a reed switch detects when the helmet is taken off.",
      "A TTP223 touch sensor lets the worker raise a manual emergency alert.",
      "An SX1278 LoRa module transmits data and alerts over long range without internet connectivity.",
      "Powered by a lithium-ion battery with a TP4056 charging module.",
    ],
    implementation: [
      "A working prototype was built by fitting the sensors, microcontroller and LoRa module onto a standard safety helmet (photo above).",
      "The design is documented in a 28-page patent specification with 10 claims, published in the Patent Office Journal No. 01/2026.",
    ],
    technologies: [
      { name: "Arduino Uno", usage: "Microcontroller that reads the sensors and drives the LoRa radio." },
      { name: "LoRa (SX1278)", usage: "Long-range radio link for readings and alerts without internet." },
      { name: "MQ135, DHT11", usage: "Gas, temperature and humidity monitoring." },
      { name: "MPU6050", usage: "Fall detection from acceleration and rotation." },
    ],
    decisions: [
      "Chose LoRa over Wi-Fi or GSM because underground sites rarely have network coverage and LoRa works over long range at low power.",
      "Combined automatic detection (gas, falls, helmet removal) with a manual touch alert so a worker can call for help even when no threshold is crossed.",
    ],
    challenges: [],
    outcomes: [
      "Patent application No. 202541128418 A filed on 18 Dec 2025 and published on 2 Jan 2026 (Patent Office Journal No. 01/2026). This is a published application, not a granted patent.",
    ],
    learned: [
      "Integrating several sensors on one microcontroller with limited power.",
      "How an invention is written up as patent claims and specification.",
    ],
    future: ["Field testing in a mine-like environment.", "A receiving dashboard for supervisors."],
    images: [{ src: "/images/projects/mine-sense-prototype.jpg", alt: "Mine Sense prototype: a yellow safety helmet with sensors and wiring attached" }],
    needsConfirmation: [
      "What did you personally build (which sensors, LoRa code, testing)? Add it to `role`.",
      "Is the firmware in a repository? If yes, add `repo`.",
      "The old site said this used TensorFlow / Edge AI. The patent abstract mentions no AI, so AI is not claimed. Add it back only if the prototype really runs a model.",
      "Project period: an old resume says Jan–May 2025. Confirm before adding `when`.",
    ],
    featured: true,
  },
  {
    // Sources: github.com/harsh-15-2006/hydro-hub README; resume (Jan–Feb 2026, Third Prize).
    slug: "hydro-hub",
    badge: "3rd Prize",
    title: "Hydro Hub — Coastal Community Risk Dashboard",
    category: "Full stack · Data · Disaster awareness",
    context: ["Hackathon prototype"],
    status: "Completed prototype",
    recognition: "Third Prize, Cryptra Hackathon",
    summary:
      "A dashboard that scores coastal Tamil Nadu villages from 0 to 100 for disaster risk using environmental and settlement data, shown on a map with charts and weather data.",
    problem:
      "Coastal villages face different levels of risk from flooding and storms, but the information needed to compare them is spread across sources and hard for local authorities to read quickly.",
    objective:
      "Bring environmental and settlement data together into one village-level risk score and show it on a map that a non-technical user can understand.",
    role: ["Built for the Cryptra Hackathon. The public repository is on my GitHub account."],
    architecture: [
      "React front end with Tailwind CSS, a Leaflet map and Recharts charts.",
      "FastAPI back end with SQLAlchemy over a SQLite database of village data.",
    ],
    implementation: [
      "Risk score = 0.6 × environmental score + 0.4 × settlement score, scaled to 0–100 per village.",
      "Map view with colour-coded villages and detail charts for each village.",
      "Database setup and verification scripts (init_db.py, verify_db.py).",
    ],
    technologies: [
      { name: "FastAPI", usage: "API that serves village data and computed risk scores." },
      { name: "React + Leaflet", usage: "Interactive map of villages coloured by risk." },
      { name: "Recharts", usage: "Charts of the factors behind each score." },
      { name: "SQLite + SQLAlchemy", usage: "Village and environmental data storage." },
    ],
    decisions: [
      "Used a transparent weighted formula instead of a trained model, because there was no labelled outcome data to train on and the score had to be explainable.",
    ],
    challenges: [],
    outcomes: ["Won Third Prize at the Cryptra Hackathon."],
    notYetImplemented: [
      "The risk score is a weighted formula, not a trained machine-learning model.",
      "The 14-day forecast shown in the app is a simulation placeholder and must not be used for real decisions.",
    ],
    learned: [
      "Building a map-based dashboard end to end with a Python API.",
      "Being explicit about which numbers are computed and which are simulated.",
    ],
    future: ["Replace the simulated forecast with real weather forecast data.", "Validate the weights against historical disaster records."],
    repo: "https://github.com/harsh-15-2006/hydro-hub",
    needsConfirmation: [
      "Team or solo? Name your part of the work in `role`.",
      "Event date of Cryptra (resume says the project ran Jan–Feb 2026).",
    ],
    featured: true,
  },
  {
    // Sources: C:\SATHYA\CHAINAIM3003\mcp-server\HybridAI README, docs/KNOWN_LIMITATIONS.md (27 Nov 2026).
    slug: "hybridcart-ai",
    badge: "In progress",
    title: "HybridCart AI — Privacy-First Shopping Assistant",
    category: "Applied AI · Web · Firebase",
    context: ["Hackathon prototype", "Work in progress"],
    status: "Work in progress",
    when: "#BuildHybridAI 2026, Nov 2026",
    summary:
      "A demo electronics store that routes each AI feature either to the on-device model in Chrome or to cloud Gemini through Firebase AI Logic, depending on whether the request involves personal data.",
    problem:
      "Shopping assistants usually send everything a customer types to a cloud model, including personal details that do not need to leave the device.",
    objective:
      "Explore a hybrid design where private requests are answered by an on-device model and only non-personal requests go to the cloud, with the user's consent recorded.",
    role: [
      "Built for the #BuildHybridAI 2026 hackathon from our team's specification and architecture document; the code was written with an AI coding assistant (Claude Code), as the repository states.",
    ],
    architecture: [
      "React + TypeScript single-page app built with Vite.",
      "Firebase AI Logic chooses between Chrome's built-in on-device model and cloud Gemini per feature, based on a privacy policy in code.",
      "Firestore stores products, orders, returns and support requests, protected by Security Rules; App Check guards the backend.",
    ],
    implementation: [
      "Orders with a stock transaction, returns, support requests and review moderation on Firestore.",
      "Per-feature AI routing with recorded consent.",
      "Unit tests for the AI routing and store logic, and emulator tests for the Firestore Security Rules.",
    ],
    technologies: [
      { name: "Firebase AI Logic", usage: "Hybrid routing between on-device and cloud models." },
      { name: "Firestore", usage: "Store data, protected by Security Rules." },
      { name: "React + TypeScript", usage: "Storefront and admin screens." },
      { name: "Vitest", usage: "Unit and Security Rules tests." },
    ],
    decisions: [
      "Made the privacy routing an explicit, testable policy in code rather than a decision inside a prompt.",
    ],
    challenges: [
      {
        challenge: "Chrome's on-device model would not download on a laptop with little free space on the system drive.",
        solution: "Found from Chrome's debug log that it checks free space on the TEMP drive, and pointed TEMP to another drive.",
      },
    ],
    outcomes: [
      "Seen working on a laptop: cloud spec explanation, and on-device product comparison and fit check.",
    ],
    notYetImplemented: [
      "Photo match is not implemented.",
      "Payment, refunds and courier tracking are simulated; the catalogue, prices and reviews are fictional.",
      "Offline use, order help, review summary and smart search are not yet verified on a real deployment.",
      "Not deployed publicly yet.",
    ],
    learned: [
      "How on-device and cloud models differ in capability, availability and privacy.",
      "Writing Firestore Security Rules and testing them with the emulator.",
    ],
    future: ["Deploy with Firebase Hosting and production App Check.", "Verify the remaining AI features on real devices."],
    repo: "https://github.com/harsh-15-2006/HybridAI",
    needsConfirmation: [
      "Describe your own part (specification, architecture, testing, presentation) more specifically in `role`.",
      "Hackathon result, if any.",
    ],
    featured: true,
  },
  {
    // Sources: Downloads\ruralhire-fullstack (2) source code and README. No public repository.
    slug: "ruralhire",
    title: "RuralHire — Local Job Matching for Rural Workers",
    category: "Full stack · Geospatial",
    context: [],
    status: "Completed prototype",
    summary:
      "A job platform where rural workers and local companies sign in by phone, companies post jobs, and a location- and skill-based matcher ranks nearby workers and notifies them over WhatsApp or SMS.",
    problem:
      "Workers in rural areas often hear about local jobs only by word of mouth, and small employers have no easy way to find nearby people with the right skills.",
    objective:
      "Match workers to nearby jobs by skill and distance, and reach them through channels they already use, in their own language.",
    role: ["Full-stack project; the code is not published yet."],
    architecture: [
      "React 18 front end with React Router, Leaflet maps and i18next for English, Tamil and Hindi.",
      "Node.js + Express REST API with JWT sessions and rate limiting.",
      "PostgreSQL with the PostGIS extension for location queries.",
      "Twilio for WhatsApp/SMS notifications.",
    ],
    implementation: [
      "Matching uses PostGIS ST_DWithin to find workers within range, then scores each one as 60% skill match + 40% distance score, keeping the top 20 above a threshold.",
      "Workers get a public profile with a QR code that an employer can scan.",
      "Tables for workers, companies, jobs, matches, OTP sessions and notifications.",
    ],
    technologies: [
      { name: "PostGIS", usage: "Distance queries between workers and job locations." },
      { name: "Express", usage: "REST API for authentication, jobs, workers and matches." },
      { name: "React + i18next", usage: "Trilingual interface (English, Tamil, Hindi)." },
      { name: "Twilio", usage: "WhatsApp and SMS alerts when a worker is matched." },
    ],
    decisions: [
      "Used a transparent rule-based score instead of machine learning, since there was no historical hiring data to learn from.",
      "Phone-based login over WhatsApp instead of email, because many target users do not use email.",
    ],
    challenges: [],
    outcomes: [],
    notYetImplemented: [
      "OTP verification is bypassed in development mode.",
      "Photo uploads, geocoding, an admin dashboard, SMS fallback and offline/PWA support are planned but not built.",
      "Not deployed publicly.",
    ],
    learned: ["Spatial queries with PostGIS.", "Designing for users with low connectivity and different languages."],
    future: ["Enforce OTP verification and deploy.", "Add geocoding so workers can enter a village name instead of coordinates."],
    needsConfirmation: [
      "Was this solo, a team or a course project? Set `context` and describe your part in `role`.",
      "Add a repository link if you publish it (check it has no secrets first).",
    ],
    featured: false,
  },
  {
    // Sources: github.com/harsh-15-2006/secure-erase-greenchain (README and code); resume (SIH 2025 Best Presenter).
    slug: "greenchain",
    badge: "Best Presenter",
    title: "GreenChain — Verified Data Wiping for IT Asset Recycling",
    category: "Concept prototype · Security · Sustainability",
    context: ["Hackathon prototype", "Team project"],
    status: "Concept prototype",
    when: "Smart India Hackathon 2025 (SIH25070)",
    recognition: "Best Presenter Recognition, Smart India Hackathon 2025",
    summary:
      "A concept for wiping data from old drives before recycling and issuing a tamper-evident certificate, so organisations can recycle IT assets without data-leak risk. The current code is a small demonstration script.",
    problem:
      "Organisations hold on to old laptops and drives because they cannot prove the data was erased, which slows down safe e-waste recycling.",
    objective:
      "Wipe a drive securely and give the owner a verifiable certificate, with the certificate's fingerprint anchored on a blockchain in the full design.",
    role: ["Presented the solution for our team at Smart India Hackathon 2025 and received Best Presenter recognition."],
    architecture: [
      "Proposed: drive detection, standards-based wiping (ATA Secure Erase, NIST methods), a certificate whose hash is anchored on Polygon, and a QR 'GreenPass' for the recycler.",
      "Implemented: a Python script that lists drives with psutil and generates a text certificate with a SHA-256-based ID.",
    ],
    implementation: [
      "The demo script writes and deletes a 10 MB test file to simulate a wipe, then writes a certificate marked as simulated.",
    ],
    technologies: [
      { name: "Python + psutil", usage: "Drive listing and the wipe simulation." },
      { name: "SHA-256", usage: "Certificate identifier." },
    ],
    decisions: [],
    challenges: [],
    outcomes: ["Best Presenter recognition at Smart India Hackathon 2025."],
    notYetImplemented: [
      "Real drive wiping (ATA Secure Erase, NIST methods) is not implemented; the wipe is simulated.",
      "Blockchain anchoring, the QR GreenPass and the web dashboard are not implemented.",
    ],
    learned: ["Presenting a technical solution to judges.", "Data sanitisation standards for storage devices."],
    future: ["Implement a real wipe for one drive type and verify it.", "Anchor certificate hashes on a test blockchain."],
    repo: "https://github.com/harsh-15-2006/secure-erase-greenchain",
    needsConfirmation: [
      "The repository README describes blockchain, QR and dashboard features the code does not have. Consider updating the README.",
      "Team member count and your part beyond presenting.",
    ],
    featured: false,
  },
];

export const experience: Experience[] = [
  {
    // Sources: resume (Harshini_Resume_SDE.pdf), GitHub bio "Backend Intern @ ChainAim".
    organization: "ChainAim",
    location: "Remote",
    designation: "Backend Intern",
    period: "Present",
    duration: "Ongoing",
    summary: "Backend internship on a codebase that works with cryptographic proofs.",
    responsibilities: ["Worked on proof composition: combining individual proofs in the codebase into a single verified proof."],
    tools: [],
    workCompleted: [],
    skills: ["Reading and extending an existing backend codebase"],
    needsConfirmation: [
      "Start date (an older resume says Nov 2025) and the languages/tools you use there.",
      "Anything you can publicly say you completed.",
    ],
  },
  {
    // Sources: Downloads\INTERNSHIP_REPORT_FLITZO_FINAL.pdf and work files dated 13 May – 1 Jun 2026.
    organization: "Flitzo (ZAZO Private Limited)",
    location: "Coimbatore",
    designation: "Developer Intern",
    period: "13 May 2026 – 4 Jun 2026",
    duration: "23 working days",
    summary:
      "Product research, requirement documentation and UI/UX design support for the Flitzo mobile application, working with a mobile developer as mentor.",
    responsibilities: [
      "Researched third-party services for the app, including BotBee and Exotel (communication and bots), and Razorpay, Setu and PaySprint (payments).",
      "Wrote the product requirements document (PRD) for the app.",
      "Designed UI screens and a homepage concept in Figma.",
      "Researched the Google Play and App Store publishing process.",
      "Wrote a specification of 15 features mapped to the existing codebase.",
    ],
    tools: ["Figma", "BotBee", "Exotel", "Razorpay"],
    workCompleted: [
      "Product requirements document",
      "Figma screens and homepage concept",
      "Backend completion and bug-fix requirement documents",
      "Internship report with a day-by-day log",
    ],
    skills: ["Requirements writing", "Product research", "UI design in Figma", "Working with a development team"],
    needsConfirmation: [
      "Your resume says '15-day internship'; the internship report says 23 working days. Update the resume to match.",
      "The report does not state a designation; 'Developer Intern' is from your resume.",
    ],
  },
];

export const achievements: Achievement[] = [
  {
    // Source: Patent Office Journal No. 01/2026, page 2705 (Downloads\mine_sense\Patent 2_2026.pdf).
    title: "Published patent application — smart safety helmet for underground mining",
    award: "Co-inventor (one of eight)",
    date: "Published 2 Jan 2026",
    description:
      "Indian patent application No. 202541128418 A, 'A Multi-Sensor Integrated Smart Safety Helmet with Long-Range Wireless Communication for Underground Mining Safety Monitoring', applicant Coimbatore Institute of Technology. Filed 18 Dec 2025. Published, not yet granted.",
    project: { title: "Mine Sense", slug: "mine-sense" },
  },
  {
    // Source: resume; KPR on-duty letter (18–19 Sep 2026); user statement (cash prize).
    title: "KPR Hackathon (24-hour, national level)",
    award: "Top 10 with Special Mention",
    date: "Sep 2026",
    description: "For J.A.R.V.I.S., a budget-constrained carbon-reduction planner built by our team of four.",
    project: { title: "J.A.R.V.I.S.", slug: "jarvis-carbon-intelligence" },
    needsConfirmation: "Add the cash prize amount and a certificate link if available.",
  },
  {
    // Source: resume, profile README, hydro-hub README.
    title: "Cryptra Hackathon",
    award: "Third Prize",
    description: "For Hydro Hub, a coastal village risk dashboard.",
    project: { title: "Hydro Hub", slug: "hydro-hub" },
    needsConfirmation: "Event date and certificate.",
  },
  {
    // Source: resume, profile README.
    title: "GPTthon Inter-College Competition, CIT",
    award: "First Prize",
    description: "Inter-college competition held at Coimbatore Institute of Technology.",
    needsConfirmation: "Event date, what you built, and certificate.",
  },
  {
    // Source: resume, profile README, GreenChain README (SIH25070).
    title: "Smart India Hackathon 2025",
    award: "Best Presenter Recognition",
    date: "2025",
    description: "For GreenChain, a secure data-wiping concept for IT asset recycling (problem statement SIH25070).",
    project: { title: "GreenChain", slug: "greenchain" },
  },
  {
    // Source: resume, profile README.
    title: "CIT SPARK Grant Program",
    award: "Selected",
    description: "Selected for an AI traffic-violation detection system based on YOLOv8.",
    needsConfirmation: "Date (old resume: Oct–Nov 2025) and whether there is a repository to link.",
  },
  {
    // Source: certificate image in Downloads\mine_sense (WhatsApp Image 2026-07-13).
    title: "Perpetual Fest 2025, Department of AI & Data Science",
    award: "Third Place",
    date: "29 May 2025",
    description: "Certificate of appreciation for securing third place.",
    needsConfirmation: "Which project or event this was for.",
  },
];

export const skills: SkillGroup[] = [
  {
    title: "Programming languages",
    items: [
      { name: "Java", level: "Intermediate", evidence: "DSA and OOP coursework" },
      { name: "Python", level: "Intermediate", evidence: "J.A.R.V.I.S., Hydro Hub, GreenChain" },
      { name: "SQL", level: "Basic", evidence: "PostgreSQL and SQLite in projects" },
      { name: "C" },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "FastAPI", evidence: "J.A.R.V.I.S., Hydro Hub" },
      { name: "Node.js / Express", evidence: "RuralHire" },
      { name: "REST APIs, JWT authentication", evidence: "J.A.R.V.I.S., RuralHire" },
    ],
  },
  {
    title: "Frontend and mobile",
    items: [
      { name: "React", level: "Basic", evidence: "J.A.R.V.I.S., Hydro Hub, RuralHire" },
      { name: "Flutter" },
      { name: "Figma", evidence: "Flitzo internship" },
    ],
  },
  {
    title: "Databases",
    items: [
      { name: "PostgreSQL / PostGIS", evidence: "J.A.R.V.I.S., RuralHire" },
      { name: "SQLite", evidence: "Hydro Hub" },
      { name: "Firestore", evidence: "HybridCart AI" },
    ],
  },
  {
    title: "AI, data and optimisation",
    items: [
      { name: "Google OR-Tools (CP-SAT)", evidence: "J.A.R.V.I.S." },
      { name: "Gemini / Firebase AI Logic", evidence: "J.A.R.V.I.S., HybridCart AI" },
      { name: "Machine learning fundamentals", evidence: "Coursework" },
    ],
  },
  {
    title: "Hardware and IoT",
    items: [
      { name: "Arduino", evidence: "Mine Sense" },
      { name: "LoRa (SX1278)", evidence: "Mine Sense" },
      { name: "Sensor integration", evidence: "Mine Sense" },
    ],
  },
  {
    title: "Developer tools",
    items: [{ name: "Git and GitHub" }, { name: "Docker" }, { name: "Postman" }],
  },
  {
    title: "Currently learning",
    items: [{ name: "Computer vision (YOLOv8)" }, { name: "TensorFlow" }, { name: "Data structures and algorithms in Java" }],
  },
];

export const education = {
  degree: "B.Tech, Artificial Intelligence and Data Science",
  institution: "Coimbatore Institute of Technology, Coimbatore",
  period: "Aug 2024 – May 2028 (expected)",
  // Source: Harshini_Resume_SDE.pdf (Dec 2026).
  grade: "CGPA 9.14",
  coursework: ["Data Structures", "DBMS", "Python Programming", "Probability and Statistics", "Introduction to Machine Learning"],
  school: "Higher Secondary (HSC): 95.6%, N.S.V.V. Matric Higher Secondary School, Dindigul",
};

// "Seasons" = academic years at CIT (B.Tech started Aug 2024). Only events with a dated source are listed.
export type Episode = { title: string; date: string; text: string; href?: string };
export const seasons: { season: number; label: string; years: string; episodes: Episode[] }[] = [
  {
    season: 1,
    label: "First year",
    years: "2024–25",
    episodes: [
      // Source: resume (Aug 2024 start).
      { title: "Joined CIT", date: "Aug 2024", text: "Started B.Tech in Artificial Intelligence and Data Science at Coimbatore Institute of Technology." },
      // Source: certificate image, Downloads\mine_sense.
      { title: "Third Place", date: "29 May 2025", text: "Perpetual Fest 2025, Department of AI & Data Science." },
    ],
  },
  {
    season: 2,
    label: "Second year",
    years: "2025–26",
    episodes: [
      // Source: resume, GreenChain README.
      { title: "Best Presenter", date: "2025", text: "Smart India Hackathon 2025 for GreenChain, a secure data-wiping concept for e-waste recycling.", href: "/projects/greenchain" },
      // Source: Patent Office Journal No. 01/2026.
      { title: "Patent application published", date: "Filed 18 Dec 2025 · Published 2 Jan 2026", text: "Co-inventor of the Mine Sense smart safety helmet, application No. 202541128418 A.", href: "/projects/mine-sense" },
      // Source: Flitzo internship report.
      { title: "First internship", date: "13 May – 4 Jun 2026", text: "Developer Intern at Flitzo (ZAZO Private Limited), Coimbatore: PRD, product research and Figma design.", href: "/#experience" },
    ],
  },
  {
    season: 3,
    label: "Third year",
    years: "2026–27",
    episodes: [
      // Source: KPR on-duty letter, resume.
      { title: "Top 10 · Special Mention", date: "18–19 Sep 2026", text: "24-hour KPR hackathon with J.A.R.V.I.S., a budget-constrained carbon-reduction planner.", href: "/projects/jarvis-carbon-intelligence" },
      // Source: HybridAI repo (first commit 27 Nov 2026).
      { title: "Hybrid AI prototype", date: "Nov 2026", text: "HybridCart AI for #BuildHybridAI 2026: on-device and cloud AI routed by a privacy policy.", href: "/projects/hybridcart-ai" },
      // Source: resume, GitHub bio.
      { title: "Backend Intern", date: "Now", text: "Working on proof composition at ChainAim.", href: "/#experience" },
    ],
  },
];
