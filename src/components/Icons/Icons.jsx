/**
 * Monochrome SVG Icon Components
 * All icons are 24x24 by default, stroke-based, currentColor
 */

const defaultProps = {
    width: 24,
    height: 24,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
};

function Icon({ children, size, className, ...props }) {
    return (
        <svg
            {...defaultProps}
            width={size || defaultProps.width}
            height={size || defaultProps.height}
            className={className}
            {...props}
        >
            {children}
        </svg>
    );
}

// --- Navigation & UI ---

export function IconMenu({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
        </Icon>
    );
}

export function IconSun({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </Icon>
    );
}

export function IconMoon({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </Icon>
    );
}

export function IconHome({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
        </Icon>
    );
}

export function IconArrowLeft({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
        </Icon>
    );
}

export function IconX({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
        </Icon>
    );
}

export function IconPlus({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
        </Icon>
    );
}

export function IconTrash({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </Icon>
    );
}

export function IconChevronUp({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <polyline points="18 15 12 9 6 15" />
        </Icon>
    );
}

export function IconChevronDown({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <polyline points="6 9 12 15 18 9" />
        </Icon>
    );
}

// --- Phase Icons ---

export function IconLightbulb({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <path d="M9 18h6" />
            <path d="M10 22h4" />
            <path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" />
        </Icon>
    );
}

export function IconPenTool({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <path d="M12 19l7-7 3 3-7 7-3-3z" />
            <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
            <path d="M2 2l7.586 7.586" />
            <circle cx="11" cy="11" r="2" />
        </Icon>
    );
}

export function IconEdit({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
        </Icon>
    );
}

export function IconPalette({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <circle cx="13.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
            <circle cx="17.5" cy="10.5" r="1.5" fill="currentColor" stroke="none" />
            <circle cx="8.5" cy="7.5" r="1.5" fill="currentColor" stroke="none" />
            <circle cx="6.5" cy="12.5" r="1.5" fill="currentColor" stroke="none" />
            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
        </Icon>
    );
}

export function IconBookOpen({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </Icon>
    );
}

export function IconMegaphone({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <path d="M3 11l18-5v12L3 13v-2z" />
            <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
        </Icon>
    );
}

// --- Content Icons ---

export function IconMapPin({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
        </Icon>
    );
}

export function IconFolder({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
        </Icon>
    );
}

export function IconClock({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
        </Icon>
    );
}

export function IconUsers({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </Icon>
    );
}

export function IconUser({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
        </Icon>
    );
}

export function IconTarget({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="6" />
            <circle cx="12" cy="12" r="2" />
        </Icon>
    );
}

export function IconList({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <line x1="8" y1="6" x2="21" y2="6" />
            <line x1="8" y1="12" x2="21" y2="12" />
            <line x1="8" y1="18" x2="21" y2="18" />
            <line x1="3" y1="6" x2="3.01" y2="6" />
            <line x1="3" y1="12" x2="3.01" y2="12" />
            <line x1="3" y1="18" x2="3.01" y2="18" />
        </Icon>
    );
}

export function IconBook({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </Icon>
    );
}

export function IconFileText({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
            <polyline points="10 9 9 9 8 9" />
        </Icon>
    );
}

export function IconGrid({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <rect x="3" y="3" width="7" height="7" />
            <rect x="14" y="3" width="7" height="7" />
            <rect x="14" y="14" width="7" height="7" />
            <rect x="3" y="14" width="7" height="7" />
        </Icon>
    );
}

export function IconCheck({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <polyline points="20 6 9 17 4 12" />
        </Icon>
    );
}

export function IconSave({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
            <polyline points="17 21 17 13 7 13 7 21" />
            <polyline points="7 3 7 8 15 8" />
        </Icon>
    );
}

export function IconZap({ size, className }) {
    return (
        <Icon size={size} className={className}>
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </Icon>
    );
}

// Map icon names to components for dynamic rendering
const ICON_MAP = {
    lightbulb: IconLightbulb,
    penTool: IconPenTool,
    edit: IconEdit,
    palette: IconPalette,
    bookOpen: IconBookOpen,
    megaphone: IconMegaphone,
    home: IconHome,
    menu: IconMenu,
    sun: IconSun,
    moon: IconMoon,
    arrowLeft: IconArrowLeft,
    x: IconX,
    plus: IconPlus,
    trash: IconTrash,
    chevronUp: IconChevronUp,
    chevronDown: IconChevronDown,
    mapPin: IconMapPin,
    folder: IconFolder,
    clock: IconClock,
    users: IconUsers,
    user: IconUser,
    target: IconTarget,
    list: IconList,
    book: IconBook,
    fileText: IconFileText,
    grid: IconGrid,
    check: IconCheck,
    save: IconSave,
    zap: IconZap,
};

export function DynamicIcon({ name, size, className }) {
    const IconComponent = ICON_MAP[name];
    if (!IconComponent) return null;
    return <IconComponent size={size} className={className} />;
}
