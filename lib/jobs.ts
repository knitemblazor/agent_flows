import { TRACKS } from "./curriculum";

export type Demand = "High" | "Medium" | "Niche";

export interface Job {
  slug: string;
  title: string;
  category: string;
  /** one-line description */
  blurb: string;
  /** key skills */
  skills: string[];
  /** related Upskill track slugs (may be empty for non-tech roles) */
  tracks: string[];
  level: "Entry" | "Mid" | "Senior" | "All levels";
  /** rough global salary range, USD */
  salary: string;
  demand: Demand;
}

/**
 * A broad, cross-industry jobs directory. Not literally every job on Earth, but a
 * large, curated catalog spanning many fields — each mapped to the skills (and,
 * where relevant, the Upskill tracks) that lead to it. Extend freely.
 */
export const JOB_CATEGORIES: string[] = [
  "Software & Web",
  "Data & AI",
  "Cloud, DevOps & Infrastructure",
  "Cybersecurity",
  "Design & UX",
  "Product & Project",
  "QA & Testing",
  "Hardware & Embedded",
  "Game Development",
  "IT & Support",
  "Engineering (non-software)",
  "Healthcare & Life Sciences",
  "Finance & Accounting",
  "Business & Operations",
  "Sales & Marketing",
  "Creative & Media",
  "Education & Research",
  "Legal & Compliance",
  "Skilled Trades",
  "Public Service & Other",
];

// helper to keep the dataset compact
function j(
  title: string,
  category: string,
  blurb: string,
  skills: string[],
  tracks: string[],
  level: Job["level"],
  salary: string,
  demand: Demand,
): Job {
  return {
    slug: title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, ""),
    title,
    category,
    blurb,
    skills,
    tracks,
    level,
    salary,
    demand,
  };
}

export const JOBS: Job[] = [
  // ── Software & Web ────────────────────────────────────────────────────────
  j("Software Engineer", "Software & Web", "Designs, builds, and maintains software systems.", ["Programming", "Data structures", "Git", "Testing"], ["foundations", "backend", "frontend"], "All levels", "$70k–$200k+", "High"),
  j("Frontend Engineer", "Software & Web", "Builds the user-facing part of web apps.", ["HTML/CSS", "JavaScript", "React", "Accessibility"], ["frontend", "foundations"], "All levels", "$70k–$180k", "High"),
  j("Backend Engineer", "Software & Web", "Builds servers, APIs, and the logic behind apps.", ["APIs", "Databases", "Auth", "Performance"], ["backend", "foundations"], "All levels", "$80k–$190k", "High"),
  j("Full-Stack Engineer", "Software & Web", "Works across both frontend and backend.", ["React", "APIs", "Databases", "Deployment"], ["frontend", "backend", "cloud-devops"], "All levels", "$80k–$200k", "High"),
  j("Mobile Developer", "Software & Web", "Builds iOS/Android apps.", ["Swift/Kotlin", "React Native", "Mobile UX", "APIs"], ["frontend", "foundations"], "Mid", "$80k–$185k", "High"),
  j("Web Developer", "Software & Web", "Creates and maintains websites.", ["HTML/CSS", "JavaScript", "CMS", "SEO"], ["frontend", "foundations"], "Entry", "$50k–$120k", "High"),
  j("API Developer", "Software & Web", "Designs and ships robust APIs.", ["REST/GraphQL", "Auth", "Versioning", "Docs"], ["backend"], "Mid", "$85k–$175k", "Medium"),
  j("Software Architect", "Software & Web", "Defines high-level technical design and standards.", ["System design", "Trade-offs", "Mentoring", "Patterns"], ["foundations", "backend", "cloud-devops"], "Senior", "$140k–$260k", "Medium"),
  j("Engineering Manager", "Software & Web", "Leads and grows a team of engineers.", ["Leadership", "Planning", "Mentoring", "Delivery"], ["foundations", "career"], "Senior", "$150k–$280k", "Medium"),
  j("Embedded Software Engineer", "Software & Web", "Writes software for devices and microcontrollers.", ["C/C++", "RTOS", "Hardware", "Debugging"], ["foundations"], "Mid", "$85k–$170k", "Medium"),

  // ── Data & AI ─────────────────────────────────────────────────────────────
  j("Data Analyst", "Data & AI", "Turns data into insights and dashboards.", ["SQL", "Excel", "Visualization", "Statistics"], ["data"], "Entry", "$55k–$110k", "High"),
  j("Data Scientist", "Data & AI", "Builds models and runs experiments on data.", ["Python", "Statistics", "ML", "Communication"], ["data", "ai-ml"], "Mid", "$95k–$200k", "High"),
  j("Data Engineer", "Data & AI", "Builds pipelines that move and shape data.", ["SQL", "Spark", "ETL", "Cloud"], ["data", "cloud-devops"], "Mid", "$95k–$200k", "High"),
  j("Machine Learning Engineer", "Data & AI", "Productionizes ML models at scale.", ["Python", "ML", "MLOps", "APIs"], ["ai-ml", "backend", "cloud-devops"], "Mid", "$110k–$230k", "High"),
  j("AI Engineer", "Data & AI", "Builds applications and agents on top of LLMs.", ["Prompting", "LLM APIs", "RAG", "Agents"], ["ai-agents", "ai-ml", "backend"], "Mid", "$110k–$250k", "High"),
  j("Analytics Engineer", "Data & AI", "Models data for analytics (dbt, warehouses).", ["SQL", "dbt", "Modeling", "Testing"], ["data"], "Mid", "$90k–$170k", "Medium"),
  j("Business Intelligence Analyst", "Data & AI", "Builds reporting and BI tools for decisions.", ["SQL", "BI tools", "Dashboards", "Storytelling"], ["data"], "Mid", "$70k–$140k", "Medium"),
  j("Research Scientist (AI)", "Data & AI", "Advances the state of the art in ML/AI.", ["Math", "Deep learning", "Research", "PyTorch"], ["ai-ml"], "Senior", "$150k–$400k+", "Niche"),
  j("MLOps Engineer", "Data & AI", "Operates and scales ML systems reliably.", ["MLOps", "CI/CD", "Cloud", "Monitoring"], ["cloud-devops", "ai-ml"], "Mid", "$110k–$210k", "Medium"),
  j("Prompt Engineer", "Data & AI", "Designs prompts and LLM workflows.", ["Prompting", "Evaluation", "LLM APIs", "Writing"], ["ai-agents"], "Mid", "$90k–$200k", "Niche"),

  // ── Cloud, DevOps & Infrastructure ────────────────────────────────────────
  j("DevOps Engineer", "Cloud, DevOps & Infrastructure", "Automates build, test, and deploy pipelines.", ["CI/CD", "Docker", "Cloud", "Scripting"], ["cloud-devops"], "Mid", "$95k–$190k", "High"),
  j("Site Reliability Engineer", "Cloud, DevOps & Infrastructure", "Keeps systems reliable and observable.", ["Monitoring", "Incident response", "Automation", "Kubernetes"], ["cloud-devops"], "Senior", "$120k–$230k", "High"),
  j("Cloud Engineer", "Cloud, DevOps & Infrastructure", "Designs and runs cloud infrastructure.", ["AWS/GCP/Azure", "IaC", "Networking", "Security"], ["cloud-devops"], "Mid", "$100k–$200k", "High"),
  j("Platform Engineer", "Cloud, DevOps & Infrastructure", "Builds internal developer platforms.", ["Kubernetes", "IaC", "Tooling", "APIs"], ["cloud-devops", "backend"], "Senior", "$120k–$220k", "Medium"),
  j("Systems Administrator", "Cloud, DevOps & Infrastructure", "Maintains servers and IT systems.", ["Linux", "Networking", "Scripting", "Backups"], ["cloud-devops"], "Entry", "$55k–$115k", "Medium"),
  j("Network Engineer", "Cloud, DevOps & Infrastructure", "Designs and operates computer networks.", ["TCP/IP", "Routing", "Firewalls", "Troubleshooting"], ["cloud-devops"], "Mid", "$70k–$150k", "Medium"),
  j("Database Administrator", "Cloud, DevOps & Infrastructure", "Manages and tunes databases.", ["SQL", "Backups", "Performance", "Replication"], ["backend", "data"], "Mid", "$80k–$160k", "Medium"),

  // ── Cybersecurity ─────────────────────────────────────────────────────────
  j("Security Engineer", "Cybersecurity", "Builds defenses into software and systems.", ["AppSec", "Threat modeling", "Cryptography", "Cloud security"], ["security", "cloud-devops"], "Mid", "$110k–$220k", "High"),
  j("Penetration Tester", "Cybersecurity", "Ethically attacks systems to find weaknesses.", ["Exploitation", "Networking", "Scripting", "Reporting"], ["security"], "Mid", "$90k–$180k", "Medium"),
  j("Security Analyst (SOC)", "Cybersecurity", "Monitors and responds to security events.", ["SIEM", "Incident response", "Networking", "Analysis"], ["security"], "Entry", "$65k–$130k", "High"),
  j("Application Security Engineer", "Cybersecurity", "Secures the software development lifecycle.", ["OWASP", "Code review", "SAST/DAST", "DevSecOps"], ["security", "backend"], "Mid", "$120k–$220k", "Medium"),
  j("Security Architect", "Cybersecurity", "Designs an organization's security posture.", ["Architecture", "Risk", "Compliance", "Zero trust"], ["security"], "Senior", "$150k–$260k", "Niche"),
  j("GRC Analyst", "Cybersecurity", "Handles governance, risk, and compliance.", ["Frameworks", "Audits", "Policy", "Risk"], ["security"], "Mid", "$70k–$140k", "Medium"),

  // ── Design & UX ───────────────────────────────────────────────────────────
  j("UX Designer", "Design & UX", "Designs intuitive product experiences.", ["Research", "Wireframing", "Prototyping", "Usability"], ["frontend"], "Mid", "$70k–$150k", "Medium"),
  j("UI Designer", "Design & UX", "Designs the visual layer of interfaces.", ["Visual design", "Figma", "Design systems", "Typography"], ["frontend"], "Mid", "$65k–$140k", "Medium"),
  j("Product Designer", "Design & UX", "Owns end-to-end design of a product area.", ["UX", "UI", "Research", "Prototyping"], ["frontend"], "Mid", "$85k–$170k", "Medium"),
  j("UX Researcher", "Design & UX", "Studies users to guide product decisions.", ["Interviews", "Surveys", "Analysis", "Synthesis"], [], "Mid", "$80k–$160k", "Niche"),
  j("Graphic Designer", "Design & UX", "Creates visual content and branding.", ["Typography", "Color", "Adobe Suite", "Branding"], [], "Entry", "$45k–$95k", "Medium"),
  j("Interaction Designer", "Design & UX", "Designs how users interact with products.", ["Prototyping", "Motion", "IA", "Usability"], ["frontend"], "Mid", "$80k–$160k", "Niche"),

  // ── Product & Project ─────────────────────────────────────────────────────
  j("Product Manager", "Product & Project", "Defines what to build and why.", ["Strategy", "Roadmapping", "Analytics", "Communication"], ["career"], "Mid", "$95k–$200k", "High"),
  j("Technical Program Manager", "Product & Project", "Drives complex cross-team technical programs.", ["Planning", "Risk", "Coordination", "Technical fluency"], ["career", "foundations"], "Senior", "$120k–$230k", "Medium"),
  j("Project Manager", "Product & Project", "Plans and delivers projects on time.", ["Planning", "Stakeholders", "Budgeting", "Agile"], ["career"], "Mid", "$70k–$140k", "Medium"),
  j("Scrum Master", "Product & Project", "Facilitates agile teams and removes blockers.", ["Agile", "Facilitation", "Coaching", "Metrics"], ["career"], "Mid", "$80k–$140k", "Medium"),
  j("Business Analyst", "Product & Project", "Bridges business needs and technical teams.", ["Requirements", "Process", "SQL", "Documentation"], ["data", "career"], "Entry", "$60k–$120k", "Medium"),
  j("Product Owner", "Product & Project", "Owns and prioritizes the product backlog.", ["Backlog", "Prioritization", "Agile", "Stakeholders"], ["career"], "Mid", "$85k–$160k", "Medium"),

  // ── QA & Testing ──────────────────────────────────────────────────────────
  j("QA Engineer", "QA & Testing", "Ensures software quality through testing.", ["Test design", "Bug tracking", "Manual testing", "APIs"], ["foundations"], "Entry", "$55k–$120k", "Medium"),
  j("Automation Test Engineer", "QA & Testing", "Builds automated test suites.", ["Selenium/Playwright", "Scripting", "CI/CD", "Frameworks"], ["foundations", "cloud-devops"], "Mid", "$75k–$150k", "Medium"),
  j("SDET", "QA & Testing", "Software engineer focused on test infrastructure.", ["Programming", "Test frameworks", "CI/CD", "APIs"], ["foundations", "backend"], "Mid", "$90k–$170k", "Medium"),
  j("Performance Test Engineer", "QA & Testing", "Tests systems for speed and scale.", ["Load testing", "Profiling", "Metrics", "Scripting"], ["foundations", "cloud-devops"], "Mid", "$85k–$160k", "Niche"),

  // ── Hardware & Embedded ───────────────────────────────────────────────────
  j("Electrical Engineer", "Hardware & Embedded", "Designs electrical systems and circuits.", ["Circuits", "PCB", "Signals", "CAD"], [], "Mid", "$70k–$140k", "Medium"),
  j("Firmware Engineer", "Hardware & Embedded", "Writes low-level device software.", ["C/C++", "Microcontrollers", "RTOS", "Debugging"], ["foundations"], "Mid", "$90k–$175k", "Medium"),
  j("Robotics Engineer", "Hardware & Embedded", "Builds robots and autonomous systems.", ["Control", "ROS", "C++/Python", "Sensors"], ["ai-ml", "foundations"], "Mid", "$95k–$185k", "Niche"),
  j("Hardware Engineer", "Hardware & Embedded", "Designs physical computing hardware.", ["PCB", "Verilog", "Testing", "CAD"], [], "Mid", "$90k–$180k", "Niche"),

  // ── Game Development ──────────────────────────────────────────────────────
  j("Game Developer", "Game Development", "Builds video games and mechanics.", ["C#/C++", "Unity/Unreal", "Math", "Optimization"], ["foundations"], "Mid", "$70k–$150k", "Medium"),
  j("Game Designer", "Game Development", "Designs gameplay, levels, and systems.", ["Game design", "Balancing", "Narrative", "Prototyping"], [], "Mid", "$60k–$130k", "Niche"),
  j("Technical Artist", "Game Development", "Bridges art and engineering in games.", ["Shaders", "Pipelines", "3D tools", "Scripting"], ["frontend"], "Mid", "$75k–$150k", "Niche"),

  // ── IT & Support ──────────────────────────────────────────────────────────
  j("IT Support Specialist", "IT & Support", "Helps users and fixes tech issues.", ["Troubleshooting", "OS", "Networking", "Customer service"], ["foundations"], "Entry", "$40k–$80k", "High"),
  j("Help Desk Technician", "IT & Support", "First line of technical support.", ["Ticketing", "OS", "Communication", "Hardware"], [], "Entry", "$38k–$70k", "High"),
  j("Solutions Engineer", "IT & Support", "Technical pre-sales and customer solutions.", ["APIs", "Communication", "Demos", "Architecture"], ["backend", "career"], "Mid", "$100k–$200k", "Medium"),
  j("Technical Writer", "IT & Support", "Writes docs, guides, and API references.", ["Writing", "Docs tools", "Technical fluency", "Editing"], ["career"], "Mid", "$70k–$130k", "Medium"),

  // ── Engineering (non-software) ────────────────────────────────────────────
  j("Mechanical Engineer", "Engineering (non-software)", "Designs mechanical systems and machines.", ["CAD", "Thermodynamics", "Materials", "Prototyping"], [], "Mid", "$65k–$130k", "Medium"),
  j("Civil Engineer", "Engineering (non-software)", "Designs infrastructure and structures.", ["Structures", "CAD", "Project mgmt", "Codes"], [], "Mid", "$60k–$120k", "Medium"),
  j("Chemical Engineer", "Engineering (non-software)", "Designs chemical and process systems.", ["Process design", "Thermodynamics", "Safety", "Modeling"], [], "Mid", "$70k–$135k", "Niche"),
  j("Aerospace Engineer", "Engineering (non-software)", "Designs aircraft and spacecraft.", ["Aerodynamics", "Materials", "CAD", "Simulation"], [], "Mid", "$80k–$150k", "Niche"),
  j("Industrial Engineer", "Engineering (non-software)", "Optimizes processes and operations.", ["Operations", "Lean", "Statistics", "Modeling"], ["data"], "Mid", "$65k–$120k", "Medium"),

  // ── Healthcare & Life Sciences ────────────────────────────────────────────
  j("Registered Nurse", "Healthcare & Life Sciences", "Provides and coordinates patient care.", ["Patient care", "Clinical skills", "Empathy", "Charting"], [], "All levels", "$60k–$120k", "High"),
  j("Physician", "Healthcare & Life Sciences", "Diagnoses and treats patients.", ["Diagnosis", "Treatment", "Medicine", "Communication"], [], "Senior", "$180k–$400k+", "High"),
  j("Pharmacist", "Healthcare & Life Sciences", "Dispenses medication and advises patients.", ["Pharmacology", "Patient care", "Detail", "Compliance"], [], "Mid", "$100k–$150k", "Medium"),
  j("Bioinformatician", "Healthcare & Life Sciences", "Analyzes biological data computationally.", ["Python/R", "Genomics", "Statistics", "Pipelines"], ["data", "ai-ml"], "Mid", "$80k–$160k", "Niche"),
  j("Clinical Data Manager", "Healthcare & Life Sciences", "Manages clinical trial data.", ["Data mgmt", "Regulatory", "SQL", "Quality"], ["data"], "Mid", "$70k–$130k", "Niche"),
  j("Physical Therapist", "Healthcare & Life Sciences", "Helps patients recover movement.", ["Rehab", "Anatomy", "Patient care", "Assessment"], [], "Mid", "$70k–$110k", "Medium"),

  // ── Finance & Accounting ──────────────────────────────────────────────────
  j("Accountant", "Finance & Accounting", "Manages financial records and reporting.", ["Bookkeeping", "GAAP", "Excel", "Detail"], [], "Entry", "$50k–$100k", "Medium"),
  j("Financial Analyst", "Finance & Accounting", "Analyzes financial data for decisions.", ["Modeling", "Excel", "Forecasting", "Communication"], ["data"], "Mid", "$65k–$130k", "Medium"),
  j("Quantitative Analyst", "Finance & Accounting", "Builds mathematical models for trading.", ["Math", "Python", "Statistics", "Finance"], ["data", "ai-ml"], "Senior", "$130k–$300k+", "Niche"),
  j("Actuary", "Finance & Accounting", "Assesses financial risk with statistics.", ["Statistics", "Risk", "Excel", "Exams"], ["data"], "Mid", "$80k–$180k", "Niche"),
  j("Investment Banker", "Finance & Accounting", "Advises on deals and capital raising.", ["Modeling", "Valuation", "Communication", "Stamina"], [], "Mid", "$100k–$400k+", "Medium"),
  j("Bookkeeper", "Finance & Accounting", "Records day-to-day financial transactions.", ["Bookkeeping", "Software", "Detail", "Reconciliation"], [], "Entry", "$40k–$70k", "Medium"),

  // ── Business & Operations ─────────────────────────────────────────────────
  j("Operations Manager", "Business & Operations", "Runs day-to-day business operations.", ["Process", "Leadership", "Analytics", "Logistics"], ["career"], "Mid", "$70k–$150k", "Medium"),
  j("Management Consultant", "Business & Operations", "Advises companies on strategy and ops.", ["Strategy", "Analysis", "Communication", "Modeling"], ["data", "career"], "Mid", "$90k–$200k", "Medium"),
  j("Human Resources Manager", "Business & Operations", "Manages hiring, culture, and people ops.", ["Recruiting", "Policy", "Communication", "Empathy"], ["career"], "Mid", "$70k–$140k", "Medium"),
  j("Recruiter", "Business & Operations", "Finds and hires talent.", ["Sourcing", "Interviewing", "Communication", "ATS"], ["career"], "Entry", "$50k–$110k", "Medium"),
  j("Supply Chain Analyst", "Business & Operations", "Optimizes the flow of goods.", ["Logistics", "Excel", "Forecasting", "SQL"], ["data"], "Mid", "$60k–$110k", "Medium"),
  j("Entrepreneur / Founder", "Business & Operations", "Starts and runs a business.", ["Vision", "Sales", "Resilience", "Generalist skills"], ["career"], "All levels", "Varies", "Niche"),

  // ── Sales & Marketing ─────────────────────────────────────────────────────
  j("Digital Marketer", "Sales & Marketing", "Grows brands through online channels.", ["SEO/SEM", "Content", "Analytics", "Ads"], ["data"], "Entry", "$45k–$100k", "Medium"),
  j("Growth Marketer", "Sales & Marketing", "Drives user/revenue growth with experiments.", ["Experimentation", "Analytics", "Funnels", "Copy"], ["data"], "Mid", "$70k–$150k", "Medium"),
  j("Account Executive", "Sales & Marketing", "Closes deals and manages clients.", ["Selling", "Negotiation", "CRM", "Communication"], [], "Mid", "$60k–$200k+", "High"),
  j("Content Strategist", "Sales & Marketing", "Plans content that attracts and converts.", ["Writing", "SEO", "Editorial", "Analytics"], [], "Mid", "$60k–$120k", "Medium"),
  j("SEO Specialist", "Sales & Marketing", "Improves search visibility.", ["SEO", "Analytics", "Content", "Technical SEO"], ["frontend"], "Mid", "$50k–$110k", "Medium"),
  j("Social Media Manager", "Sales & Marketing", "Builds audience and engagement.", ["Content", "Community", "Analytics", "Creativity"], [], "Entry", "$40k–$90k", "Medium"),

  // ── Creative & Media ──────────────────────────────────────────────────────
  j("Video Editor", "Creative & Media", "Edits footage into finished videos.", ["Editing", "Storytelling", "Software", "Pacing"], [], "Entry", "$45k–$95k", "Medium"),
  j("Photographer", "Creative & Media", "Captures professional images.", ["Composition", "Lighting", "Editing", "Equipment"], [], "All levels", "$35k–$90k", "Niche"),
  j("Copywriter", "Creative & Media", "Writes persuasive marketing copy.", ["Writing", "Persuasion", "Research", "Editing"], [], "Entry", "$45k–$100k", "Medium"),
  j("Animator", "Creative & Media", "Creates 2D/3D animation.", ["Animation", "3D tools", "Storytelling", "Rigging"], [], "Mid", "$55k–$120k", "Niche"),
  j("Music Producer", "Creative & Media", "Produces and mixes music.", ["DAWs", "Mixing", "Composition", "Ear"], [], "All levels", "Varies", "Niche"),
  j("Journalist", "Creative & Media", "Reports and writes the news.", ["Writing", "Research", "Interviewing", "Ethics"], [], "Entry", "$40k–$90k", "Medium"),

  // ── Education & Research ──────────────────────────────────────────────────
  j("Teacher", "Education & Research", "Educates students in a subject.", ["Pedagogy", "Communication", "Patience", "Planning"], [], "All levels", "$40k–$80k", "High"),
  j("Professor", "Education & Research", "Teaches and researches at university level.", ["Research", "Teaching", "Writing", "Expertise"], [], "Senior", "$70k–$180k", "Niche"),
  j("Instructional Designer", "Education & Research", "Designs effective learning experiences.", ["Curriculum", "eLearning tools", "UX", "Assessment"], ["career"], "Mid", "$60k–$110k", "Medium"),
  j("Corporate Trainer", "Education & Research", "Trains employees on skills and tools.", ["Facilitation", "Curriculum", "Communication", "Assessment"], ["career"], "Mid", "$55k–$110k", "Niche"),
  j("Research Scientist", "Education & Research", "Conducts scientific research.", ["Experiment design", "Statistics", "Writing", "Domain expertise"], ["data"], "Senior", "$80k–$180k", "Niche"),
  j("Librarian", "Education & Research", "Curates information and helps researchers.", ["Information science", "Cataloging", "Research", "Service"], [], "Mid", "$50k–$80k", "Niche"),

  // ── Legal & Compliance ────────────────────────────────────────────────────
  j("Lawyer", "Legal & Compliance", "Advises and represents clients legally.", ["Legal research", "Writing", "Argument", "Ethics"], [], "Senior", "$80k–$300k+", "Medium"),
  j("Paralegal", "Legal & Compliance", "Supports lawyers with legal work.", ["Research", "Drafting", "Organization", "Detail"], [], "Entry", "$45k–$85k", "Medium"),
  j("Compliance Officer", "Legal & Compliance", "Ensures the org follows laws and rules.", ["Regulations", "Risk", "Auditing", "Policy"], ["security"], "Mid", "$70k–$140k", "Medium"),
  j("Privacy Officer (DPO)", "Legal & Compliance", "Oversees data protection and privacy.", ["GDPR/CCPA", "Risk", "Policy", "Security"], ["security"], "Senior", "$100k–$200k", "Niche"),
  j("Contract Manager", "Legal & Compliance", "Manages contracts and vendor terms.", ["Contracts", "Negotiation", "Detail", "Risk"], [], "Mid", "$70k–$130k", "Niche"),

  // ── Skilled Trades ────────────────────────────────────────────────────────
  j("Electrician", "Skilled Trades", "Installs and maintains electrical systems.", ["Wiring", "Codes", "Safety", "Troubleshooting"], [], "All levels", "$45k–$95k", "High"),
  j("Plumber", "Skilled Trades", "Installs and repairs plumbing.", ["Pipefitting", "Codes", "Problem-solving", "Tools"], [], "All levels", "$45k–$90k", "High"),
  j("Carpenter", "Skilled Trades", "Builds and repairs structures from wood.", ["Woodworking", "Measurement", "Tools", "Blueprints"], [], "All levels", "$40k–$85k", "Medium"),
  j("HVAC Technician", "Skilled Trades", "Installs and services heating/cooling.", ["HVAC systems", "Diagnostics", "Refrigeration", "Safety"], [], "All levels", "$45k–$90k", "High"),
  j("Welder", "Skilled Trades", "Joins metal parts with heat.", ["Welding", "Blueprints", "Safety", "Precision"], [], "All levels", "$40k–$85k", "Medium"),
  j("Automotive Technician", "Skilled Trades", "Diagnoses and repairs vehicles.", ["Diagnostics", "Mechanics", "Tools", "Electronics"], [], "All levels", "$40k–$80k", "Medium"),
  j("Chef", "Skilled Trades", "Prepares food and runs a kitchen.", ["Cooking", "Menu design", "Leadership", "Speed"], [], "All levels", "$40k–$90k", "Medium"),

  // ── Public Service & Other ────────────────────────────────────────────────
  j("Police Officer", "Public Service & Other", "Enforces laws and protects communities.", ["Judgment", "Communication", "Fitness", "Ethics"], [], "All levels", "$45k–$90k", "Medium"),
  j("Firefighter", "Public Service & Other", "Responds to fires and emergencies.", ["Emergency response", "Fitness", "Teamwork", "Calm"], [], "All levels", "$45k–$85k", "Medium"),
  j("Social Worker", "Public Service & Other", "Supports vulnerable individuals and families.", ["Empathy", "Casework", "Resources", "Advocacy"], [], "Mid", "$45k–$80k", "Medium"),
  j("Air Traffic Controller", "Public Service & Other", "Directs aircraft safely.", ["Focus", "Communication", "Spatial reasoning", "Calm"], [], "Mid", "$90k–$180k", "Niche"),
  j("Pilot", "Public Service & Other", "Flies aircraft and ensures safety.", ["Flying", "Navigation", "Judgment", "Procedures"], [], "Senior", "$80k–$250k", "Medium"),
  j("Urban Planner", "Public Service & Other", "Plans land use and city development.", ["Planning", "GIS", "Policy", "Communication"], ["data"], "Mid", "$60k–$110k", "Niche"),
  j("Translator", "Public Service & Other", "Converts text/speech between languages.", ["Bilingual", "Writing", "Culture", "Accuracy"], [], "All levels", "$40k–$90k", "Niche"),
];

// ── Lookups ──────────────────────────────────────────────────────────────────

export function getJob(slug: string): Job | undefined {
  return JOBS.find((job) => job.slug === slug);
}

export function jobsByCategory(category: string): Job[] {
  return JOBS.filter((job) => job.category === category);
}

export function trackTitle(slug: string): string | undefined {
  return TRACKS.find((t) => t.slug === slug)?.title;
}

export function jobCount(): number {
  return JOBS.length;
}
