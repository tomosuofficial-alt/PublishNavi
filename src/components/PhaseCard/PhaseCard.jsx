import { useNavigate } from 'react-router-dom';
import { DynamicIcon } from '../Icons/Icons';
import './PhaseCard.css';

export default function PhaseCard({ phase, progress = 0, status = 'pending', delay = 0, bookId }) {
    const navigate = useNavigate();

    const statusLabels = {
        pending: '未着手',
        active: '進行中',
        done: '完了',
    };

    return (
        <div
            className={`phase-card ${status === 'active' ? 'phase-card--active' : ''}`}
            style={{
                '--phase-color': phase.color || 'var(--primary-color)',
                color: 'var(--phase-color)',
                animationDelay: `${delay}s`,
            }}
            onClick={() => navigate(`/book/${bookId}${phase.path}`)}
        >
            <div className="phase-card__header">
                <div className="phase-card__icon-wrapper">
                    <DynamicIcon name={phase.icon} size={24} />
                </div>
                <span className="phase-card__number">
                    {String(phase.number).padStart(2, '0')}
                </span>
            </div>

            <div className="phase-card__content">
                <h3 className="phase-card__title">{phase.name}</h3>
                <p className="phase-card__desc">{phase.description}</p>
            </div>

            <div className="phase-card__footer">
                <div className="phase-card__progress-track">
                    <div
                        className="phase-card__progress-bar"
                        style={{ width: `${progress}%` }}
                    />
                </div>
                <div className="phase-card__status">
                    <span>{progress}%</span>
                    <span>{statusLabels[status]}</span>
                </div>
            </div>
        </div>
    );
}
