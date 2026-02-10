import { useState, useEffect } from 'react';
import { useActiveBook } from '../../contexts/BookContext';
import { IconPalette, IconFileText, IconCheck } from '../../components/Icons/Icons';
import './Design.css';

export default function Design() {
    const [bookData, updateBook] = useActiveBook();
    const [activeTab, setActiveTab] = useState('cover'); // 'cover' or 'layout'

    // Initialize design settings if not exist
    const design = bookData?.design || {
        cover: {
            bgColor: '#3b82f6',
            textColor: '#ffffff',
            titleFont: 'serif',
            titleSize: 48,
        },
        layout: {
            fontFamily: 'serif',
            fontSize: 16,
            lineHeight: 1.8,
        }
    };

    const handleDesignUpdate = (section, field, value) => {
        updateBook({
            design: {
                ...design,
                [section]: {
                    ...design[section],
                    [field]: value
                }
            }
        });
    };

    if (!bookData) return null;

    return (
        <div className="design-container">
            {/* Settings Sidebar */}
            <div className="design__settings">
                <div className="design__tabs">
                    <button
                        className={`design__tab ${activeTab === 'cover' ? 'design__tab--active' : ''}`}
                        onClick={() => setActiveTab('cover')}
                    >
                        <IconPalette size={16} style={{ display: 'inline', marginRight: '6px' }} />
                        表紙
                    </button>
                    <button
                        className={`design__tab ${activeTab === 'layout' ? 'design__tab--active' : ''}`}
                        onClick={() => setActiveTab('layout')}
                    >
                        <IconFileText size={16} style={{ display: 'inline', marginRight: '6px' }} />
                        本文
                    </button>
                </div>

                <div className="design__controls">
                    {activeTab === 'cover' ? (
                        <>
                            <div className="design__control-group">
                                <label className="design__label">背景色</label>
                                <input
                                    type="color"
                                    className="design__color-picker"
                                    value={design.cover.bgColor}
                                    onChange={(e) => handleDesignUpdate('cover', 'bgColor', e.target.value)}
                                />
                            </div>
                            <div className="design__control-group">
                                <label className="design__label">文字色</label>
                                <input
                                    type="color"
                                    className="design__color-picker"
                                    value={design.cover.textColor}
                                    onChange={(e) => handleDesignUpdate('cover', 'textColor', e.target.value)}
                                />
                            </div>
                            <div className="design__control-group">
                                <label className="design__label">フォント</label>
                                <select
                                    className="design__select"
                                    value={design.cover.titleFont}
                                    onChange={(e) => handleDesignUpdate('cover', 'titleFont', e.target.value)}
                                >
                                    <option value="serif">明朝体 (Serif)</option>
                                    <option value="sans-serif">ゴシック体 (Sans)</option>
                                </select>
                            </div>
                            <div className="design__control-group">
                                <label className="design__label">タイトルサイズ</label>
                                <div className="design__input-row">
                                    <input
                                        type="range"
                                        min="24" max="72"
                                        className="design__range"
                                        value={design.cover.titleSize}
                                        onChange={(e) => handleDesignUpdate('cover', 'titleSize', parseInt(e.target.value))}
                                    />
                                    <span>{design.cover.titleSize}px</span>
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="design__control-group">
                                <label className="design__label">本文フォント</label>
                                <select
                                    className="design__select"
                                    value={design.layout.fontFamily}
                                    onChange={(e) => handleDesignUpdate('layout', 'fontFamily', e.target.value)}
                                >
                                    <option value="serif">明朝体 (Serif)</option>
                                    <option value="sans-serif">ゴシック体 (Sans)</option>
                                </select>
                            </div>
                            <div className="design__control-group">
                                <label className="design__label">文字サイズ</label>
                                <div className="design__input-row">
                                    <input
                                        type="range"
                                        min="12" max="24"
                                        className="design__range"
                                        value={design.layout.fontSize}
                                        onChange={(e) => handleDesignUpdate('layout', 'fontSize', parseInt(e.target.value))}
                                    />
                                    <span>{design.layout.fontSize}px</span>
                                </div>
                            </div>
                            <div className="design__control-group">
                                <label className="design__label">行間</label>
                                <div className="design__input-row">
                                    <input
                                        type="range"
                                        min="1.2" max="2.5" step="0.1"
                                        className="design__range"
                                        value={design.layout.lineHeight}
                                        onChange={(e) => handleDesignUpdate('layout', 'lineHeight', parseFloat(e.target.value))}
                                    />
                                    <span>{design.layout.lineHeight}</span>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Preview Area */}
            <div className="design__preview-area">
                {activeTab === 'cover' ? (
                    <div
                        className="design__cover-preview"
                        style={{
                            backgroundColor: design.cover.bgColor,
                            color: design.cover.textColor,
                            fontFamily: design.cover.titleFont === 'serif' ? "'Times New Roman', 'Yu Mincho', serif" : "'Arial', 'Yu Gothic', sans-serif"
                        }}
                    >
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}>
                            <h1 style={{ fontSize: `${design.cover.titleSize}px`, marginBottom: '16px', lineHeight: 1.2 }}>
                                {bookData.title || '書籍タイトル'}
                            </h1>
                            <p style={{ fontSize: `${design.cover.titleSize * 0.4}px`, opacity: 0.9 }}>
                                {bookData.subtitle || 'サブタイトル'}
                            </p>
                        </div>
                        <div style={{ textAlign: 'center', fontSize: '16px', marginTop: 'auto' }}>
                            著者名
                        </div>
                    </div>
                ) : (
                    <div
                        className="design__layout-preview"
                        style={{
                            fontFamily: design.layout.fontFamily === 'serif' ? "'Times New Roman', 'Yu Mincho', serif" : "'Arial', 'Yu Gothic', sans-serif",
                            fontSize: `${design.layout.fontSize}px`,
                            lineHeight: design.layout.lineHeight,
                        }}
                    >
                        <p style={{ marginBottom: '1em' }}>
                            吾輩は猫である。名前はまだ無い。
                        </p>
                        <p style={{ marginBottom: '1em' }}>
                            どこで生れたかとんと見当がつかぬ。何でも薄暗いじめじめした所でニャーニャー泣いていた事だけは記憶している。
                            吾輩はここで始めて人間というものを見た。しかもあとで聞くとそれは書生という人間中で一番獰悪な種族であったそうだ。
                            この書生というのは時々我々を捕えて煮て食うという話である。しかしその当時は何という考もなかったから別段恐しいとも思わなかった。
                        </p>
                        <p>
                            ただ彼の掌に載せられてスーと持ち上げられた時何だかフワフワした感じがあったばかりである。
                            掌の上で少し落ちついて書生の顔を見たのがいわゆる人間というものの見始であろう。
                            この時妙なものだと思った感じが今でも残っている。第一毛をもって装飾されべきはずの顔がつるつるしてまるで薬缶だ。
                            その後猫にもだいぶ逢ったがこんな片輪には一度も出会わした事がない。のみならず顔の真中があまりに突起している。
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
