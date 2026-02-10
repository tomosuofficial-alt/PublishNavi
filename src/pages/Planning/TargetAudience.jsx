import { useState } from 'react';
import { IconUsers, IconUser, IconX, IconPlus, IconCheck } from '../../components/Icons/Icons';

export default function TargetAudience({ bookData, onUpdate }) {
    const audiences = bookData.targetAudiences || [];
    const [editingIndex, setEditingIndex] = useState(null);

    const addPersona = () => {
        const newPersona = {
            id: Date.now(),
            name: `ペルソナ ${audiences.length + 1}`,
            age: '',
            occupation: '',
            challenge: '',
            expectedValue: '',

        };
        onUpdate({ targetAudiences: [...audiences, newPersona] });
        setEditingIndex(audiences.length);
    };

    const updatePersona = (index, field, value) => {
        const updated = audiences.map((p, i) =>
            i === index ? { ...p, [field]: value } : p
        );
        onUpdate({ targetAudiences: updated });
    };

    const deletePersona = (index) => {
        onUpdate({ targetAudiences: audiences.filter((_, i) => i !== index) });
        if (editingIndex === index) setEditingIndex(null);
    };

    return (
        <div>
            <div className="planning__form" style={{ marginBottom: 'var(--space-xl)' }}>
                <div className="planning__form-header">
                    <h3 className="planning__form-title"><IconUsers size={18} /> ターゲット読者</h3>
                    <div className="planning__save-indicator"><IconCheck size={14} /> 自動保存済み</div>
                </div>
                <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>
                    想定する読者像をペルソナとして定義しましょう。複数のペルソナを追加できます。
                </p>
            </div>

            <div className="planning__personas">
                {audiences.map((persona, index) => (
                    <div key={persona.id} className="planning__persona-card">
                        <button
                            className="planning__persona-delete"
                            onClick={() => deletePersona(index)}
                            title="削除"
                        >
                            <IconX size={14} />
                        </button>
                        <div className="planning__persona-avatar"><IconUser size={28} /></div>

                        <div className="planning__field" style={{ marginBottom: 'var(--space-md)' }}>
                            <label className="planning__label">ペルソナ名</label>
                            <input
                                className="planning__input"
                                type="text"
                                placeholder="例：山田太郎（30代マネージャー）"
                                value={persona.name}
                                onChange={(e) => updatePersona(index, 'name', e.target.value)}
                            />
                        </div>

                        <div className="planning__field" style={{ marginBottom: 'var(--space-md)' }}>
                            <label className="planning__label">年齢層</label>
                            <select
                                className="planning__select"
                                value={persona.age}
                                onChange={(e) => updatePersona(index, 'age', e.target.value)}
                            >
                                <option value="">選択してください</option>
                                <option value="20代">20代</option>
                                <option value="30代">30代</option>
                                <option value="40代">40代</option>
                                <option value="50代">50代</option>
                                <option value="60代以上">60代以上</option>
                            </select>
                        </div>

                        <div className="planning__field" style={{ marginBottom: 'var(--space-md)' }}>
                            <label className="planning__label">職業・役職</label>
                            <input
                                className="planning__input"
                                type="text"
                                placeholder="例：IT企業のチームリーダー"
                                value={persona.occupation}
                                onChange={(e) => updatePersona(index, 'occupation', e.target.value)}
                            />
                        </div>

                        <div className="planning__field" style={{ marginBottom: 'var(--space-md)' }}>
                            <label className="planning__label">抱えている課題</label>
                            <textarea
                                className="planning__textarea"
                                style={{ minHeight: '80px' }}
                                placeholder="この読者が日々直面している課題は？"
                                value={persona.challenge}
                                onChange={(e) => updatePersona(index, 'challenge', e.target.value)}
                            />
                        </div>

                        <div className="planning__field">
                            <label className="planning__label">本から期待する価値</label>
                            <textarea
                                className="planning__textarea"
                                style={{ minHeight: '80px' }}
                                placeholder="この本を読んで何を得たいか？"
                                value={persona.expectedValue}
                                onChange={(e) => updatePersona(index, 'expectedValue', e.target.value)}
                            />
                        </div>
                    </div>
                ))}

                <button className="planning__add-card" onClick={addPersona}>
                    <span className="planning__add-icon"><IconPlus size={20} /></span>
                    <span>ペルソナを追加</span>
                </button>
            </div>
        </div>
    );
}
