import { useState, useEffect, useRef } from 'react';
import { useActiveBook } from '../../contexts/BookContext';
import { IconPenTool, IconList, IconCheck, IconClock, IconPlus, IconFileText, IconBook } from '../../components/Icons/Icons';
import { Link } from 'react-router-dom';
import './Writing.css';

export default function Writing() {
    const [bookData, updateBook] = useActiveBook();
    const [activeChapterId, setActiveChapterId] = useState(null);
    const [isSaving, setIsSaving] = useState(false);
    const saveTimeoutRef = useRef(null);

    // Initialize chapters if they don't exist
    const chapters = bookData?.chapters || [];
    
    // Set first chapter active by default if none selected
    useEffect(() => {
        if (!activeChapterId && chapters.length > 0) {
            setActiveChapterId(chapters[0].id);
        }
    }, [chapters.length, activeChapterId]);

    const activeChapter = chapters.find(c => c.id === activeChapterId);

    const handleContentChange = (content) => {
        if (!activeChapter) return;

        setIsSaving(true);
        
        // Debounce save
        if (saveTimeoutRef.current) {
            clearTimeout(saveTimeoutRef.current);
        }

        saveTimeoutRef.current = setTimeout(() => {
            const updatedChapters = chapters.map(ch => 
                ch.id === activeChapterId ? { ...ch, content } : ch
            );
            
            // Calculate total word count for progress tracking
            const totalWords = updatedChapters.reduce((acc, ch) => acc + (ch.content?.length || 0), 0);
            
            // Update book data
            updateBook({ 
                chapters: updatedChapters,
                // Update progress for writing phase (simplified logic: assumption 100k chars = 100% or based on planned)
                // For now, let's just update the timestamp
                updatedAt: new Date().toISOString()
            });
            
            setIsSaving(false);
        }, 1000);
    };

    const countCharacters = (text) => {
        return text ? text.length : 0;
    };

    if (!bookData) return null;

    return (
        <div className="writing-container">
            {/* Sidebar - Chapter List */}
            <div className="writing__sidebar">
                <div className="writing__sidebar-header">
                    <span className="writing__sidebar-title">
                        <IconList size={14} /> 章一覧
                    </span>
                </div>
                
                <div className="writing__chapter-list">
                    {chapters.length > 0 ? (
                        chapters.map((chapter, index) => (
                            <div 
                                key={chapter.id}
                                className={`writing__chapter-item ${activeChapterId === chapter.id ? 'writing__chapter-item--active' : ''}`}
                                onClick={() => setActiveChapterId(chapter.id)}
                            >
                                <span className="writing__chapter-num">第 {index + 1} 章</span>
                                <h4 className="writing__chapter-title">{chapter.title || '（無題の章）'}</h4>
                                <div className="writing__chapter-meta">
                                    <span>{countCharacters(chapter.content).toLocaleString()} 文字</span>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="writing__no-chapters">
                            <IconBook size={32} style={{ opacity: 0.3, marginBottom: '16px' }} />
                            <p>章がまだ作成されていません</p>
                            <Link to={`/book/${bookData.id}/planning`} className="writing__create-btn">
                                <IconPlus size={14} /> 企画画面で章を追加
                            </Link>
                        </div>
                    )}
                </div>
            </div>

            {/* Main Editor Area */}
            <div className="writing__editor-area">
                {activeChapter ? (
                    <>
                        <div className="writing__toolbar">
                            <div className="writing__toolbar-left">
                                <span className="writing__word-count">
                                    <IconFileText size={12} style={{ marginRight: '4px' }} />
                                    {countCharacters(activeChapter.content).toLocaleString()} 文字
                                </span>
                                {activeChapter.estimatedWords && (
                                    <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                                        / 目標 {parseInt(activeChapter.estimatedWords).toLocaleString()}
                                    </span>
                                )}
                            </div>
                            <div className={`writing__status ${isSaving ? 'writing__status--saving' : 'writing__status--saved'}`}>
                                {isSaving ? (
                                    <>
                                        <IconClock size={12} /> 保存中...
                                    </>
                                ) : (
                                    <>
                                        <IconCheck size={12} /> 保存済み
                                    </>
                                )}
                            </div>
                        </div>

                        <div className="writing__paper">
                            <div className="writing__paper-title">
                                {activeChapter.title || '（無題の章）'}
                            </div>
                            <textarea
                                className="writing__textarea"
                                placeholder="ここに入力して執筆を開始..."
                                value={activeChapter.content || ''}
                                onChange={(e) => handleContentChange(e.target.value)}
                                autoFocus
                            />
                        </div>
                    </>
                ) : (
                    <div className="writing__empty-state">
                        <div className="writing__empty-icon">
                            <IconPenTool size={64} />
                        </div>
                        <h3>執筆を始めましょう</h3>
                        <p>左側のリストから執筆したい章を選択してください。</p>
                    </div>
                )}
            </div>
        </div>
    );
}
