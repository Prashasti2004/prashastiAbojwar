import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import resumePDF from '../assets/Prashasti_resume.pdf';
import './Layout.css';

const GITHUB_URL = 'https://github.com/Prashasti2004';
const LINKEDIN_URL = 'https://www.linkedin.com/in/prashastiabojwar';

const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Work', path: '/projects' },
    { name: 'Journey', path: '/resume' },
    { name: 'Contact', path: '/contact' },
];

const Layout = ({ children }) => {
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Start each page at the top (Projects handles its own #anchor scrolling).
    useEffect(() => {
        if (!location.hash) window.scrollTo(0, 0);
    }, [location.pathname, location.hash]);

    // Close the mobile menu on route change and on Escape.
    useEffect(() => {
        const t = setTimeout(() => setIsMenuOpen(false), 0);
        return () => clearTimeout(t);
    }, [location.pathname]);

    useEffect(() => {
        if (!isMenuOpen) return undefined;
        const onKey = (e) => e.key === 'Escape' && setIsMenuOpen(false);
        window.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [isMenuOpen]);

    const closeMenu = () => setIsMenuOpen(false);
    const isActive = (path) =>
        path === '/projects'
            ? location.pathname.startsWith('/projects') || location.pathname === '/zepto-audit'
            : location.pathname === path;

    return (
        <div className={`layout ${isMenuOpen ? 'menu-open' : ''}`}>
            <a href="#main" className="skip-link" onClick={(e) => {
                e.preventDefault();
                document.getElementById('main')?.focus();
            }}>Skip to content</a>

            <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
                <nav className="nav-shell" aria-label="Primary">
                    <Link to="/" className="brand" onClick={closeMenu} aria-label="Prashasti Abojwar, home">
                        <span className="brand-mark serif" aria-hidden="true">pa</span>
                        <span className="brand-name">
                            <span className="brand-first">Prashasti</span>
                            <span className="brand-last">Abojwar</span>
                        </span>
                    </Link>

                    <div className="nav-links">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                className={isActive(link.path) ? 'nav-link active' : 'nav-link'}
                                aria-current={isActive(link.path) ? 'page' : undefined}
                            >
                                {link.name}
                            </NavLink>
                        ))}
                    </div>

                    <Link to="/contact" className="nav-cta">
                        Let’s talk <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                    </Link>

                    <button
                        type="button"
                        className="menu-toggle"
                        onClick={() => setIsMenuOpen((o) => !o)}
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-menu"
                        aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                    >
                        {isMenuOpen ? <X size={22} strokeWidth={1.75} /> : <Menu size={22} strokeWidth={1.75} />}
                    </button>
                </nav>

                <div id="mobile-menu" className={`mobile-sheet ${isMenuOpen ? 'open' : ''}`} hidden={!isMenuOpen}>
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={isActive(link.path) ? 'sheet-link active' : 'sheet-link'}
                            onClick={closeMenu}
                        >
                            <span className="serif">{link.name}</span>
                            <ArrowRight size={20} strokeWidth={1.75} aria-hidden="true" />
                        </Link>
                    ))}
                    <Link to="/contact" className="btn btn-primary sheet-cta" onClick={closeMenu}>
                        Let’s talk <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" />
                    </Link>
                </div>
                {isMenuOpen && <div className="menu-overlay" onClick={closeMenu} aria-hidden="true" />}
            </header>

            <main id="main" className="site-main" tabIndex={-1}>
                {children}
            </main>

            <footer className="site-footer">
                <div className="container footer-inner">
                    <div className="footer-cta">
                        <div className="footer-copy">
                            <h2 className="footer-title serif">
                                Always building <em>something.</em>
                            </h2>
                            <p className="footer-lead">
                                If something’s broken for your customers, I’d love to hear about it.
                            </p>
                        </div>
                        <Link to="/contact" className="btn btn-marigold footer-btn">
                            Get in touch <ArrowRight className="arrow" size={18} strokeWidth={1.75} aria-hidden="true" />
                        </Link>
                    </div>
                    <div className="footer-bottom">
                        <span>© {new Date().getFullYear()} Prashasti Abojwar</span>
                        <span className="footer-links">
                            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub</a>
                            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                            <a href={resumePDF} download="Prashasti_Resume.pdf">Résumé</a>
                        </span>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
