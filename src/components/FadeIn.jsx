import { motion, useReducedMotion } from 'framer-motion';

// Reveal on scroll: y 16 → 0, opacity 0 → 1, 480ms ease-out, once.
const FadeIn = ({ children, delay = 0, className = '', as = 'div' }) => {
    const reduce = useReducedMotion();
    const Tag = motion[as] || motion.div;

    if (reduce) {
        const Plain = as;
        return <Plain className={className}>{children}</Plain>;
    }

    return (
        <Tag
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8%' }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1], delay }}
            className={className}
        >
            {children}
        </Tag>
    );
};

export default FadeIn;
