import { useEffect, useState } from 'react';
import './ProgressRing.css';

export default function ProgressRing({
    percentage = 0,
    size = 120,
    strokeWidth = 8,
    color = 'var(--accent-gold)',
    label = '完了率',
}) {
    const [animatedPercent, setAnimatedPercent] = useState(0);
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (animatedPercent / 100) * circumference;

    useEffect(() => {
        const timer = setTimeout(() => setAnimatedPercent(percentage), 100);
        return () => clearTimeout(timer);
    }, [percentage]);

    return (
        <div className="progress-ring" style={{ width: size, height: size }}>
            <svg className="progress-ring__svg" width={size} height={size}>
                <circle
                    className="progress-ring__bg"
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    strokeWidth={strokeWidth}
                />
                <circle
                    className="progress-ring__fill"
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    strokeWidth={strokeWidth}
                    stroke={color}
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                />
            </svg>
            <div className="progress-ring__text">
                <span className="progress-ring__value">{Math.round(animatedPercent)}%</span>
                <span className="progress-ring__label">{label}</span>
            </div>
        </div>
    );
}
