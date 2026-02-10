import { useState, useEffect } from 'react';
import { useActiveBook } from '../../contexts/BookContext';
import { IconMegaphone, IconCheck, IconZap } from '../../components/Icons/Icons';
import './Marketing.css';

const LAUNCH_CHECKLIST = [
    { id: 'sns_announce', label: 'SNSでの出版告知', desc: 'Twitter(X), Facebook, Instagramなどで告知投稿を行う' },
    { id: 'blog_post', label: 'ブログ記事の公開', desc: '書籍の背景や想いを綴った記事を公開する' },
    { id: 'mail_magazine', label: 'メルマガ・LINE配信', desc: '既存のリストに向けて出版を通知する' },
    { id: 'author_page', label: '著者プロフィールの更新', desc: 'Amazonなどの著者ページを最新にする' },
    { id: 'review_campaign', label: 'レビューキャンペーン', desc: '読者にレビューをお願いするキャンペーンを企画する' },
];

export default function Marketing() {
    const [bookData, updateBook] = useActiveBook();
    const [checklist, setChecklist] = useState({});

    const marketing = bookData?.marketing || {
        catchCopy: '',
        description: '',
        targetNote: '',
    };

    // Load checklist
    useEffect(() => {
        if (bookData?.marketing?.checklist) {
            setChecklist(bookData.marketing.checklist);
        }
    }, [bookData]);

    const handleUpdate = (field, value) => {
        updateBook({
            marketing: {
                ...marketing,
                [field]: value
            }
        });
    };

    const handleCheck = (id) => {
        const newChecklist = { ...checklist, [id]: !checklist[id] };
        setChecklist(newChecklist);
        updateBook({
            marketing: {
                ...marketing,
                checklist: newChecklist
            }
        });
    };

    const checkedCount = Object.values(checklist).filter(Boolean).length;
    const progress = Math.round((checkedCount / LAUNCH_CHECKLIST.length) * 100);

    if (!bookData) return null;

    return (
        <div className="marketing-container">
            <header className="marketing__header">
                <h2 className="marketing__title">
                    <IconMegaphone size={28} /> マーケティング
                </h2>
                <p className="marketing__subtitle">
                    読者に本を届けるためのメッセージと戦略を練りましょう。
                </p>
            </header>

            <div className="marketing__grid">
                {/* Left Column: Copywriting */}
                <div className="marketing__col">
                    <div className="marketing__card">
                        <div className="marketing__card-title">
                            <span>書籍紹介文・コピー</span>
                            <button className="marketing__tool-btn" style={{ fontSize: '12px', padding: '4px 8px' }}>
                                <IconZap size={12} /> AI生成
                            </button>
                        </div>

                        <div style={{ marginBottom: 'var(--space-lg)' }}>
                            <label className="marketing__label">キャッチコピー（帯・SNS用）</label>
                            <input
                                type="text"
                                className="marketing__input"
                                placeholder="読者を引きつける短い一言..."
                                value={marketing.catchCopy}
                                onChange={(e) => handleUpdate('catchCopy', e.target.value)}
                            />
                        </div>

                        <div style={{ marginBottom: 'var(--space-lg)' }}>
                            <label className="marketing__label">書籍紹介文（Amazon・ストア用）</label>
                            <textarea
                                className="marketing__textarea"
                                placeholder="本の内容、ベネフィット、目次などを魅力的に伝える文章..."
                                style={{ minHeight: '200px' }}
                                value={marketing.description}
                                onChange={(e) => handleUpdate('description', e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="marketing__label">ターゲット読者へのメモ</label>
                            <textarea
                                className="marketing__textarea"
                                placeholder="誰に、どんなタイミングで届けるか？"
                                value={marketing.targetNote}
                                onChange={(e) => handleUpdate('targetNote', e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                {/* Right Column: Promotion Checklist */}
                <div className="marketing__col">
                    <div className="marketing__card">
                        <div className="marketing__card-title">
                            <span>販促チェックリスト</span>
                            <span style={{ fontSize: '12px', color: 'var(--primary-color)' }}>{progress}% 完了</span>
                        </div>
                        <div className="marketing__checklist">
                            {LAUNCH_CHECKLIST.map((item) => (
                                <label key={item.id} className="marketing__check-item">
                                    <input
                                        type="checkbox"
                                        className="marketing__checkbox"
                                        checked={!!checklist[item.id]}
                                        onChange={() => handleCheck(item.id)}
                                    />
                                    <div className="marketing__item-content">
                                        <span className="marketing__item-label">{item.label}</span>
                                        <span className="marketing__item-desc">{item.desc}</span>
                                    </div>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="marketing__card">
                        <div className="marketing__card-title">マーケティングツール</div>
                        <div className="marketing__tools">
                            <button className="marketing__tool-btn">SNS投稿作成</button>
                            <button className="marketing__tool-btn">LP構成案</button>
                            <button className="marketing__tool-btn">プレスリリース</button>
                            <button className="marketing__tool-btn">チラシ作成</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
