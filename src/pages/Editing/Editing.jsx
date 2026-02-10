import { useState, useEffect } from 'react';
import { useActiveBook } from '../../contexts/BookContext';
import { IconEdit, IconCheck, IconFileText, IconZap } from '../../components/Icons/Icons';
import './Editing.css';

const EDITING_CHECKLIST = [
    { id: 'typo', label: '誤字脱字のチェック', desc: '基本的な誤字脱字、変換ミスがないか確認します' },
    { id: 'consistency', label: '用語・表記の統一', desc: '「、」の使い方や、漢字・ひらがなの使い分けは統一されていますか？' },
    { id: 'pacing', label: '文章のリズムとテンポ', desc: '一文が長すぎないか、読点が適切かを確認します' },
    { id: 'redundancy', label: '冗長な表現の削除', desc: '「〜ということ」「〜を行う」など、削れる言葉はありませんか？' },
    { id: 'structure', label: '段落・改行のバランス', desc: 'スマホで読んだ際に読みやすい改行位置になっていますか？' },
];

export default function Editing() {
    const [bookData, updateBook] = useActiveBook();
    const [checkedItems, setCheckedItems] = useState({});

    // Load checked items from bookData on mount
    useEffect(() => {
        if (bookData?.editing?.checklist) {
            setCheckedItems(bookData.editing.checklist);
        }
    }, [bookData]);

    const handleCheck = (id) => {
        const newChecked = { ...checkedItems, [id]: !checkedItems[id] };
        setCheckedItems(newChecked);

        // Update bookData
        updateBook({
            editing: {
                ...bookData.editing,
                checklist: newChecked
            }
        });
    };

    const checkedCount = Object.values(checkedItems).filter(Boolean).length;
    const progress = Math.round((checkedCount / EDITING_CHECKLIST.length) * 100);

    // Mock analysis data derived from book content (if available)
    const totalChars = bookData?.chapters?.reduce((acc, ch) => acc + (ch.content?.length || 0), 0) || 0;
    const totalChapters = bookData?.chapters?.length || 0;
    const avgCharsPerChapter = totalChapters > 0 ? Math.round(totalChars / totalChapters) : 0;

    // Readability Score (Mock logic)
    const readabilityScore = totalChars > 500 ? 'B+' : '-';

    if (!bookData) return null;

    return (
        <div className="editing-container">
            <header className="editing__header">
                <h2 className="editing__title">
                    <IconEdit size={28} /> 編集・校正
                </h2>
                <p className="editing__subtitle">
                    執筆した原稿を見直し、より読みやすく魅力的な文章に磨き上げましょう。
                </p>
            </header>

            {/* Main Checklist Area */}
            <div className="editing__main">
                <div className="editing__card">
                    <div className="editing__card-title">
                        <span>セルフチェックリスト</span>
                        <span className="editing__progress">進捗 {progress}%</span>
                    </div>
                    <div className="editing__checklist">
                        {EDITING_CHECKLIST.map((item) => (
                            <label key={item.id} className="editing__checkbox-item">
                                <input
                                    type="checkbox"
                                    className="editing__checkbox"
                                    checked={!!checkedItems[item.id]}
                                    onChange={() => handleCheck(item.id)}
                                />
                                <div className="editing__item-content">
                                    <span className="editing__item-label">{item.label}</span>
                                    <span className="editing__item-desc">{item.desc}</span>
                                </div>
                            </label>
                        ))}
                    </div>
                </div>

                <div className="editing__card">
                    <div className="editing__card-title">
                        <span>AI 校正アシスタント</span>
                    </div>
                    <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                        AIが文章の読みやすさや改善点を提案します。（現在はデモ機能です）
                    </p>
                    <button className="editing__ai-btn">
                        <IconZap size={18} /> AI詳細分析を実行する
                    </button>
                </div>
            </div>

            {/* Sidebar Stats */}
            <div className="editing__sidebar">
                <div className="editing__score-card">
                    <div className="editing__score-label">読みやすさスコア</div>
                    <div className="editing__score-value">{readabilityScore}</div>
                    <div className="editing__score-desc">標準的な読みやすさです</div>
                </div>

                <div className="editing__card">
                    <div className="editing__card-title">現在の原稿データ</div>
                    <div className="editing__stats-list">
                        <div className="editing__stat-row">
                            <span className="editing__stat-label">総文字数</span>
                            <span className="editing__stat-value">{totalChars.toLocaleString()}</span>
                        </div>
                        <div className="editing__stat-row">
                            <span className="editing__stat-label">章の数</span>
                            <span className="editing__stat-value">{totalChapters}</span>
                        </div>
                        <div className="editing__stat-row">
                            <span className="editing__stat-label">1章平均</span>
                            <span className="editing__stat-value">{avgCharsPerChapter.toLocaleString()}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
