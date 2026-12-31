import { useEffect, useRef, useState } from 'react';
import { Check, Clock, Copy, Download, MapPin } from 'lucide-react';
import './Contact.css';
import FadeIn from '../components/FadeIn';
import Highlight from '../components/Highlight';
import resumePDF from '../assets/Prashasti_resume.pdf';

const EMAIL = 'prabojwasti@gmail.com';

const LinkedInIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
    </svg>
);

const GithubIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
);

// Reasons drawn from the work on this site.
const REASONS = [
    ['You have a hard problem', 'and a customer who needs it solved.'],
    ['You want to build something together', 'from the first commit to the first users.'],
    ['You’re thinking about AI agents or GTM automation', 'and want to compare notes.'],
    ['You just want to swap notes', 'on firmware, models or startups.'],
];

const Contact = () => {
    const [copied, setCopied] = useState(false);
    const timer = useRef(null);

    useEffect(() => () => clearTimeout(timer.current), []);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
            setCopied(true);
            clearTimeout(timer.current);
            timer.current = setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${EMAIL}`;
        }
    };

    return (
        <div className="page-contact">
            <section className="container contact-grid">
                <div className="contact-main">
                    <FadeIn>
                        <p className="eyebrow">Contact</p>
                    </FadeIn>
                    <FadeIn delay={0.05}>
                        <h1 className="display-xl contact-title">
                            Tell me what’s <Highlight>not working.</Highlight>
                        </h1>
                    </FadeIn>
                    <FadeIn delay={0.1}>
                        <p className="lead contact-lead">
                            I like problems where a customer is stuck and the cause isn’t obvious yet. If you’re
                            working on one, reach out.
                        </p>
                    </FadeIn>

                    <FadeIn delay={0.12}>
                        <ul className="contact-facts" aria-label="Location and availability">
                            <li><MapPin size={18} strokeWidth={1.75} aria-hidden="true" /> Bengaluru</li>
                            <li><Clock size={18} strokeWidth={1.75} aria-hidden="true" /> Available immediately</li>
                        </ul>
                    </FadeIn>

                    <FadeIn delay={0.15}>
                        <div className="copy-email">
                            <label htmlFor="contact-email" className="copy-label">Email me directly</label>
                            <div className="copy-field">
                                <input id="contact-email" readOnly value={EMAIL} onFocus={(e) => e.target.select()} />
                                <button
                                    type="button"
                                    className={`copy-btn ${copied ? 'is-copied' : ''}`}
                                    onClick={copyEmail}
                                >
                                    {copied
                                        ? <><Check size={16} strokeWidth={2} aria-hidden="true" /> Copied</>
                                        : <><Copy size={16} strokeWidth={1.75} aria-hidden="true" /> Copy</>}
                                </button>
                            </div>
                            <p className="sr-only" aria-live="polite">{copied ? 'Email address copied' : ''}</p>
                        </div>
                    </FadeIn>

                    <FadeIn delay={0.2}>
                        <div className="contact-links">
                            <a href="https://www.linkedin.com/in/prashastiabojwar" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                                <LinkedInIcon /> LinkedIn
                            </a>
                            <a href="https://github.com/Prashasti2004" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                                <GithubIcon /> GitHub
                            </a>
                            <a href={resumePDF} download="Prashasti_Resume.pdf" className="btn btn-secondary">
                                <Download size={18} strokeWidth={1.75} aria-hidden="true" /> Résumé PDF
                            </a>
                        </div>
                    </FadeIn>
                </div>

                <FadeIn delay={0.15} className="contact-aside-wrap">
                    <aside className="contact-aside" aria-labelledby="reasons-title">
                        <span className="mono aside-tab">good reasons ↓</span>
                        <h2 id="reasons-title" className="serif aside-title">Reach out if…</h2>
                        <ol className="reasons">
                            {REASONS.map(([lead, rest], i) => (
                                <li key={lead}>
                                    <span className="mono reason-num">{String(i + 1).padStart(2, '0')}</span>
                                    <p><strong>{lead}</strong> {rest}</p>
                                </li>
                            ))}
                        </ol>
                    </aside>
                </FadeIn>
            </section>
        </div>
    );
};

export default Contact;
