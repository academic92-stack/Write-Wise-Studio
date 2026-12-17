/**
 * Write Wise Studio — Central Service Catalog, Pricing Rules & Brand Config
 * Zero-backend static data layer
 */

window.WWS_CONFIG = {
  brandName: "Write Wise Studio",
  tagline: "Precision Academic Writing, Career Documents & Editorial Polish",
  whatsappNumber: "94770000000", // Replace with your active WhatsApp business number (country code + number, no +)
  displayPhone: "+94 77 000 0000",
  email: "writewisestudio92@gmail.com",
  hours: "Daily 8:00 AM – 11:30 PM (IST) · 24/7 Urgent Desk",
  lkrRate: 300, // 1 USD = 300 LKR display conversion
  defaultCurrency: "LKR",
};

window.WWS_SERVICES = [
  {
    id: "assignments",
    name: "Assignments",
    shortName: "Assignments",
    category: "academic",
    categoryLabel: "Academic Writing",
    unitType: "words",
    unitLabel: "Word Count (per 1,000 words)",
    defaultUnits: 1500,
    minUnits: 500,
    maxUnits: 15000,
    stepUnits: 500,
    basePriceLkr: 2000,
    turnaround: "From 24 hours",
    badge: "Most Popular",
    image: "assets/images/service-academic.jpg",
    summary:
      "Well-researched, rubric-aligned coursework, essays, and module assignments backed by peer-reviewed sources.",
    deliverables: [
      "Strict adherence to module rubric & marking criteria",
      "Peer-reviewed journal citations (APA 7, Harvard, MLA, IEEE)",
      "Critical analysis & clear academic structure",
      "Similarity & originality verification summary",
    ],
  },
  {
    id: "case-studies",
    name: "Case Studies",
    shortName: "Case Studies",
    category: "academic",
    categoryLabel: "Academic Writing",
    unitType: "words",
    unitLabel: "Word Count (per 1,000 words)",
    defaultUnits: 1500,
    minUnits: 500,
    maxUnits: 15000,
    stepUnits: 500,
    basePriceLkr: 2400,
    turnaround: "From 24–48 hours",
    badge: "High Demand",
    image: "assets/images/service-academic.jpg",
    summary:
      "In-depth diagnostic case analyses using industry frameworks (SWOT, PESTLE, Porter's Five Forces, clinical or legal reasoning).",
    deliverables: [
      "Situation analysis & root-cause evaluation",
      "Applied theoretical & strategic frameworks",
      "Actionable, evidence-backed recommendations",
      "Executive tables & structured appendices",
    ],
  },
  {
    id: "reports",
    name: "Reports",
    shortName: "Reports",
    category: "academic",
    categoryLabel: "Academic Writing",
    unitType: "words",
    unitLabel: "Word Count (per 1,000 words)",
    defaultUnits: 2000,
    minUnits: 500,
    maxUnits: 20000,
    stepUnits: 500,
    basePriceLkr: 2200,
    turnaround: "From 48 hours",
    badge: "Research Grade",
    image: "assets/images/service-academic.jpg",
    summary:
      "Comprehensive business, technical, lab, and research reports complete with executive summaries, charts, and methodology.",
    deliverables: [
      "Executive summary, TOC & numbered sections",
      "Data interpretation, tables & clean visuals",
      "Methodology, findings & strategic conclusions",
      "Publication-ready reference list",
    ],
  },
  {
    id: "presentations",
    name: "Presentations",
    shortName: "Presentations",
    category: "career",
    categoryLabel: "Career & Visuals",
    unitType: "slide",
    unitLabel: "Slides",
    defaultUnits: 10,
    minUnits: 5,
    maxUnits: 50,
    stepUnits: 1,
    basePriceLkr: 350,
    turnaround: "From 24 hours",
    badge: "With Speaker Notes",
    image: "assets/images/service-career.jpg",
    summary:
      "Clean, persuasive academic defense decks, seminar slides, and business pitch presentations with speaker notes.",
    deliverables: [
      "Custom visual hierarchy & consistent slide grid",
      "Concise bullet points + data charts & infographics",
      "Detailed speaker notes for every slide",
      "Delivered in editable PowerPoint (.pptx) & PDF",
    ],
  },
  {
    id: "cvs",
    name: "CVs & Resumes",
    shortName: "CVs",
    category: "career",
    categoryLabel: "Career & Admissions",
    unitType: "package",
    unitLabel: "Document Package",
    defaultUnits: 1,
    minUnits: 1,
    maxUnits: 3,
    stepUnits: 1,
    basePriceLkr: 3500,
    turnaround: "48–72 hours",
    badge: "ATS-Optimized",
    image: "assets/images/service-career.jpg",
    summary:
      "ATS-friendly academic CVs and executive resumes engineered to highlight impact, publications, and measurable results.",
    deliverables: [
      "ATS keyword optimization for target roles",
      "Achievement-focused bullet rewriting",
      "Clean modern & academic layout options",
      "Editable Word (.docx) + print-ready PDF",
    ],
  },
  {
    id: "sops",
    name: "SOPs (Statements of Purpose)",
    shortName: "SOPs",
    category: "career",
    categoryLabel: "Career & Admissions",
    unitType: "package",
    unitLabel: "SOP Drafts / Universities",
    defaultUnits: 1,
    minUnits: 1,
    maxUnits: 5,
    stepUnits: 1,
    basePriceLkr: 4500,
    turnaround: "48–72 hours",
    badge: "Admissions Ready",
    image: "assets/images/service-career.jpg",
    summary:
      "Compelling, authentic Statements of Purpose & Personal Statements tailored to specific universities, scholarships, and visa requirements.",
    deliverables: [
      "1-on-1 profile narrative & academic alignment",
      "Tailored to target university faculty & curriculum",
      "Clear articulation of career & research goals",
      "Zero generic templates — 100% bespoke story",
    ],
  },
  {
    id: "proofreading",
    name: "Proofreading",
    shortName: "Proofreading",
    category: "editorial",
    categoryLabel: "Editorial & Polish",
    unitType: "words",
    unitLabel: "Word Count (per 1,000 words)",
    defaultUnits: 2000,
    minUnits: 500,
    maxUnits: 25000,
    stepUnits: 500,
    basePriceLkr: 800,
    turnaround: "From 12–24 hours",
    badge: "Fast Turnaround",
    image: "assets/images/service-editing.jpg",
    summary:
      "Line-by-line inspection of grammar, spelling, punctuation, typos, and consistency before final submission.",
    deliverables: [
      "Grammar, spelling & punctuation correction",
      "Consistent UK or US English conventions",
      "Clean copy + Track Changes (.docx) markup",
      "Reference list typo & date cross-check",
    ],
  },
  {
    id: "editing",
    name: "Academic Editing",
    shortName: "Editing",
    category: "editorial",
    categoryLabel: "Editorial & Polish",
    unitType: "words",
    unitLabel: "Word Count (per 1,000 words)",
    defaultUnits: 2000,
    minUnits: 500,
    maxUnits: 20000,
    stepUnits: 500,
    basePriceLkr: 1200,
    turnaround: "From 24 hours",
    badge: "Tone & Flow",
    image: "assets/images/service-editing.jpg",
    summary:
      "Substantive editing to elevate clarity, academic tone, paragraph cohesion, and argument flow while preserving your voice.",
    deliverables: [
      "Sentence flow, clarity & academic register upgrade",
      "Structural coherence & transition tightening",
      "Elimination of redundancy & passive clutter",
      "Track Changes + constructive margin notes",
    ],
  },
  {
    id: "formatting",
    name: "Formatting & Referencing",
    shortName: "Formatting",
    category: "editorial",
    categoryLabel: "Editorial & Polish",
    unitType: "words",
    unitLabel: "Word Count (per 1,000 words)",
    defaultUnits: 2500,
    minUnits: 500,
    maxUnits: 30000,
    stepUnits: 500,
    basePriceLkr: 700,
    turnaround: "From 12–24 hours",
    badge: "Style Compliance",
    image: "assets/images/service-editing.jpg",
    summary:
      "Exact layout, headings, margins, tables, TOC automation, and citation formatting in APA 7, Harvard, MLA, Chicago, or IEEE.",
    deliverables: [
      "Automated Table of Contents, List of Figures & Tables",
      "Exact margins, typography, running heads & page numbers",
      "In-text citation & bibliography standardization",
      "Submission-ready Word & PDF exports",
    ],
  },
];

window.WWS_LEVELS = [
  { id: "diploma", label: "Foundation / Diploma", multiplier: 0.9 },
  { id: "undergrad", label: "Undergraduate (Bachelor's)", multiplier: 1.0 },
  { id: "masters", label: "Postgraduate / Master's / MBA", multiplier: 1.2 },
  { id: "phd", label: "Doctoral / PhD / Journal", multiplier: 1.4 },
  { id: "professional", label: "Executive / Career / Admissions", multiplier: 1.05 },
];

window.WWS_URGENCY = [
  { id: "7days", label: "7+ Days (Standard)", multiplier: 1.0 },
  { id: "3days", label: "3–5 Days (Priority)", multiplier: 1.15 },
  { id: "48h", label: "48 Hours (Express)", multiplier: 1.3 },
  { id: "24h", label: "24 Hours (Urgent Desk)", multiplier: 1.5 },
];

window.WWS_ADDONS = [
  { id: "plagiarism-report", label: "Similarity Verification Summary", priceLkr: 750 },
  { id: "cover-letter", label: "Matching Cover Letter / Summary Sheet", priceLkr: 1800 },
  { id: "priority-review", label: "Senior Editor Double-Check", priceLkr: 1500 },
];

window.WWS_TESTIMONIALS = [
  {
    quote:
      "My MSc Strategic Management case study needed strict Harvard citations and deep financial ratio analysis. Write Wise Studio delivered 12 hours ahead of deadline and I scored a Distinction.",
    name: "Kavinda Perera",
    program: "MSc Business Strategy · Colombo / UK Partner",
    service: "Case Studies",
    rating: 5,
  },
  {
    quote:
      "I used their SOP and CV service for my Master's applications in Germany and Australia. Both drafts sounded genuinely like my story—not generic templates—and I received two offers.",
    name: "Nethmi Jayawardena",
    program: "MSc Data Analytics Applicant",
    service: "SOPs & CVs",
    rating: 5,
  },
  {
    quote:
      "Saved me before my final dissertation submission. Their formatting and proofreading team fixed 60+ pages of APA 7 tables, headings, and citations overnight without missing a single detail.",
    name: "Aisha Rahman",
    program: "BSc Nursing Honors",
    service: "Proofreading & Formatting",
    rating: 5,
  },
  {
    quote:
      "The final year project presentation slides and speaker notes were executive-level. My panel specifically praised the clarity of the data visuals.",
    name: "Dinuka Fernando",
    program: "BEng Software Engineering",
    service: "Presentations & Reports",
    rating: 5,
  },
];

window.WWS_FAQS = [
  {
    q: "How do I place an order with Write Wise Studio?",
    a: "Click 'Order Now' on any service or visit the Order page, select your service, academic level, word/page count, and deadline to see an instant estimate. Then submit your brief via WhatsApp, Email, or generate your instant Order Receipt with your unique Reference ID.",
  },
  {
    q: "Are all assignments, reports, and SOPs written from scratch?",
    a: "Yes. Every document is custom-written from scratch based on your rubric, guidelines, and notes. We never recycle previous papers or output unedited generic templates, and every piece undergoes originality and citation checks.",
  },
  {
    q: "Can you handle urgent 24-hour deadlines?",
    a: "Yes! Our Urgent Desk handles priority assignments, proofreading, formatting, and presentation decks within 12 to 24 hours depending on length. Choose the '24 Hours' urgency option or message us directly on WhatsApp for immediate confirmation.",
  },
  {
    q: "What if I need revisions after receiving my document?",
    a: "Every order includes up to 14 days of complimentary revisions aligned with your original brief and rubric. Simply share your feedback notes with your Reference ID and our editorial team will refine it promptly.",
  },
  {
    q: "Is my identity and academic material kept confidential?",
    a: "100% confidential. Your personal details, university documents, CVs, and drafts are never shared with third parties or published anywhere.",
  },
  {
    q: "Which currency and payment methods do you accept?",
    a: "You can view quotes in either USD ($) or LKR (Rs.) using the currency toggle in the navigation bar. Once your brief is confirmed, we accept local Sri Lankan bank transfers, card links, and international transfers.",
  },
];
