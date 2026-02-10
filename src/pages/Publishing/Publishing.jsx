import { useState, useEffect } from 'react';
import { useActiveBook } from '../../contexts/BookContext';
import { IconBookOpen, IconCheck, IconGrid } from '../../components/Icons/Icons';
import './Publishing.css';

export default function Publishing() {
    const [bookData, updateBook] = useActiveBook();

    // Initialize publishing data
    const publishing = bookData?.publishing || {
        metadata: {
            title: bookData?.title || '',
            author: '',
            isbn: '',
            price: '',
            keywords: '',
        },
        platforms: {
            amazon_kdp: false,
            rakuten_kobo: false,
            google_play: false,
            apple_books: false,
        },
        checklist: {
            manuscript_proofed: false,
            cover_finalized: false,
            metadata_ready: false,
            preview_checked: false,
        }
    };

    const handleMetadataChange = (field, value) => {
        updateBook({
            publishing: {
                ...publishing,
                metadata: { ...publishing.metadata, [field]: value }
            }
        });
    };

    const togglePlatform = (key) => {
        updateBook({
            publishing: {
                ...publishing,
                platforms: { ...publishing.platforms, [key]: !publishing.platforms[key] }
            }
        });
    };

    const toggleChecklist = (key) => {
        updateBook({
            publishing: {
                ...publishing,
                checklist: { ...publishing.checklist, [key]: !publishing.checklist[key] }
            }
        });
    };

    if (!bookData) return null;

    return (
        <div className="publishing-container">
            <header className="publishing__header">
                <h2 className="publishing__title">
                    <IconBookOpen size={28} /> 出版手続き
                </h2>
                <p className="publishing__subtitle">
                    各プラットフォームへの出版準備とメタデータの管理を行います。
                </p>
            </header>

            <div className="publishing__grid">
                {/* 1. Pre-publish Checklist */}
                <section className="publishing__section">
                    <h3 className="publishing__section-title">事前確認リスト</h3>
                    <div className="publishing__checklist">
                        <div
                            className={`publishing__check-item ${publishing.checklist.manuscript_proofed ? 'publishing__check-item--active' : ''}`}
                            onClick={() => toggleChecklist('manuscript_proofed')}
                        >
                            <IconCheck size={20} color={publishing.checklist.manuscript_proofed ? 'var(--success-color)' : 'var(--text-muted)'} />
                            <span>完成原稿の校正・チェック完了</span>
                        </div>
                        <div
                            className={`publishing__check-item ${publishing.checklist.cover_finalized ? 'publishing__check-item--active' : ''}`}
                            onClick={() => toggleChecklist('cover_finalized')}
                        >
                            <IconCheck size={20} color={publishing.checklist.cover_finalized ? 'var(--success-color)' : 'var(--text-muted)'} />
                            <span>表紙データの完成（高解像度）</span>
                        </div>
                        <div
                            className={`publishing__check-item ${publishing.checklist.metadata_ready ? 'publishing__check-item--active' : ''}`}
                            onClick={() => toggleChecklist('metadata_ready')}
                        >
                            <IconCheck size={20} color={publishing.checklist.metadata_ready ? 'var(--success-color)' : 'var(--text-muted)'} />
                            <span>書誌情報（メタデータ）の準備</span>
                        </div>
                        <div
                            className={`publishing__check-item ${publishing.checklist.preview_checked ? 'publishing__check-item--active' : ''}`}
                            onClick={() => toggleChecklist('preview_checked')}
                        >
                            <IconCheck size={20} color={publishing.checklist.preview_checked ? 'var(--success-color)' : 'var(--text-muted)'} />
                            <span>電子書籍端末でのプレビュー確認</span>
                        </div>
                    </div>
                </section>

                {/* 2. Platform Selection */}
                <section className="publishing__section">
                    <h3 className="publishing__section-title">出版先プラットフォーム</h3>
                    <div className="publishing__platforms">
                        <div
                            className={`publishing__platform-card ${publishing.platforms.amazon_kdp ? 'publishing__platform-card--selected' : ''}`}
                            onClick={() => togglePlatform('amazon_kdp')}
                        >
                            <IconGrid size={24} />
                            <span className="publishing__platform-name">Amazon KDP</span>
                        </div>
                        <div
                            className={`publishing__platform-card ${publishing.platforms.rakuten_kobo ? 'publishing__platform-card--selected' : ''}`}
                            onClick={() => togglePlatform('rakuten_kobo')}
                        >
                            <IconGrid size={24} />
                            <span className="publishing__platform-name">楽天 Kobo</span>
                        </div>
                        <div
                            className={`publishing__platform-card ${publishing.platforms.apple_books ? 'publishing__platform-card--selected' : ''}`}
                            onClick={() => togglePlatform('apple_books')}
                        >
                            <IconGrid size={24} />
                            <span className="publishing__platform-name">Apple Books</span>
                        </div>
                        <div
                            className={`publishing__platform-card ${publishing.platforms.google_play ? 'publishing__platform-card--selected' : ''}`}
                            onClick={() => togglePlatform('google_play')}
                        >
                            <IconGrid size={24} />
                            <span className="publishing__platform-name">Google Play</span>
                        </div>
                    </div>
                </section>
            </div>

            {/* 3. Metadata Form */}
            <section className="publishing__section">
                <h3 className="publishing__section-title">書誌情報（メタデータ）</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-lg)' }}>
                    <div className="publishing__form-group">
                        <label className="publishing__label">正式タイトル</label>
                        <input
                            type="text"
                            className="publishing__input"
                            value={publishing.metadata.title}
                            onChange={(e) => handleMetadataChange('title', e.target.value)}
                            placeholder="例：成功への道"
                        />
                    </div>
                    <div className="publishing__form-group">
                        <label className="publishing__label">著者名</label>
                        <input
                            type="text"
                            className="publishing__input"
                            value={publishing.metadata.author}
                            onChange={(e) => handleMetadataChange('author', e.target.value)}
                            placeholder="例：山田 太郎"
                        />
                    </div>
                    <div className="publishing__form-group">
                        <label className="publishing__label">ISBN（任意）</label>
                        <input
                            type="text"
                            className="publishing__input"
                            value={publishing.metadata.isbn}
                            onChange={(e) => handleMetadataChange('isbn', e.target.value)}
                            placeholder="13桁のコード"
                        />
                    </div>
                    <div className="publishing__form-group">
                        <label className="publishing__label">販売価格（円）</label>
                        <input
                            type="number"
                            className="publishing__input"
                            value={publishing.metadata.price}
                            onChange={(e) => handleMetadataChange('price', e.target.value)}
                            placeholder="例：500"
                        />
                    </div>
                    <div className="publishing__form-group" style={{ gridColumn: '1 / -1' }}>
                        <label className="publishing__label">検索キーワード（カンマ区切り）</label>
                        <input
                            type="text"
                            className="publishing__input"
                            value={publishing.metadata.keywords}
                            onChange={(e) => handleMetadataChange('keywords', e.target.value)}
                            placeholder="例：ビジネス, 自己啓発, 成功法則"
                        />
                    </div>
                </div>
            </section>
        </div>
    );
}
