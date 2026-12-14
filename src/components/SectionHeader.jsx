// Number chip + eyebrow (+ optional rule), then a serif title and optional lead.
const SectionHeader = ({ num, eyebrow, title, lead, as = 'h2', rule = false, className = '' }) => {
    const Title = as;
    return (
        <div className={`section-head ${className}`}>
            <div className="section-kicker">
                {num && <span className="section-num">{num}</span>}
                <span className="eyebrow">{eyebrow}</span>
                {rule && <span className="section-rule" aria-hidden="true" />}
            </div>
            {title && <Title className="display-l">{title}</Title>}
            {lead && <p className="lead">{lead}</p>}
        </div>
    );
};

export default SectionHeader;
