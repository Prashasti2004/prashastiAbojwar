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
import { featuredProjects, buildingProjects, shippedCount } from '../data/projects';

const GITHUB_URL = 'https://github.com/Prashasti2004';

// Sticky-note facts scattered around the portrait. They straighten as the hero scrolls away.
const NOTES = [
    { id: 'iit', big: 'IIT Bombay', small: "B.Tech Aerospace '25", tone: 'night', rotate: -6, pos: 'n-tl' },
    { id: 'nvme', big: 'NVMe', small: 'SSD firmware for Toshiba', tone: 'sage', rotate: 5, pos: 'n-tr' },
    { id: 'gtm', big: '5×', small: 'outbound reply rate, AI GTM engine', tone: 'marigold', rotate: 3, pos: 'n-bl' },
    { id: 'shipped', big: String(shippedCount), small: 'projects shipped', tone: 'paper', rotate: -3, pos: 'n-br' },
];

const EXPERIENCE = [
    {
        role: 'Product Manager',
        org: 'Tetriz (Epifi)',
        dates: 'Jul – Nov 2026',
        text: 'Built and owned an AI GTM engine across 6.2K+ leads.',
        pill: '0.2% → 1.2% reply rate',
    },
    {
        role: 'Software Engineer',
        org: 'Geminus Tech (client: Toshiba)',
        dates: 'Jun 2025 – Jul 2026',
        text: 'NVMe SSD firmware: root-cause debugging from firmware logs and protocol bottlenecks.',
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
                            <span><strong>Now</strong> · building AI agents of my own</span>
                        </p>
                    </FadeIn>
                    <FadeIn delay={0.05}>
                        <p className="hero-hello">Hi, I’m <strong>Prashasti Abojwar</strong> —</p>
                        <h1 className="display-xl hero-title">
                            I build products end to end, from the code to the <Highlight>customer.</Highlight>
                        </h1>
                    </FadeIn>
                    <FadeIn delay={0.1}>
                        <p className="lead hero-lead">
                            As a software engineer I wrote NVMe SSD firmware for Toshiba and trained deep learning
                            models at IIT Bombay. As a product manager at Tetriz I built and owned an AI-driven
                            go-to-market engine that lifted outbound reply rates 5x. Right now I’m building AI agents
                            of my own and looking for the next problem to take 0→1.
                        </p>
                    </FadeIn>
                    <FadeIn delay={0.15}>
                        <div className="hero-actions">
                            <Link to="/projects" className="btn btn-primary">
                                See what I’ve built <ArrowRight className="arrow" size={18} strokeWidth={1.75} aria-hidden="true" />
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
                        <p className="mono hero-roles">SOFTWARE ENGINEER · AI BUILDER · PRODUCT</p>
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
                        <SectionHeader num="01" eyebrow="Selected work" title={<>Code, models <em>and customers</em></>} />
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
                            <SectionHeader num="02" eyebrow="Experience" title={<>Engineer <em>and</em> product owner</>} />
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

            {/* ── Currently building ──────────────────────────────── */}
            <section className="container home-section">
                <div className="section-row">
                    <FadeIn>
                        <SectionHeader num="03" eyebrow="Currently building" title={<>On the <Highlight>workbench</Highlight></>} />
                    </FadeIn>
                </div>
                <div className="building-grid">
                    {buildingProjects.map((p, i) => (
                        <FadeIn key={p.id} delay={i * 0.07}>
                            <Link to={`/projects#${p.id}`} className="building-card">
                                <span className={`tag ${p.status === 'in-progress' ? 'tag-marigold' : 'tag-sage'}`}>
                                    {p.status === 'in-progress' ? 'In progress' : 'Shipped'}
                                </span>
                                <h3 className="building-title">{p.title}</h3>
                                {p.summary && <span className="building-desc">{p.summary}</span>}
                                <span className="building-arrow" aria-hidden="true">
                                    <ArrowUpRight size={18} strokeWidth={1.75} />
                                </span>
                            </Link>
                        </FadeIn>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
