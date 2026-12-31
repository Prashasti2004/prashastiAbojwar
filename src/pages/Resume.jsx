import './Resume.css';
import { Download } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import Highlight from '../components/Highlight';

import resumePDF from '../assets/Prashasti_resume.pdf';

const Resume = () => {
    return (
        <div className="page-resume">
            <div className="container">
                <FadeIn>
                    <header className="resume-header">
                        <div className="resume-header-copy">
                            <p className="eyebrow">Journey · résumé</p>
                            <h1 className="display-xl resume-title">
                                From field failures <Highlight>to AI workflows.</Highlight>
                            </h1>
                            <p className="lead resume-subtitle">Finding root causes and building the fix, close to the customer.</p>
                        </div>
                        <a href={resumePDF} download="Prashasti_Resume.pdf" className="btn btn-primary">
                            <Download size={18} strokeWidth={1.75} aria-hidden="true" />
                            Download PDF
                        </a>
                    </header>
                </FadeIn>

                <div className="resume-paper">
                    {/* Education */}
                    <FadeIn delay={0.05}>
                        <section className="resume-section">
                            <h2>Education</h2>
                            <div className="resume-item education-item">
                                <div className="resume-item-header">
                                    <h3>Bachelor of Technology (B.Tech) - Aerospace Engineering</h3>
                                    <span>2021 - 2025</span>
                                </div>
                                <p className="company-name">Indian Institute of Technology Bombay (IIT Bombay)</p>
                            </div>
                        </section>
                    </FadeIn>

                    {/* Professional Experience */}
                    <FadeIn delay={0.1}>
                        <section className="resume-section">
                            <h2>Professional Experience</h2>

                            <div className="resume-item">
                                <div className="resume-item-header">
                                    <h3>Product Manager</h3>
                                    <span>Jul 2026 – Nov 2026</span>
                                </div>
                                <p className="company-name">Epifi Technologies (Tetriz.ai), Bengaluru</p>
                                <ul>
                                    <li>Built a lead pipeline (Sales Navigator → Apollo → HubSpot) across 6.2K+ leads, matching identities across 4 sources</li>
                                    <li>Set up HubSpot (9-stage pipeline, Apollo sync) and automated daily reporting to Slack with Google Apps Script</li>
                                    <li>Designed lead scoring with a quality gate before CRM entry; caught a bug inflating priority for 32 records</li>
                                    <li>Built an LLM content engine that turns daily trend signals into fact-checked drafts for human approval</li>
                                    <li className="resume-impact">
                                        <strong>Impact:</strong> Fixed broken A/B tests (variants never split, bot opens inflated), then lifted replies 0.2% → 1.2% in a month
                                    </li>
                                </ul>
                            </div>

                            <div className="resume-item">
                                <div className="resume-item-header">
                                    <h3>Software Developer</h3>
                                    <span>Jun 2025 – Jul 2026</span>
                                </div>
                                <p className="company-name">Geminus Tech (client: Toshiba), Pune</p>
                                <ul>
                                    <li>Diagnosed production field failures in enterprise NVMe SSDs by analysing firmware logs</li>
                                    <li>Handled client escalations on NVMe protocol bottlenecks with Toshiba’s engineering team</li>
                                    <li>Supported pre-release validation of firmware with Toshiba’s engineering team</li>
                                    <li className="resume-impact">
                                        <strong>Impact:</strong> Built a root-cause debugging workflow for recurring issues, cutting turnaround time by 25%
                                    </li>
                                </ul>
                            </div>

                            <div className="resume-item">
                                <div className="resume-item-header">
                                    <h3>Software Developer Intern</h3>
                                    <span>Jun 2024 – Jul 2024</span>
                                </div>
                                <p className="company-name">Sensorama Technologies</p>
                                <ul>
                                    <li>Redesigned the touch interface of an HPLC lab instrument</li>
                                    <li>Added multi-user profile storage</li>
                                    <li className="resume-impact">
                                        <strong>Impact:</strong> Earned a Letter of Recommendation
                                    </li>
                                </ul>
                            </div>
                        </section>
                    </FadeIn>

                    {/* Key Projects */}
                    <FadeIn delay={0.2}>
                        <section className="resume-section">
                            <h2>Key Projects</h2>

                            <div className="resume-item">
                                <div className="resume-item-header">
                                    <h3>Mic Drop: AI speech coaching web app</h3>
                                    <span>Dec 2026 – present</span>
                                </div>
                                <p className="company-name">2-person team</p>
                                <ul>
                                    <li>Co-building a <a href="https://mic-drop-coral.vercel.app" target="_blank" rel="noopener noreferrer">live app</a> scoring speech on 5 skills; 35 of 97 merged PRs, 59 reviews</li>
                                    <li>Built the recording flow: browser capture (Web Audio), on-device storage (IndexedDB), upload and retry</li>
                                    <li>Wrote Melody and Volume scoring in Python (NumPy, Praat), normalised to each speaker’s own voice</li>
                                </ul>
                            </div>

                            <div className="resume-item">
                                <div className="resume-item-header">
                                    <h3>Image Classification: CIFAR-100</h3>
                                    <span>2024</span>
                                </div>
                                <p className="company-name">IIT Bombay · Guide: Prof. Biplab Banerjee</p>
                                <ul>
                                    <li>Benchmarked CNN and EfficientNet + ViT hybrids with 12+ regularisers (incl. DropBlock)</li>
                                    <li className="resume-impact">
                                        <strong>Impact:</strong> Up to 27% accuracy gain on CIFAR-100
                                    </li>
                                </ul>
                            </div>

                            <div className="resume-item">
                                <div className="resume-item-header">
                                    <h3>Satellite Image Classification</h3>
                                    <span>2024</span>
                                </div>
                                <p className="company-name">IIT Bombay · Guide: Prof. Biplab Banerjee</p>
                                <ul>
                                    <li>Compared dropping and regularisation methods, mainly DropBlock, on CNN architectures</li>
                                    <li className="resume-impact">
                                        <strong>Impact:</strong> 98.5% accuracy
                                    </li>
                                </ul>
                            </div>

                            <div className="resume-item">
                                <div className="resume-item-header">
                                    <h3>Track Opts | Self-Project</h3>
                                    <span>2024</span>
                                </div>
                                <p className="item-tagline">Flight route optimiser minimising travel time and cost</p>
                                <ul>
                                    <li>Used dynamic programming and A* search to optimise routes</li>
                                    <li>About 20% lower travel time and cost across 200+ distance and time constraints</li>
                                </ul>
                            </div>

                            <div className="resume-item">
                                <div className="resume-item-header">
                                    <h3>Movie Match | Self-Project</h3>
                                    <span>2024</span>
                                </div>
                                <p className="item-tagline">Genre-based movie recommender</p>
                                <ul>
                                    <li>Preprocessed 7K records with NumPy and pandas; NLTK + Multinomial Naive Bayes for genre sentiment analysis (98.77% accuracy)</li>
                                    <li>Flask web interface using CountVectorizer and cosine similarity</li>
                                </ul>
                            </div>

                            <div className="resume-item">
                                <div className="resume-item-header">
                                    <h3>Opportunity Hub | NullClass</h3>
                                    <span>2024</span>
                                </div>
                                <p className="item-tagline">Full-stack job portal connecting students with internships, with an admin panel</p>
                                <ul>
                                    <li>Built with MongoDB, Express, React, Node, Redux and Firebase Auth</li>
                                </ul>
                            </div>


                            <div className="resume-item">
                                <div className="resume-item-header">
                                    <h3>Founder's Office Shadow Project | Quick-Commerce <span className="case-study-label">Independent case study</span></h3>
                                    <span>2026</span>
                                </div>
                                <p className="item-tagline">Simulated end-to-end Founder's Office ownership for a high-burn, multi-city quick-commerce startup</p>
                                <ul>
                                    <li>Modelled unit economics of 8 dark stores, identifying an estimated 18% burn inefficiency & city-level execution gaps</li>
                                    <li>Authored decision memos outlining trade-offs, SOPs & built KPI dashboards for weekly CEO reviews</li>
                                    <li>Drafted a 30-60-90 day roadmap with a modelled 12–15% cost optimisation & improved store-level CM</li>
                                </ul>
                            </div>

                            <div className="resume-item">
                                <div className="resume-item-header">
                                    <h3>AI System to Reduce CEO Cognitive Load <span className="case-study-label">Independent case study</span></h3>
                                    <span>2026</span>
                                </div>
                                <p className="item-tagline">Built an AI-powered executive agent using n8n to reduce decision fatigue and reporting overload</p>
                                <ul>
                                    <li>Converted raw operational metrics across 5+ functions into weekly executive summaries and briefs</li>
                                    <li>Designed risk-scoring & prioritization logic to flag high-impact issues requiring immediate attention</li>
                                    <li>Built with n8n, OpenAI and Google Sheets; runs end to end from raw metrics to a ready-to-read brief with prioritised decisions</li>
                                </ul>
                            </div>

                            <div className="resume-item">
                                <div className="resume-item-header">
                                    <h3>Startup Efficiency Audit <span className="case-study-label">Independent case study</span></h3>
                                    <span>2026</span>
                                </div>
                                <p className="item-tagline">Conducted structured operational audit to improve unit economics with fleet, inventory & support functions</p>
                                <ul>
                                    <li>Modelled cost leakage across delivery, perishables & refunds, estimating 15–56% efficiency improvements</li>
                                    <li>Designed dynamic batching, markdown pricing & AI refund validation with risk-tier scoring (modelled +11pt gross margin)</li>
                                    <li>Built KPI and ownership framework shifting from founder-centric to scalable, city-level accountability</li>
                                </ul>
                            </div>
                        </section>
                    </FadeIn>

                    {/* Leadership Roles */}
                    <FadeIn delay={0.3}>
                        <section className="resume-section">
                            <h2>Leadership Roles</h2>

                            <div className="resume-item">
                                <div className="resume-item-header">
                                    <h3>NCC IIT Bombay</h3>
                                    <span>2022 - 2024</span>
                                </div>
                                <p className="company-name">Media Head (2023-2024) | Web Secretary (2022-2023)</p>
                                <p className="item-tagline">Spearheaded 30+ member 3-tier council | Decorated with Cadet under Officer rank, 2nd highest rank NCC</p>
                                
                                <div className="leadership-subsections">
                                    <div className="leadership-subsection">
                                        <h4>Leadership</h4>
                                        <ul>
                                            <li>Led 70+ cadets as Company Captain, securing First position in overall Championship</li>
                                            <li>Appointed Contingent Commander, leading 70+ cadets on 74th Republic Day Parade</li>
                                        </ul>
                                    </div>
                                    <div className="leadership-subsection">
                                        <h4>Management</h4>
                                        <ul>
                                            <li>Organized 20+ events & Annual Training Camp-410 impacting 500+ cadets and institute</li>
                                            <li>Initiated Media Championship with 5+ genres and workshops for broad exposure</li>
                                            <li>Added Book of Record & FAQ page, increasing visitors by 50% & boosting engagement</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            <div className="resume-item">
                                <div className="resume-item-header">
                                    <h3>Indian Games Kabaddi Captain</h3>
                                    <span>2022 - 2024</span>
                                </div>
                                <p className="item-tagline">Coordinated with Indian Games Secy for team management, ensuring logistics, training and participation</p>
                                <ul>
                                    <li>Pioneered first-ever girls kabaddi team at IIT Bombay, securing silver at Avhan, IIT Bombay’s Sports Fest</li>
                                    <li>Achieved 1st runner-up position at Udghosh, India’s largest college sports fest with team collaboration</li>
                                </ul>
                            </div>
                        </section>
                    </FadeIn>

                    {/* Accolades & Extra Curriculars */}
                    <FadeIn delay={0.4}>
                        <section className="resume-section">
                            <h2>Accolades & Extra Curriculars</h2>

                            <div className="accolades-grid">
                                <div className="accolade-card">
                                    <h3>Scholastic</h3>
                                    <p>Achieved <strong>99.27 percentile</strong> in MHT CET 2021 – PCM out of over 0.19 million candidates nationwide</p>
                                </div>

                                <div className="accolade-card">
                                    <h3>Skills</h3>
                                    <div className="skills-badge-list">
                                        <div className="skill-group">
                                            <span className="skill-label">Languages:</span> Python | TypeScript | C | C++ | SQL
                                        </div>
                                        <div className="skill-group">
                                            <span className="skill-label">AI:</span> LLM APIs (OpenAI, Groq, Claude) | Whisper | prompt design | output validation | n8n agents | CNNs | ViTs
                                        </div>
                                        <div className="skill-group">
                                            <span className="skill-label">Backend & Web:</span> Next.js | React | Node.js | Tailwind CSS | Web Audio API | IndexedDB | REST APIs | NumPy | Praat
                                        </div>
                                        <div className="skill-group">
                                            <span className="skill-label">Systems:</span> NVMe SSD firmware | log-based debugging | root-cause analysis
                                        </div>
                                        <div className="skill-group">
                                            <span className="skill-label">Tools:</span> Git & GitHub | Claude Code | Google Apps Script | HubSpot | Apollo.io | Tableau
                                        </div>
                                    </div>
                                </div>

                                <div className="accolade-card">
                                    <h3>NCC</h3>
                                    <ul>
                                        <li>Attained ‘A’ grade in the B and C certificate exam</li>
                                        <li>Performed Guard of Honour for all 3 retired chiefs</li>
                                    </ul>
                                </div>

                                <div className="accolade-card">
                                    <h3>Cultural</h3>
                                    <ul>
                                        <li>Special Mention as Cult Person of the year at NCC</li>
                                        <li>Silver in lifestyle General Championship in NCC</li>
                                    </ul>
                                </div>

                                <div className="accolade-card full-width">
                                    <h3>Social</h3>
                                    <ul>
                                        <li>Mentored 200+ students at Navodaya Vidyalaya</li>
                                        <li>Led 30+ team turn 1000+ plastic bottle - ecobricks</li>
                                    </ul>
                                </div>
                            </div>
                        </section>
                    </FadeIn>
                </div>
            </div>
        </div>
    );
};

export default Resume;

