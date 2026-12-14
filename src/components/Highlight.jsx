import { motion, useReducedMotion } from 'framer-motion';

// Marigold highlighter band that swipes in left → right when in view.
const Highlight = ({ children, italic = true }) => {
    const reduce = useReducedMotion();
    const style = italic ? { fontStyle: 'italic' } : undefined;

    if (reduce) {
        return <span className="hl" style={style}>{children}</span>;
    }

    return (
        <motion.span
            className="hl"
            style={style}
            initial={{ backgroundSize: '0% 100%' }}
            whileInView={{ backgroundSize: '100% 100%' }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
            {children}
        </motion.span>
    );
};

export default Highlight;
