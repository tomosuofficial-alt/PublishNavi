import { useNavigate } from 'react-router-dom';
import { DynamicIcon } from '../Icons/Icons';
import './PhaseCard.css';

export default function PhaseCard({ phase, progress = 0, status = 'pending', delay = 0, bookId }) {
    const navigate = useNavigate();

    const badgeLabels = {
        pending: '未開始',
        active: '進行中',
        done: '完了',
    };

    return (
        <div
            className={`phase-card ${status === 'active' ? 'phase-card--active' : ''}`}
            style={{
                '--phase-color': phase.color,
                animationDelay: `${delay}s`,
            }}
            onClick={() => navigate(`/book/${bookId}${phase.path}`)}
        >
            <div className="phase-card__header">
                <div className="phase-card__icon">
                    <DynamicIcon name={phase.icon} size={22} />
                </div>
                <span className={`phase-card__badge phase-card__badge--${status}`}>
                    {badgeLabels[status]}
                </span>
            </div>
            <h3 className="phase-card__title">{phase.name}</h3>
            <p className="phase-card__desc">{phase.description}</p>
            <div className="phase-card__progress">
                <div className="phase-card__progress-bar">
                    <div
                        className="phase-card__progress-fill"
                        style={{ width: `${progress}%` }}
                    />
                </div>
                <span className="phase-card__progress-text">{progress}%</span>
            </div>
        </div>
    );
}
