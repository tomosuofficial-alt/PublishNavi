import { IconFileText, IconBook, IconCheck } from '../../components/Icons/Icons';

export default function ConceptBuilder({ bookData, onUpdate }) {
    const handleChange = (field, value) => {
        onUpdate({ [field]: value });
    };

    return (
        <div style={{ display: 'flex', gap: 'var(--space-xl)', flexWrap: 'wrap' }}>
            {/* Form */}
            <div className="planning__form" style={{ flex: '1 1 400px' }}>
                <div className="planning__form-header">
                    <h3 className="planning__form-title"><IconFileText size={18} /> 書籍コンセプト</h3>
                    <div className="planning__save-indicator">
                        <IconCheck size={14} /> 自動保存済み
                    </div>
                </div>

                <div className="planning__field">
                    <label className="planning__label">書籍タイトル</label>
                    <input
                        className="planning__input"
                        type="text"
                        placeholder="例：成功の方程式 〜起業家の挑戦〜"
                        value={bookData.title || ''}
                        onChange={(e) => handleChange('title', e.target.value)}
                    />
                </div>

                <div className="planning__field">
                    <label className="planning__label">サブタイトル</label>
                    <input
                        className="planning__input"
                        type="text"
                        placeholder="例：ある経営者の軌跡が教えてくれること"
                        value={bookData.subtitle || ''}
                        onChange={(e) => handleChange('subtitle', e.target.value)}
                    />
                </div>

                <div className="planning__field-row">
                    <div className="planning__field">
                        <label className="planning__label">ジャンル</label>
                        <select
                            className="planning__select"
                            value={bookData.genre || 'ビジネス小説'}
                            onChange={(e) => handleChange('genre', e.target.value)}
                        >
                            <option value="ビジネス小説">ビジネス小説</option>
                            <option value="経営書">経営書</option>
                            <option value="自己啓発">自己啓発</option>
                            <option value="ノンフィクション">ノンフィクション</option>
                            <option value="エッセイ">エッセイ</option>
                            <option value="技術書">技術書</option>
                        </select>
                    </div>

                    <div className="planning__field">
                        <label className="planning__label">想定ページ数</label>
                        <input
                            className="planning__input"
                            type="number"
                            placeholder="例：200"
                            value={bookData.pageCount || ''}
                            onChange={(e) => handleChange('pageCount', e.target.value)}
                        />
                    </div>
                </div>

                <div className="planning__field">
                    <label className="planning__label">テーマ・メッセージ</label>
                    <textarea
                        className="planning__textarea"
                        placeholder="この本を通じて読者に伝えたい核心的なメッセージは何ですか？"
                        value={bookData.theme || ''}
                        onChange={(e) => handleChange('theme', e.target.value)}
                    />
                </div>

                <div className="planning__field">
                    <label className="planning__label">あらすじ・概要</label>
                    <textarea
                        className="planning__textarea"
                        placeholder="物語の概要や本の構成を記述してください..."
                        style={{ minHeight: '180px' }}
                        value={bookData.synopsis || ''}
                        onChange={(e) => handleChange('synopsis', e.target.value)}
                    />
                </div>

                <button className="planning__ai-btn">
                    AIにコンセプトを提案してもらう
                </button>
            </div>

            {/* Preview */}
            <div className="planning__preview" style={{ flex: '1 1 300px', alignSelf: 'flex-start' }}>
                <h4 className="planning__preview-title"><IconBook size={16} /> プレビュー</h4>

                <div className="planning__preview-field">
                    <span className="planning__preview-label">タイトル</span>
                    <span className={`planning__preview-value ${!bookData.title ? 'planning__preview-value--empty' : ''}`}>
                        {bookData.title || '未設定'}
                    </span>
                </div>

                {bookData.subtitle && (
                    <div className="planning__preview-field">
                        <span className="planning__preview-label">サブタイトル</span>
                        <span className="planning__preview-value">{bookData.subtitle}</span>
                    </div>
                )}

                <div className="planning__preview-field">
                    <span className="planning__preview-label">ジャンル</span>
                    <span className="planning__preview-value">{bookData.genre || 'ビジネス小説'}</span>
                </div>

                {bookData.theme && (
                    <div className="planning__preview-field">
                        <span className="planning__preview-label">テーマ</span>
                        <span className="planning__preview-value">{bookData.theme}</span>
                    </div>
                )}

                {bookData.synopsis && (
                    <div className="planning__preview-field">
                        <span className="planning__preview-label">あらすじ</span>
                        <span className="planning__preview-value" style={{ whiteSpace: 'pre-wrap' }}>
                            {bookData.synopsis}
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
}
