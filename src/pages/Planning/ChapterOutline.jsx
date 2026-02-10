import { IconList, IconBook, IconFileText, IconChevronUp, IconChevronDown, IconX, IconPlus, IconCheck } from '../../components/Icons/Icons';

export default function ChapterOutline({ bookData, onUpdate }) {
    const chapters = bookData.chapters || [];

    const addChapter = () => {
        const newChapter = {
            id: Date.now(),
            title: '',
            summary: '',
            estimatedWords: '',
        };
        onUpdate({ chapters: [...chapters, newChapter] });
    };

    const updateChapter = (index, field, value) => {
        const updated = chapters.map((ch, i) =>
            i === index ? { ...ch, [field]: value } : ch
        );
        onUpdate({ chapters: updated });
    };

    const deleteChapter = (index) => {
        onUpdate({ chapters: chapters.filter((_, i) => i !== index) });
    };

    const moveChapter = (index, direction) => {
        const newIndex = index + direction;
        if (newIndex < 0 || newIndex >= chapters.length) return;
        const updated = [...chapters];
        [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];
        onUpdate({ chapters: updated });
    };

    const totalWords = chapters.reduce(
        (sum, ch) => sum + (parseInt(ch.estimatedWords) || 0), 0
    );

    return (
        <div>
            <div className="planning__form" style={{ marginBottom: 'var(--space-xl)' }}>
                <div className="planning__form-header">
                    <h3 className="planning__form-title"><IconList size={18} /> 章構成</h3>
                    <div className="planning__save-indicator"><IconCheck size={14} /> 自動保存済み</div>
                </div>
                <div style={{ display: 'flex', gap: 'var(--space-xl)', fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>
                    <span>全 <strong style={{ color: 'var(--text-primary)' }}>{chapters.length}</strong> 章</span>
                    <span>合計 <strong style={{ color: 'var(--text-primary)' }}>{totalWords.toLocaleString()}</strong> 文字（予定）</span>
                </div>
            </div>

            <div className="planning__chapters">
                {chapters.map((chapter, index) => (
                    <div key={chapter.id} className="planning__chapter">
                        <span className="planning__chapter-number">{index + 1}</span>
                        <div className="planning__chapter-content">
                            <input
                                className="planning__chapter-title-input"
                                type="text"
                                placeholder={`第${index + 1}章のタイトル`}
                                value={chapter.title}
                                onChange={(e) => updateChapter(index, 'title', e.target.value)}
                            />
                            <textarea
                                className="planning__chapter-summary-input"
                                placeholder="この章の概要..."
                                value={chapter.summary}
                                onChange={(e) => updateChapter(index, 'summary', e.target.value)}
                            />
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginTop: 'var(--space-xs)' }}>
                                <input
                                    className="planning__input"
                                    type="number"
                                    placeholder="文字数"
                                    style={{ width: '100px', padding: 'var(--space-xs) var(--space-sm)', fontSize: 'var(--font-size-xs)' }}
                                    value={chapter.estimatedWords}
                                    onChange={(e) => updateChapter(index, 'estimatedWords', e.target.value)}
                                />
                                <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>文字</span>
                            </div>
                        </div>
                        <div className="planning__chapter-actions">
                            <button
                                className="planning__chapter-btn"
                                onClick={() => moveChapter(index, -1)}
                                disabled={index === 0}
                                title="上へ移動"
                            >
                                <IconChevronUp size={14} />
                            </button>
                            <button
                                className="planning__chapter-btn"
                                onClick={() => moveChapter(index, 1)}
                                disabled={index === chapters.length - 1}
                                title="下へ移動"
                            >
                                <IconChevronDown size={14} />
                            </button>
                            <button
                                className="planning__chapter-btn planning__chapter-btn--delete"
                                onClick={() => deleteChapter(index)}
                                title="削除"
                            >
                                <IconX size={14} />
                            </button>
                        </div>
                    </div>
                ))}

                <button className="planning__add-card" onClick={addChapter} style={{ minHeight: '80px' }}>
                    <span><IconPlus size={20} /></span>
                    <span>章を追加</span>
                </button>
            </div>
        </div>
    );
}
