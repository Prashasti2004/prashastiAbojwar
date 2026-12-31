// Single source of truth for every project shown on the site.
// Used by Home (featured cards + project count) and Projects (all sections).
// Keep entries in SECTIONS order: a project's number on the Work page is its place in this list.
//
// Fields
//   id          anchor id, used in /projects#<id>
//   section     one of the SECTIONS ids below
//   title, context
//   problem, role, built, decision, result, improve   rows for the main projects
//   how         "How it works" row, used by the shorter entries instead of role/built
//               (any row that is missing is simply not shown)
//   stack       array of tag chips
//   links       { github, demo, post }: only add links that exist
//   detail      internal route to a full case-study page (optional)
//   status      'shipped' | 'in-progress'
//   nda         true → shows a "Details under NDA" note
//   caseStudy   true → shows an "Independent case study" label
//   featured    1, 2, 3 → position on Home; needs summary, type, metric, metricLabel

export const SECTIONS = [
    { id: 'product-ai', nav: 'AI systems', title: 'AI systems and workflows' },
    { id: 'systems', nav: 'Systems', title: 'Systems & embedded' },
    { id: 'ml', nav: 'ML', title: 'Machine learning' },
    { id: 'fullstack', nav: 'Full-stack & Algorithms', title: 'Full-stack & algorithms' },
    {
        id: 'product-thinking',
        nav: 'Case studies',
        title: 'Independent case studies',
        note: 'Self-initiated case studies built on public information. Not affiliated with or commissioned by any company named.',
    },
];

export const projects = [
    // ── A. AI systems ──
    {
        id: 'gtm-engine',
        section: 'product-ai',
        title: 'GTM Automation Engine',
        context: 'Epifi Technologies (Tetriz.ai) · Jul – Nov 2026',
        problem: 'Tetriz’s sales team needed a pipeline from lead discovery to demo without manual steps.',
        role: 'Built the whole go-to-market side myself, for the sales team to use.',
        built: 'A lead pipeline (Sales Navigator → Apollo → HubSpot) that matches identities across 4 sources, lead scoring, a 9-stage HubSpot pipeline, automated daily reports to Slack, and an LLM content engine that turns daily trend signals into fact-checked drafts for human approval.',
        // TODO(prashasti): add the trade-off, and an `improve` row
        decision: 'Put a quality gate before CRM entry, so leads are checked before they reach HubSpot. I also caught a bug inflating priority for 32 records.',
        result: '6.2K+ leads through the pipeline. After I fixed broken A/B tests (variants never split, bot opens inflated), replies rose from 0.2% to 1.2% in a month.',
        stack: ['Claude', 'Sales Navigator', 'Apollo', 'HubSpot', 'Google Apps Script', 'Slack'],
        links: {},
        status: 'shipped',
        featured: 1,
        summary: 'Tetriz’s sales team needed leads without the manual work. I built the pipeline, scoring, reporting and AI content engine they used.',
        type: 'AI workflows',
        metric: '1.2%',
        metricLabel: 'reply rate, up from 0.2% in a month',
    },
    {
        id: 'mic-drop',
        section: 'product-ai',
        title: 'Mic Drop',
        context: '2-person team · Dec 2026 – present',
        problem: 'Help people improve how they speak by showing them what to work on next.',
        role: 'Co-building it in a 2-person team: 35 of 97 merged PRs and 59 reviews.',
        built: 'The recording flow (browser capture, on-device storage, upload and retry), plus the Melody and Volume scoring in Python.',
        decision: 'Scores are normalised to each speaker’s own voice.',
        result: 'Live web app that scores speech on 5 skills.',
        stack: ['Next.js', 'React', 'TypeScript', 'Python', 'Web Audio', 'IndexedDB', 'NumPy', 'Praat'],
        links: { demo: 'https://mic-drop-coral.vercel.app' },
        status: 'in-progress',
        featured: 3,
        summary: 'An AI speech coach that scores how you speak and shows what to work on. Live, and still being built.',
        type: 'AI product',
        metric: '5',
        metricLabel: 'speaking skills scored',
    },
    {
        id: 'tetriz-oss',
        section: 'product-ai',
        title: 'Tetriz open-source tools',
        context: 'Built by the Tetriz team · 2026',
        problem: 'Developer tools for teams using AI coding agents.',
        role: 'Product Manager at Tetriz while the team built these. The code is the team’s work.',
        how: 'tetriz-harness (Go; recommends and distributes rules, skills, hooks and agents for AI coding harnesses), agent-desk (TypeScript; macOS menu bar app showing AI coding sessions and what agents load), session-intelligence (Go; analyses prompting habits on your own LLM).',
        stack: ['Go', 'TypeScript'],
        // TODO(prashasti): link my own contribution, if there is a public one
        links: { github: 'https://github.com/tetriz-ai' },
        status: 'shipped',
    },

    // ── B. Systems & embedded ──
    {
        id: 'nvme-firmware',
        section: 'systems',
        title: 'NVMe SSD Firmware',
        context: 'Geminus Tech (client: Toshiba) · Jun 2025 – Jul 2026',
        problem: 'Enterprise SSDs were failing in the field, and some issues kept coming back.',
        role: 'Software Developer on the frontend firmware layer, handling client escalations with Toshiba’s engineering team.',
        built: 'Diagnosed production failures from firmware logs, built a root-cause debugging workflow for recurring issues, and supported pre-release validation.',
        // TODO(prashasti): add `decision` and `improve` rows if the NDA allows
        result: 'Cut turnaround on recurring issues by 25%.',
        stack: ['C', 'NVMe'],
        links: {},
        status: 'shipped',
        nda: true,
        featured: 2,
        summary: 'Enterprise SSDs were failing in the field. I traced causes from firmware logs and handled escalations with Toshiba’s engineers.',
        type: 'Systems',
        metric: '−25%',
        metricLabel: 'turnaround on recurring issues',
    },
    {
        id: 'hplc-touch-ui',
        section: 'systems',
        title: 'HPLC Instrument Touch UI',
        context: "Sensorama Technologies (a professor's startup) · Jun–Jul 2024",
        how: 'Built the touch interface for a stand-alone HPLC lab instrument on an ESP32 with a touch display, including data QA, plus SD-card storage for multiple user profiles.',
        stack: ['Arduino C', 'ESP32', 'LVGL', 'TFT_eSPI', 'SquareLine Studio'],
        result: 'Awarded a Letter of Recommendation.',
        links: {},
        status: 'shipped',
    },

    // ── C. Machine learning ──
    {
        id: 'image-classifiers',
        section: 'ml',
        title: 'Image Classifiers: CIFAR-100',
        context: 'Guide: Prof. Biplab Banerjee, IIT Bombay · 2024',
        problem: 'Improve classification accuracy on CIFAR-100.',
        how: 'Benchmarked ResNet-18 and DenseNet, then an EfficientNet-B7 backbone integrated with a vision transformer and multi-head attention, with 12+ regularisers including DropBlock.',
        stack: ['Python', 'CNNs', 'ViT'],
        result: '12% and 19% accuracy gains with ResNet-18 and DenseNet; 27% with the EfficientNet-B7 + ViT hybrid.',
        links: {},
        status: 'shipped',
    },
    {
        id: 'satellite-classification',
        section: 'ml',
        title: 'Satellite Image Classification',
        context: 'Guide: Prof. Biplab Banerjee, IIT Bombay · 2024',
        how: 'Compared 12+ dropping/regularisation methods (Dropout, SpatialDropout, mainly DropBlock) on CNN architectures.',
        stack: ['Python', 'CNNs'],
        result: '98.5% accuracy; DropBlock added 1.5–2%.',
        links: {},
        status: 'shipped',
    },
    {
        id: 'movie-match',
        section: 'ml',
        title: 'Movie Match',
        context: 'Self-project · 2024',
        problem: 'Genre-based movie recommender.',
        how: 'Preprocessed 7K records with NumPy and pandas; NLTK + Multinomial Naive Bayes for genre sentiment analysis (98.77% accuracy); Flask web interface using CountVectorizer and cosine similarity.',
        stack: ['Python', 'NumPy', 'pandas', 'NLTK', 'scikit-learn', 'Flask'],
        links: {},
        status: 'shipped',
    },

    // ── D. Full-stack & algorithms ──
    {
        id: 'track-opts',
        section: 'fullstack',
        title: 'Track Opts',
        context: 'Self-project · 2024',
        how: 'Flight route optimiser using dynamic programming and A* search to minimise travel time and cost.',
        stack: ['Python', 'A*', 'Dynamic programming'],
        result: 'About 20% lower travel time and cost across 200+ distance and time constraints.',
        links: {},
        status: 'shipped',
    },
    {
        id: 'opportunity-hub',
        section: 'fullstack',
        title: 'Opportunity Hub',
        context: 'NullClass · 2024',
        how: 'Full-stack job portal connecting students with internships, with an admin panel.',
        stack: ['MongoDB', 'Express', 'React', 'Node', 'Redux', 'Firebase Auth'],
        links: {},
        status: 'shipped',
    },
    {
        id: 'job-analytics',
        section: 'fullstack',
        title: 'Real-time Job Analytics Portal',
        context: 'NullClass (data analyst) · Jul 2024',
        how: 'Analysed 1.6M records with NumPy and pandas; 30+ Tableau charts and filters.',
        stack: ['Python', 'NumPy', 'pandas', 'Tableau'],
        result: 'Cut search time by 25%. Letter of Recommendation.',
        links: {},
        status: 'shipped',
    },
    {
        id: 'lawmatrix',
        section: 'fullstack',
        title: 'LawMatrix web app',
        // TODO(prashasti): end date
        context: 'Web developer · from Aug 2024',
        how: 'React components with REST API integration; Jest unit tests for 50+ components.',
        stack: ['React', 'REST', 'Jest'],
        links: {},
        status: 'shipped',
    },
    {
        id: 'ncc-website',
        section: 'fullstack',
        title: 'NCC IIT Bombay website',
        context: 'Web secretary · 2022–23',
        how: 'Owned the site; added Book of Record and FAQ pages.',
        stack: [],
        result: 'Increased visitors by 50%.',
        // TODO(prashasti): URL
        links: {},
        status: 'shipped',
    },

    // ── E. Independent case studies ──
    {
        id: 'shadow-project',
        section: 'product-thinking',
        caseStudy: true,
        title: "Founder's Office Shadow Project",
        context: 'Quick-commerce · 2026',
        problem: 'How would a Founder’s Office run a high-burn, multi-city quick-commerce startup?',
        how: 'Modelled unit economics of 8 dark stores; wrote decision memos on trade-offs and SOPs, designed KPI dashboards for a weekly CEO review, and drafted a 30-60-90 day roadmap.',
        // TODO(prashasti): add stack/tools used
        stack: [],
        result: 'Identified an estimated 18% burn inefficiency and city-level execution gaps.',
        links: {},
        status: 'shipped',
    },
    {
        id: 'ceo-ai-agent',
        section: 'product-thinking',
        caseStudy: true,
        title: 'CEO AI Agent',
        context: 'Quick-commerce · 2026',
        problem: 'Too many operational metrics, across too many functions, for one CEO to review every day.',
        how: 'n8n workflow that pulls operational metrics from Google Sheets, detects day-over-day changes, uses OpenAI to analyse them with risk scoring and prioritisation, and generates executive briefs.',
        stack: ['n8n', 'OpenAI', 'Google Sheets'],
        links: {},
        detail: '/projects/zepto-ceo-ai',
        status: 'shipped',
    },
    {
        id: 'efficiency-audit',
        section: 'product-thinking',
        caseStudy: true,
        title: 'Efficiency Audit + KPI framework',
        context: 'Quick-commerce · 2026',
        problem: 'Where does a quick-commerce company leak cost across fleet, inventory and support?',
        how: 'Modelled cost leakage across delivery, perishables and refunds; designed dynamic batching, markdown pricing and AI refund validation with risk-tier scoring; proposed a KPI and ownership framework for city-level accountability.',
        // TODO(prashasti): add stack/tools used
        stack: [],
        links: {},
        detail: '/zepto-audit',
        status: 'shipped',
    },
];

export const projectCount = projects.length;
export const featuredProjects = projects
    .filter((p) => p.featured)
    .sort((a, b) => a.featured - b.featured);
export const projectsBySection = (sectionId) => projects.filter((p) => p.section === sectionId);
