import {
    Archive, BarChart3, Brain, CalendarClock, ClipboardList, Coffee, Database, GitBranch, Leaf,
    Library, Mail, RefreshCw, Rocket, Settings, Sparkles, Target, TrendingUp, TriangleAlert, Truck,
    Wallet, X, Zap,
} from 'lucide-react';

// Line icons (1.75 stroke) that replace the emoji used on the case-study pages.
const ICONS = {
    archive: Archive,
    chart: BarChart3,
    brain: Brain,
    calendar: CalendarClock,
    clipboard: ClipboardList,
    java: Coffee,
    database: Database,
    branch: GitBranch,
    leaf: Leaf,
    library: Library,
    mail: Mail,
    refresh: RefreshCw,
    rocket: Rocket,
    settings: Settings,
    sparkles: Sparkles,
    target: Target,
    trend: TrendingUp,
    alert: TriangleAlert,
    truck: Truck,
    wallet: Wallet,
    x: X,
    zap: Zap,
};

const Icon = ({ name, size = 20, className = 'ds-icon' }) => {
    const Cmp = ICONS[name];
    if (!Cmp) return null;
    return <Cmp size={size} strokeWidth={1.75} className={className} aria-hidden="true" />;
};

export default Icon;
