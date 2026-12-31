import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import './Projects.css';
import FadeIn from '../components/FadeIn';
import Highlight from '../components/Highlight';
import { SECTIONS, projects, projectCount, projectsBySection } from '../data/projects';

const LINK_LABELS = { github: 'GitHub', demo: 'Live app', post: 'Post' };

const SECTION_TONE = {
    'product-ai': 'tag',
    ml: 'tag tag-sage',
    systems: 'tag tag-marigold',
    fullstack: 'tag tag-neutral',
    'product-thinking': 'tag tag-marigold',
};

// HashRouter owns the URL hash, so in-page anchors are scrolled to manually.
const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 100;
        window.scrollTo({ top, behavior: 'smooth' });
    }
};

const ProjectArticle = ({ project, index }) => {
    const links = Object.entries(project.links || {}).filter(([, url]) => url);
    const rows = [
        ['Problem', project.problem],
        ['My role', project.role],
        ['What I built', project.built],
        ['How it works', project.how],
        ['Key decision', project.decision],
        ['Result', project.result],
        ['What I’d improve', project.improve],
    ].filter(([, v]) => v);

    return (
        <article className="work-card" id={project.id}>
            <header className="work-card-head">
                <span className="mono work-card-num">{String(index).padStart(2, '0')}</span>
                <div className="work-card-titles">
                    <div className="work-labels">
                        {project.caseStudy && <span className="tag tag-marigold">Independent case study</span>}
                        {project.status === 'in-progress' && <span className="tag tag-marigold">In progress</span>}
                        {project.nda && <span className="tag tag-neutral">Details under NDA</span>}
                    </div>
                    <h3 className="work-card-title">{project.title}</h3>
                    {project.context && <p className="mono work-card-context">{project.context}</p>}
                </div>
            </header>

            {rows.length > 0 && (
                <dl className="work-rows">
                    {rows.map(([k, v]) => (
                        <div key={k} className={`work-row ${k === 'Result' ? 'is-result' : ''}`}>
                            <dt className="eyebrow">{k}</dt>
                            <dd>{v}</dd>
                        </div>
                    ))}
                </dl>
            )}

            {(project.stack?.length > 0 || links.length > 0 || project.detail) && (
                <footer className="work-card-foot">
                    {project.stack?.length > 0 && (
                        <ul className="work-stack" aria-label="Stack">
                            {project.stack.map((s) => (
                                <li key={s} className="tool-tag">{s}</li>
                            ))}
                        </ul>
                    )}
                    {(links.length > 0 || project.detail) && (
                        <div className="work-links">
                            {project.detail && (
                                <Link to={project.detail} className="btn btn-primary work-btn">
                                    View case study <ArrowRight className="arrow" size={16} strokeWidth={1.75} aria-hidden="true" />
                                </Link>
                            )}
                            {links.map(([key, url]) => (
                                <a key={key} href={url} target="_blank" rel="noopener noreferrer" className="btn btn-secondary work-btn">
                                    {LINK_LABELS[key] || key} <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                                </a>
                            ))}
                        </div>
                    )}
                </footer>
            )}
        </article>
    );
};

const Projects = () => {
    const location = useLocation();
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        const id = location.hash.replace('#', '');
        if (id) {
            // show everything so the target exists, then scroll once it has rendered
            const t0 = setTimeout(() => setFilter('all'), 0);
            const t = setTimeout(() => scrollToId(id), 150);
            return () => { clearTimeout(t0); clearTimeout(t); };
        }
        window.scrollTo(0, 0);
        return undefined;
    }, [location.hash]);

    const visible = filter === 'all' ? SECTIONS : SECTIONS.filter((s) => s.id === filter);

    return (
        <div className="page-projects">
            <header className="container work-header">
                <FadeIn>
                    <p className="eyebrow">Work · {projectCount} projects</p>
                </FadeIn>
                <FadeIn delay={0.05}>
                    <h1 className="display-xl work-title">
                        Problems I’ve <Highlight>worked on.</Highlight>
                    </h1>
                </FadeIn>
                <FadeIn delay={0.1}>
                    <p className="lead work-lead">
                        Customer problems first, then earlier projects and independent case studies. The main entries
                        cover the problem, my part in it, and what changed.
                    </p>
                </FadeIn>
                <FadeIn delay={0.15}>
                    <div className="filter-chips" role="group" aria-label="Filter projects">
                        <button
                            type="button"
                            className="chip"
                            aria-pressed={filter === 'all'}
                            onClick={() => setFilter('all')}
                        >
                            All · {projectCount}
                        </button>
                        {SECTIONS.map((s) => (
                            <button
                                key={s.id}
                                type="button"
                                className="chip"
                                aria-pressed={filter === s.id}
                                onClick={() => setFilter(s.id)}
                            >
                                {s.nav} · {projectsBySection(s.id).length}
                            </button>
                        ))}
                    </div>
                </FadeIn>
            </header>

            {visible.map((section) => (
                <section key={section.id} id={section.id} className="container work-group">
                    <FadeIn>
                        <div className="work-group-head">
                            <span className={SECTION_TONE[section.id]}>{section.nav}</span>
                            <h2 className="work-group-title serif">{section.title}</h2>
                            {section.subtitle && <p className="work-group-sub">{section.subtitle}</p>}
                            {section.note && <p className="work-group-note">{section.note}</p>}
                        </div>
                    </FadeIn>
                    <div className="work-list">
                        {projectsBySection(section.id).map((project) => (
                            <FadeIn key={project.id}>
                                <ProjectArticle project={project} index={projects.indexOf(project) + 1} />
                            </FadeIn>
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
};

export default Projects;
