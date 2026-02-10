import { useState } from 'react';
import { useActiveBook } from '../../contexts/BookContext';
import ConceptBuilder from './ConceptBuilder';
import TargetAudience from './TargetAudience';
import ChapterOutline from './ChapterOutline';
import { IconLightbulb, IconUsers, IconList } from '../../components/Icons/Icons';
import './Planning.css';

const TABS = [
    { id: 'concept', label: 'コンセプト', Icon: IconLightbulb },
    { id: 'audience', label: 'ターゲット読者', Icon: IconUsers },
    { id: 'outline', label: '章構成', Icon: IconList },
];

export default function Planning() {
    const [activeTab, setActiveTab] = useState('concept');
    const [bookData, updateBookData] = useActiveBook();

    if (!bookData) {
        return <div className="planning"><p>書籍が見つかりません。</p></div>;
    }

    const handleUpdate = (updates) => {
        updateBookData(updates);
    };

    const hasData = (tabId) => {
        switch (tabId) {
            case 'concept': return !!(bookData.title || bookData.theme || bookData.synopsis);
            case 'audience': return bookData.targetAudiences?.length > 0;
            case 'outline': return bookData.chapters?.length > 0;
            default: return false;
        }
    };

    return (
        <div className="planning">
            {/* Tabs */}
            <div className="planning__tabs">
                {TABS.map((tab) => (
                    <button
                        key={tab.id}
                        className={`planning__tab ${activeTab === tab.id ? 'planning__tab--active' : ''}`}
                        onClick={() => setActiveTab(tab.id)}
                    >
                        <span className="planning__tab-icon"><tab.Icon size={16} /></span>
                        <span>{tab.label}</span>
                        {hasData(tab.id) && <span className="planning__tab-badge" />}
                    </button>
                ))}
            </div>

            {/* Content */}
            <div className="planning__content" key={activeTab}>
                {activeTab === 'concept' && (
                    <ConceptBuilder bookData={bookData} onUpdate={handleUpdate} />
                )}
                {activeTab === 'audience' && (
                    <TargetAudience bookData={bookData} onUpdate={handleUpdate} />
                )}
                {activeTab === 'outline' && (
                    <ChapterOutline bookData={bookData} onUpdate={handleUpdate} />
                )}
            </div>
        </div>
    );
}
