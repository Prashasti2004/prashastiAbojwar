import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import './Home.css';
import FadeIn from '../components/FadeIn';
import Highlight from '../components/Highlight';
import SectionHeader from '../components/SectionHeader';
import CaseFileCard from '../components/CaseFileCard';
import profileImage from '../assets/profile.png';
import resumePDF from '../assets/Prashasti_resume.pdf';
import { featuredProjects, projectCount } from '../data/projects';

const GITHUB_URL = 'https://github.com/Prashasti2004';

// Sticky-note facts scattered around the portrait. They straighten as the hero scrolls away.
const NOTES = [
    { id: 'iit', big: 'IIT Bombay', small: "B.Tech Aerospace '25", tone: 'night', rotate: -6, pos: 'n-tl' },
    { id: 'nvme', big: 'NVMe', small: 'SSD firmware for Toshiba', tone: 'sage', rotate: 5, pos: 'n-tr' },
    { id: 'gtm', big: '1.2%', small: 'reply rate, up from 0.2%', tone: 'marigold', rotate: 3, pos: 'n-bl' },
    { id: 'projects', big: String(projectCount), small: 'projects on this site', tone: 'paper', rotate: -3, pos: 'n-br' },
];

const EXPERIENCE = [
    {
        role: 'Product Manager',
        org: 'Epifi Technologies (Tetriz.ai)',
        dates: 'Jul 2026 – Nov 2026',
        text: 'Built the go-to-market engine the sales team used: lead pipeline, scoring, reporting and AI content.',
        pill: '0.2% → 1.2% reply rate',
    },
    {
        role: 'Software Developer',
        org: 'Geminus Tech (client: Toshiba)',
        dates: 'Jun 2025 – Jul 2026',
        text: 'Diagnosed production SSD failures from firmware logs and handled client escalations.',
        pill: '−25% issue turnaround',
    },
];

const StickyNote = ({ note, progress, reduce }) => {
    const rotate = useTransform(progress, [0, 0.5], [note.rotate, 0]);
    return (
        <motion.div
            className={`sticky-note tone-${note.tone} ${note.pos}`}
            style={reduce ? { rotate: note.rotate } : { rotate }}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
        >
            <span className="mono note-big">{note.big}</span>
            <span className="note-small">{note.small}</span>
        </motion.div>
    );
};

const Home = () => {
    const heroRef = useRef(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });

    return (
        <div className="page-home">
            {/* ── Hero ─────────────────────────────────────────────── */}
            <section className="hero container" ref={heroRef}>
                <div className="hero-copy">
                    <FadeIn>
                        <p className="status-pill">
                            <span className="status-dot" aria-hidden="true" />
                            <span><strong>Now</strong> · building Mic Drop, an AI speech coach</span>
                        </p>
                    </FadeIn>
                    <FadeIn delay={0.05}>
                        <p className="hero-hello">Hi, I’m <strong>Prashasti Abojwar</strong>.</p>
                        <h1 className="display-xl hero-title">
                            I find what’s broken for customers, then <Highlight>build the fix.</Highlight>
                        </h1>
                    </FadeIn>
                    <FadeIn delay={0.1}>
                        <p className="lead hero-lead">
                            At Geminus Tech I debugged production SSD failures and handled client escalations for
                            Toshiba. At Tetriz I built the AI workflows behind its go-to-market: the lead pipeline,
                            scoring, reporting and content engine its sales team used.
                        </p>
                    </FadeIn>
                    <FadeIn delay={0.15}>
                        <div className="hero-actions">
                            <Link to="/projects" className="btn btn-primary">
                                See the problems I’ve solved <ArrowRight className="arrow" size={18} strokeWidth={1.75} aria-hidden="true" />
                            </Link>
                            <a href={resumePDF} download="Prashasti_Resume.pdf" className="btn btn-secondary">
                                <Download size={18} strokeWidth={1.75} aria-hidden="true" /> Résumé PDF
                            </a>
                            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="text-link">
                                GitHub <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                            </a>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <p className="mono hero-roles">ROOT CAUSES · CLIENT ESCALATIONS · AI WORKFLOWS</p>
                    </FadeIn>
                </div>

                <div className="hero-visual">
                    <div className="portrait">
                        <div className="portrait-stage">
                            <div className="portrait-outline" aria-hidden="true" />
                            <div className="portrait-arch">
                                <img src={profileImage} alt="Prashasti Abojwar" className="portrait-img" />
                            </div>
                        </div>
                        {NOTES.map((note) => (
                            <StickyNote key={note.id} note={note} progress={scrollYProgress} reduce={reduce} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Where I've built ────────────────────────────────── */}
            <section className="band proof-strip" aria-label="Where I’ve built">
                <div className="container proof-inner">
                    <p className="eyebrow">Where I’ve built</p>
                    <span>Tetriz (Epifi)</span>
                    <span>Geminus Tech × Toshiba</span>
                    <span>Sensorama Technologies</span>
                    <span>IIT Bombay</span>
                </div>
            </section>

            {/* ── Selected work ───────────────────────────────────── */}
            <section className="container home-section">
                <div className="section-row">
                    <FadeIn>
                        <SectionHeader num="01" eyebrow="Selected work" title={<>Problem first, <em>then the fix</em></>} />
                    </FadeIn>
                    <FadeIn delay={0.05}>
                        <Link to="/projects" className="text-link">
                            All work <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                        </Link>
                    </FadeIn>
                </div>
                <div className="case-grid">
                    {featuredProjects.map((p, i) => (
                        <FadeIn key={p.id} delay={i * 0.07}>
                            <CaseFileCard
                                number={i + 1}
                                category={p.type}
                                title={p.title}
                                description={p.summary}
                                metric={p.metric}
                                metricLabel={p.metricLabel}
                                to={`/projects#${p.id}`}
                            />
                        </FadeIn>
                    ))}
                </div>
            </section>

            {/* ── Experience ──────────────────────────────────────── */}
            <section className="band">
                <div className="container home-section">
                    <div className="section-row">
                        <FadeIn>
                            <SectionHeader num="02" eyebrow="Experience" title={<>Close to the <em>customer</em></>} />
                        </FadeIn>
                        <FadeIn delay={0.05}>
                            <Link to="/resume" className="text-link">
                                Full journey <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                            </Link>
                        </FadeIn>
                    </div>
                    <div className="experience-grid">
                        {EXPERIENCE.map((e, i) => (
                            <FadeIn key={e.role} delay={i * 0.07}>
                                <Link to="/resume" className="experience-card">
                                    <span className="mono experience-dates">{e.dates.toUpperCase()}</span>
                                    <h3 className="experience-role">{e.role}</h3>
                                    <span className="experience-org">{e.org}</span>
                                    <span className="experience-text">{e.text}</span>
                                    <span className="impact-pill">{e.pill}</span>
                                </Link>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
