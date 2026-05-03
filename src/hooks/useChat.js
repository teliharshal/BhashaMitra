import { useState, useCallback, useRef } from 'react';
import { chatWithGroq } from '../utils/groqClient';
import { VocabularyStorage } from '../utils/storage';

export function useChat(language, level, topic = 'free') {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newWords, setNewWords] = useState([]);
  const historyRef = useRef([]);

  const sendMessage = useCallback(
    async (userMessage) => {
      if (!userMessage.trim()) return;

      setLoading(true);

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          role: 'user',
          text: userMessage,
          corrections: null,
          timestamp: new Date(),
        },
      ]);

      try {
        const aiData = await chatWithGroq(
          userMessage,
          language,
          level,
          historyRef.current,
          topic
        );

        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            role: 'ai',
            text: aiData.response,
            transliteration: aiData.transliteration || null,
            englishHint: aiData.english_hint || null,
            corrections: aiData.correction?.mistakes || [],
            corrected: aiData.correction?.corrected || null,
            timestamp: new Date(),
          },
        ]);

        // Rolling conversation history (last 10 turns)
        historyRef.current = [
          ...historyRef.current,
          { role: 'user', content: userMessage },
          { role: 'assistant', content: aiData.response },
        ].slice(-20);

        // Save new vocabulary
        if (aiData.new_words?.length > 0) {
          aiData.new_words.forEach((word) => {
            VocabularyStorage.add(word, `[${language}]`, language);
          });
          setNewWords((prev) => [...prev, ...aiData.new_words]);
        }
      } catch (error) {
        console.error('Chat error:', error);
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            role: 'ai',
            text: 'माफ़ करें, कुछ गड़बड़ी हुई। कृपया दोबारा कोशिश करें।',
            transliteration: 'Maaf karein, kuch gadbadi hui.',
            corrections: [],
            timestamp: new Date(),
          },
        ]);
      } finally {
        setLoading(false);
      }
    },
    [language, level, topic]
  );

  const clearMessages = useCallback(() => {
    setMessages([]);
    setNewWords([]);
    historyRef.current = [];
  }, []);

  const clearNewWords = useCallback(() => {
    setNewWords([]);
  }, []);

  return { messages, loading, newWords, sendMessage, clearMessages, clearNewWords };
}
