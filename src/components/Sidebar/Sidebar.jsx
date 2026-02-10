import { NavLink, useParams } from 'react-router-dom';
import { PHASES } from '../../utils/constants';
import { DynamicIcon, IconBook, IconHome } from '../Icons/Icons';
import './Sidebar.css';

export default function Sidebar({ isOpen, onClose, bookId }) {
    const params = useParams();
    const currentBookId = bookId || params.bookId;

    return (
        <>
            {isOpen && <div className="sidebar__overlay" onClick={onClose} />}
            <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
                {/* Brand */}
                <div className="sidebar__brand">
                    <div className="sidebar__logo">
                        <IconBook size={24} />
                    </div>
                    <div className="sidebar__brand-text">
                        <span className="sidebar__brand-name">PublishNavi</span>
                        <span className="sidebar__brand-sub">Writer's Studio</span>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="sidebar__nav">
                    {PHASES.map((phase) => (
                        <NavLink
                            key={phase.id}
                            to={`/book/${currentBookId}${phase.path}`}
                            className={({ isActive }) =>
                                `sidebar__nav-item ${isActive ? 'sidebar__nav-item--active' : ''}`
                            }
                            onClick={onClose}
                        >
                            <span className="sidebar__nav-icon">
                                <DynamicIcon name={phase.icon} size={18} />
                            </span>
                            <span className="sidebar__nav-text">
                                <span className="sidebar__nav-name">{phase.name}</span>
                                <span className="sidebar__nav-desc">{phase.description}</span>
                            </span>
                            <span className="sidebar__nav-number">{phase.number}</span>
                        </NavLink>
                    ))}
                </nav>

                {/* Dashboard link */}
                <div className="sidebar__footer">
                    <NavLink
                        to={`/book/${currentBookId}`}
                        end
                        className={({ isActive }) =>
                            `sidebar__dashboard-link ${isActive ? 'sidebar__dashboard-link--active' : ''}`
                        }
                        onClick={onClose}
                    >
                        <span className="sidebar__nav-icon"><IconHome size={18} /></span>
                        <span>ダッシュボード</span>
                    </NavLink>
                </div>
            </aside>
        </>
    );
}
