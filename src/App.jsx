import { useState } from 'react';
import LanguageSelector from './components/Auth/LanguageSelector';
import ChatWindow from './components/Chat/ChatWindow';
import VocabularyPanel from './components/Vocabulary/VocabularyPanel';
import ProgressPanel from './components/Progress/ProgressPanel';
import './App.css';

const VIEW = {
  SELECT: 'select',
  CHAT: 'chat',
  VOCAB: 'vocab',
  PROGRESS: 'progress',
};

export default function App() {
  const [view, setView] = useState(VIEW.SELECT);
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const [selectedLevel, setSelectedLevel] = useState(null);

  const handleLanguageSelect = (language, level) => {
    setSelectedLanguage(language);
    setSelectedLevel(level);
    setView(VIEW.CHAT);
  };

  const handleBack = () => {
    setSelectedLanguage(null);
    setSelectedLevel(null);
    setView(VIEW.SELECT);
  };

  if (view === VIEW.SELECT) {
    return <LanguageSelector onSelect={handleLanguageSelect} />;
  }

  if (view === VIEW.VOCAB) {
    return (
      <VocabularyPanel
        language={selectedLanguage}
        onBack={() => setView(VIEW.CHAT)}
      />
    );
  }

  if (view === VIEW.PROGRESS) {
    return (
      <ProgressPanel
        language={selectedLanguage}
        onBack={() => setView(VIEW.CHAT)}
      />
    );
  }

  return (
    <ChatWindow
      language={selectedLanguage}
      level={selectedLevel}
      onBack={handleBack}
      onShowVocab={() => setView(VIEW.VOCAB)}
      onShowProgress={() => setView(VIEW.PROGRESS)}
    />
  );
}
