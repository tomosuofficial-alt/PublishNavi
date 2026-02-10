import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooks } from '../../contexts/BookContext';
import { PHASES } from '../../utils/constants';
import { IconPlus, IconTrash, IconBook, IconFileText } from '../../components/Icons/Icons';
import './BookList.css';

export default function BookList() {
    const navigate = useNavigate();
    const { bookList, activeBookId, createBook, deleteBook, switchBook } = useBooks();
    const [showModal, setShowModal] = useState(false);
    const [newTitle, setNewTitle] = useState('');

    const handleCreate = () => {
        const id = createBook(newTitle.trim() || '無題の書籍');
        setNewTitle('');
        setShowModal(false);
        navigate(`/book/${id}`);
    };

    const handleDelete = (e, bookId) => {
        e.stopPropagation();
        if (window.confirm('この書籍プロジェクトを削除しますか？\nこの操作は取り消せません。')) {
            deleteBook(bookId);
        }
    };

    const handleSelect = (book) => {
        switchBook(book.id);
        navigate(`/book/${book.id}`);
    };

    const getBookProgress = (book) => {
        const progress = book.phaseProgress || {};
        return Math.round(
            PHASES.reduce((sum, phase) => sum + (progress[phase.id] || 0), 0) / PHASES.length
        );
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return '';
        const d = new Date(dateStr);
        return d.toLocaleDateString('ja-JP', { year: 'numeric', month: 'short', day: 'numeric' });
    };

    return (
        <div className="booklist">
            {/* Header */}
            <div className="booklist__header">
                <div className="booklist__header-text">
                    <h2>書籍プロジェクト</h2>
                    <p>あなたの出版プロジェクトを管理しましょう</p>
                </div>
                {bookList.length > 0 && (
                    <button className="booklist__create-btn" onClick={() => setShowModal(true)}>
                        <IconPlus size={16} />
                        新しい書籍を作成
                    </button>
                )}
            </div>

            {/* Book Grid or Empty State */}
            {bookList.length > 0 ? (
                <div className="booklist__grid">
                    {bookList.map((book, index) => {
                        const progress = getBookProgress(book);
                        return (
                            <div
                                key={book.id}
                                className={`booklist__card ${book.id === activeBookId ? 'booklist__card--active' : ''}`}
                                style={{ animationDelay: `${index * 0.06}s` }}
                                onClick={() => handleSelect(book)}
                            >
                                <div className="booklist__card-header">
                                    <span className="booklist__card-genre">{book.genre || 'ジャンル未設定'}</span>
                                    <div className="booklist__card-actions">
                                        <button
                                            className="booklist__card-delete"
                                            onClick={(e) => handleDelete(e, book.id)}
                                            title="削除"
                                        >
                                            <IconTrash size={14} />
                                        </button>
                                    </div>
                                </div>
                                <h3 className={`booklist__card-title ${!book.title ? 'booklist__card-title--empty' : ''}`}>
                                    {book.title || '無題の書籍'}
                                </h3>
                                {book.subtitle && (
                                    <p className="booklist__card-subtitle">{book.subtitle}</p>
                                )}
                                <div className="booklist__card-meta">
                                    <span className="booklist__card-date">
                                        {formatDate(book.updatedAt)}
                                    </span>
                                    <span className="booklist__card-chapters">
                                        {book.chapters?.length || 0} 章
                                    </span>
                                </div>
                                <div className="booklist__card-progress">
                                    <div className="booklist__card-progress-bar">
                                        <div
                                            className="booklist__card-progress-fill"
                                            style={{ width: `${progress}%` }}
                                        />
                                    </div>
                                    <span className="booklist__card-progress-text">{progress}%</span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div className="booklist__empty">
                    <span className="booklist__empty-icon"><IconBook size={48} /></span>
                    <h3>まだ書籍プロジェクトがありません</h3>
                    <p>
                        新しい書籍プロジェクトを作成して、<br />
                        出版の旅を始めましょう！
                    </p>
                    <button className="booklist__empty-btn" onClick={() => setShowModal(true)}>
                        <IconPlus size={16} /> 最初の書籍を作成
                    </button>
                </div>
            )}

            {/* Create Modal */}
            {showModal && (
                <div className="booklist__modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="booklist__modal" onClick={(e) => e.stopPropagation()}>
                        <h3><IconFileText size={18} /> 新しい書籍プロジェクト</h3>
                        <input
                            className="booklist__modal-input"
                            type="text"
                            placeholder="書籍タイトル（後から変更できます）"
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
                            autoFocus
                        />
                        <div className="booklist__modal-actions">
                            <button className="booklist__modal-cancel" onClick={() => setShowModal(false)}>
                                キャンセル
                            </button>
                            <button className="booklist__modal-confirm" onClick={handleCreate}>
                                作成する
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
