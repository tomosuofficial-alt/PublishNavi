import { useParams } from 'react-router-dom';
import { PHASES } from '../../utils/constants';
import { useActiveBook } from '../../contexts/BookContext';
import PhaseCard from '../../components/PhaseCard/PhaseCard';
import ProgressRing from '../../components/ProgressRing/ProgressRing';
import { DynamicIcon, IconMapPin, IconFolder, IconClock } from '../../components/Icons/Icons';
import './Dashboard.css';

export default function Dashboard() {
    const { bookId } = useParams();
    const [bookData] = useActiveBook();

    if (!bookData) {
        return <div className="dashboard"><p>書籍が見つかりません。</p></div>;
    }

    const phaseProgress = bookData.phaseProgress || {};
    const activities = bookData.activities || [];

    const getPhaseProgress = (phaseId) => phaseProgress[phaseId] || 0;
    const getPhaseStatus = (phaseId) => {
        const progress = getPhaseProgress(phaseId);
        if (progress >= 100) return 'done';
        if (progress > 0) return 'active';
        return 'pending';
    };

    const overallProgress = Math.round(
        PHASES.reduce((sum, phase) => sum + getPhaseProgress(phase.id), 0) / PHASES.length
    );

    const activePhaseCount = PHASES.filter(p => getPhaseProgress(p.id) > 0).length;
    const donePhaseCount = PHASES.filter(p => getPhaseProgress(p.id) >= 100).length;

    return (
        <div className="dashboard">
            {/* Hero Section */}
            <section className="dashboard__hero">
                <div className="dashboard__hero-content">
                    <div className="dashboard__hero-text">
                        <p className="dashboard__hero-greeting">ようこそ、出版ナビへ</p>
                        <h2 className="dashboard__hero-title">
                            あなたの<span>出版の旅</span>を<br />ここから始めよう
                        </h2>
                        <p className="dashboard__hero-subtitle">
                            {bookData.title
                                ? `『${bookData.title}』の出版に向けて進めています`
                                : '書籍のコンセプトを決めるところから始めましょう'}
                        </p>
                        <div className="dashboard__hero-stats">
                            <div className="dashboard__stat">
                                <span className="dashboard__stat-value">{activePhaseCount}</span>
                                <span className="dashboard__stat-label">進行中</span>
                            </div>
                            <div className="dashboard__stat">
                                <span className="dashboard__stat-value">{donePhaseCount}</span>
                                <span className="dashboard__stat-label">完了</span>
                            </div>
                            <div className="dashboard__stat">
                                <span className="dashboard__stat-value">{PHASES.length - activePhaseCount - donePhaseCount}</span>
                                <span className="dashboard__stat-label">未着手</span>
                            </div>
                        </div>
                    </div>
                    <ProgressRing percentage={overallProgress} size={140} strokeWidth={10} />
                </div>
            </section>

            {/* Roadmap */}
            <section className="dashboard__section">
                <div className="dashboard__section-header">
                    <h3 className="dashboard__section-title">
                        <IconMapPin size={18} />
                        <span>ロードマップ</span>
                    </h3>
                </div>
                <div className="dashboard__roadmap">
                    {PHASES.map((phase, index) => {
                        const status = getPhaseStatus(phase.id);
                        return (
                            <div key={phase.id} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                                <div className={`dashboard__roadmap-step dashboard__roadmap-step--${status}`}>
                                    <div className="dashboard__roadmap-dot">
                                        <DynamicIcon name={phase.icon} size={16} />
                                    </div>
                                    <span className="dashboard__roadmap-label">{phase.name}</span>
                                </div>
                                {index < PHASES.length - 1 && (
                                    <div className={`dashboard__roadmap-line ${status === 'done' ? 'dashboard__roadmap-line--done' : ''}`} />
                                )}
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Phase Cards */}
            <section className="dashboard__section">
                <div className="dashboard__section-header">
                    <h3 className="dashboard__section-title">
                        <IconFolder size={18} />
                        <span>フェーズ一覧</span>
                    </h3>
                </div>
                <div className="dashboard__phases">
                    {PHASES.map((phase, index) => (
                        <PhaseCard
                            key={phase.id}
                            phase={phase}
                            progress={getPhaseProgress(phase.id)}
                            status={getPhaseStatus(phase.id)}
                            delay={index * 0.08}
                            bookId={bookId}
                        />
                    ))}
                </div>
            </section>

            {/* Recent Activity */}
            <section className="dashboard__section">
                <div className="dashboard__section-header">
                    <h3 className="dashboard__section-title">
                        <IconClock size={18} />
                        <span>最近のアクティビティ</span>
                    </h3>
                </div>
                {activities.length > 0 ? (
                    <div className="dashboard__activities">
                        {activities.slice(0, 5).map((activity, index) => (
                            <div key={index} className="dashboard__activity">
                                <div className="dashboard__activity-icon">
                                    <DynamicIcon name={activity.icon || 'fileText'} size={16} />
                                </div>
                                <div className="dashboard__activity-content">
                                    <p className="dashboard__activity-text">{activity.text}</p>
                                    <p className="dashboard__activity-time">{activity.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="dashboard__empty-activity">
                        まだアクティビティはありません。<br />「企画・構想」フェーズから始めてみましょう！
                    </div>
                )}
            </section>
        </div>
    );
}
