import { useState, useEffect } from 'react';
import { useLocation, useParams, useNavigate } from 'react-router-dom';
import Sidebar from '../Sidebar/Sidebar';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useBooks } from '../../contexts/BookContext';
import { STORAGE_KEYS, PHASES } from '../../utils/constants';
import { IconSun, IconMoon, IconMenu, IconArrowLeft, IconGrid } from '../Icons/Icons';
import './Layout.css';

export default function Layout({ children, variant }) {
    const [theme, setTheme] = useLocalStorage(STORAGE_KEYS.THEME, 'dark');
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const location = useLocation();
    const { bookId } = useParams();
    const navigate = useNavigate();
    const { activeBook, switchBook } = useBooks();

    // Sync active book with URL param
    useEffect(() => {
        if (bookId) {
            switchBook(bookId);
        }
    }, [bookId, switchBook]);

    const toggleTheme = () => {
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);
    };

    // Set theme on mount
    if (typeof document !== 'undefined') {
        document.documentElement.setAttribute('data-theme', theme);
    }

    const isBookList = variant === 'bookList';

    // Determine page title
    let pageTitle = '出版ナビ';
    if (!isBookList && bookId) {
        const currentPhase = PHASES.find(p => location.pathname.includes(p.path));
        if (currentPhase) {
            pageTitle = currentPhase.name;
        } else {
            pageTitle = activeBook?.title || '出版ナビ';
        }
    }

    if (isBookList) {
        return (
            <div className="layout layout--no-sidebar">
                <div className="layout__main layout__main--full">
                    <header className="layout__header">
                        <div className="layout__header-actions">
                            <h1 className="layout__header-title">出版ナビ</h1>
                        </div>
                        <div className="layout__header-actions">
                            <button
                                className="layout__theme-toggle"
                                onClick={toggleTheme}
                                aria-label="テーマ切替"
                            >
                                {theme === 'dark' ? <IconSun size={18} /> : <IconMoon size={18} />}
                            </button>
                        </div>
                    </header>
                    <main className="layout__content">
                        {children}
                    </main>
                </div>
            </div>
        );
    }

    return (
        <div className="layout">
            <Sidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
                bookId={bookId}
            />
            <div className="layout__main">
                <header className="layout__header">
                    <div className="layout__header-actions">
                        <button
                            className="layout__sidebar-toggle"
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            aria-label="メニュー"
                        >
                            <IconMenu size={20} />
                        </button>
                        <h1 className="layout__header-title">{pageTitle}</h1>
                        {activeBook?.title && (
                            <span className="layout__book-indicator">
                                — 『{activeBook.title}』
                            </span>
                        )}
                    </div>
                    <div className="layout__header-actions">
                        <button
                            className="layout__back-btn"
                            onClick={() => navigate('/')}
                            title="書籍一覧に戻る"
                        >
                            <IconGrid size={16} />
                            <span>一覧</span>
                        </button>
                        <button
                            className="layout__theme-toggle"
                            onClick={toggleTheme}
                            aria-label="テーマ切替"
                        >
                            {theme === 'dark' ? <IconSun size={18} /> : <IconMoon size={18} />}
                        </button>
                    </div>
                </header>
                <main className="layout__content">
                    {children}
                </main>
            </div>
        </div>
    );
}
