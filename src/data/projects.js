// Single source of truth for every project shown on the site.
// Used by Home (featured + "Currently building") and Projects (all sections).
//
// Fields
//   id          anchor id, used in /projects#<id>
//   section     one of the SECTIONS ids below
//   title, context ("org / guide · year")
//   problem, how, result   (result only when there is a real one)
//   stack       array of tag chips
//   links       { github, demo, post } — only add links that exist
//   detail      internal route to a full case-study page (optional)
//   status      'shipped' | 'in-progress'
//   nda         true → shows a "Details under NDA" note
//   caseStudy   true → shows an "Independent case study" label
//   summary     one-liner used on Home cards
//   type, impact, metric, metricLabel   used by the case-file cards on Home (featured only)

export const SECTIONS = [
    { id: 'product-ai', nav: 'Product & AI', title: 'Product & AI systems', subtitle: 'Built and owned' },
    { id: 'ml', nav: 'ML', title: 'Machine learning' },
    { id: 'systems', nav: 'Systems', title: 'Systems & embedded' },
    { id: 'fullstack', nav: 'Full-stack & Algorithms', title: 'Full-stack & algorithms' },
    {
        id: 'product-thinking',
        nav: 'Product Thinking',
        title: 'Product thinking: independent case studies',
        note: 'Self-initiated case studies built on public information. Not affiliated with or commissioned by any company named.',
    },
];

export const projects = [
    // ── A. Product & AI systems ──────────────────────────────────────────
    {
        id: 'gtm-engine',
        section: 'product-ai',
        title: 'GTM Automation Engine',
        context: 'Tetriz (formerly Epifi) · 2026',
        problem: 'Outbound sales needed a pipeline from lead discovery to demo without manual steps.',
        how: 'Claude-driven automation over a lead database, an outbound pipeline (Sales Navigator → Apollo → HubSpot), a lead scoring engine, and an AI content engine that turns daily trend signals into fact-checked blog and LinkedIn posts.',
        stack: ['Claude', 'Sales Navigator', 'Apollo', 'HubSpot'],
        result: 'Run on 6.2K+ ICP leads; outbound reply rate rose about 5x (0.2% → 1.2%) in a month; 35K+ organic views on a single reel.',
        links: {},
        status: 'shipped',
        featured: true,
        summary: 'Claude-driven outbound pipeline, lead scoring and AI content engine, built and owned end to end.',
        type: 'Product + AI',
        impact: 'Reply rate 0.2% → 1.2% across 6.2K+ leads',
        metric: '5×',
        metricLabel: 'outbound reply rate (0.2% → 1.2%)',
    },
    {
        id: 'tetriz-oss',
        section: 'product-ai',
        title: 'Tetriz open-source tools (contributor)',
        context: 'Tetriz · 2026',
        problem: 'Developer tools for teams using AI coding agents.',
        how: 'tetriz-harness (Go; recommends and distributes rules, skills, hooks and agents for AI coding harnesses), agent-desk (TypeScript; macOS menu bar app showing AI coding sessions and what agents load), session-intelligence (Go; analyses prompting habits on your own LLM).',
        stack: ['Go', 'TypeScript'],
        // TODO(prashasti): link my own PRs
        links: { github: 'https://github.com/tetriz-ai' },
        status: 'shipped',
    },
    {
        id: 'sourcing-agent',
        section: 'product-ai',
        title: 'Sourcing Agent',
        context: 'Self-project · 2026',
        // TODO(prashasti): what it sources and how
        summary: null,
        stack: [],
        links: { post: 'https://lnkd.in/p/dCBqzXyp' },
        status: 'shipped',
        building: true,
    },
    {
        id: 'legal-rag',
        section: 'product-ai',
        // TODO(prashasti): final name, repo link
        title: 'Legal RAG Assistant',
        context: 'With a friend · In progress',
        how: 'A legal research assistant using retrieval-augmented generation.',
        summary: 'A legal research assistant using retrieval-augmented generation.',
        stack: ['RAG', 'LLM'],
        links: {},
        status: 'in-progress',
        building: true,
    },
    {
        id: 'mic-drop',
        section: 'product-ai',
        title: 'Mic Drop',
        context: 'With a friend · In progress',
        how: 'An app with exercises that improve communication skills.',
        summary: 'An app with exercises that improve communication skills.',
        // TODO(prashasti): stack, repo link
        stack: [],
        links: {},
        status: 'in-progress',
        building: true,
    },

    // ── B. Machine learning ──────────────────────────────────────────────
    {
        id: 'image-classifiers',
        section: 'ml',
        title: 'Image Classifiers: CIFAR-100',
        context: 'Guide: Prof. Biplab Banerjee, IIT Bombay · 2024',
        problem: 'Improve classification accuracy on CIFAR-100.',
        how: 'Benchmarked ResNet-18 and DenseNet, then an EfficientNet-B7 backbone integrated with a vision transformer and multi-head attention.',
        stack: ['Python', 'CNNs', 'ViT'],
        result: '12% and 19% accuracy gains with ResNet-18 and DenseNet; 27% with the EfficientNet-B7 + ViT hybrid.',
        links: {},
        status: 'shipped',
        featured: true,
        summary: 'Benchmarked CNNs on CIFAR-100, then built an EfficientNet-B7 + vision transformer hybrid.',
        type: 'ML',
        impact: '+27% accuracy with EfficientNet-B7 + ViT',
        metric: '+27%',
        metricLabel: 'accuracy with EfficientNet-B7 + ViT',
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

    // ── C. Systems & embedded ────────────────────────────────────────────
    {
        id: 'nvme-firmware',
        section: 'systems',
        title: 'NVMe SSD Firmware',
        context: 'Geminus Tech (client: Toshiba Software India) · Jun 2025 – Jul 2026',
        problem: 'Frontend firmware layer for NVMe SSDs in production.',
        how: 'Diagnosed post-launch failures from firmware logs, built root-cause debugging workflows, and found NVMe protocol bottlenecks behind recurring escalations. Worked with SPDK, DPDK and Linux kernel internals; member of an AI research team exploring storage for AI workloads.',
        stack: ['C', 'NVMe', 'SPDK', 'DPDK', 'Linux'],
        result: 'Cut turnaround on recurring firmware issues by 25%.',
        links: {},
        status: 'shipped',
        nda: true,
        featured: true,
        summary: 'Frontend firmware for production NVMe SSDs: log-driven root-cause debugging and protocol bottlenecks.',
        type: 'Systems',
        impact: 'Cut turnaround on recurring issues by 25%',
        metric: '−25%',
        metricLabel: 'turnaround on recurring firmware issues',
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

    // ── D. Full-stack & algorithms ───────────────────────────────────────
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

    // ── E. Product thinking: independent case studies ────────────────────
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

export const featuredProjects = projects.filter((p) => p.featured);
export const buildingProjects = projects.filter((p) => p.building);
export const shippedCount = projects.filter((p) => p.status === 'shipped').length;
export const projectsBySection = (sectionId) => projects.filter((p) => p.section === sectionId);
