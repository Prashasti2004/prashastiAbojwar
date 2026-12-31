import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import './CaseFileCard.css';

const TAG_TONES = {
    'AI workflows': 'blue',
    'AI product': 'sage',
    Systems: 'marigold',
};

// The project card everywhere: a file tab, title, one-liner, metric and arrow.
// The whole card is one link.
const CaseFileCard = ({ number, category, title, description, metric, metricLabel, to }) => {
    const tone = TAG_TONES[category] || 'blue';
    return (
        <Link to={to} className="case-file">
            <span className="case-file-tab">
                <span className="mono">CASE {String(number).padStart(2, '0')}</span>
                {category && <span className={`mono case-file-cat tone-${tone}`}>· {category.toUpperCase()}</span>}
            </span>
            <span className="case-file-body">
                <h3 className="case-file-title">{title}</h3>
                {description && <span className="case-file-desc">{description}</span>}
                <span className="case-file-foot">
                    {metric ? (
                        <span className="case-file-metric">
                            <span className="mono case-file-num">{metric}</span>
                            {metricLabel && <span className="case-file-label">{metricLabel}</span>}
                        </span>
                    ) : <span />}
                    <span className="case-file-arrow" aria-hidden="true">
                        <ArrowUpRight size={20} strokeWidth={1.75} />
                    </span>
                </span>
            </span>
        </Link>
    );
};

export default CaseFileCard;
