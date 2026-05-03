import axios from 'axios';

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;

export function generateSystemPrompt(language, level, topic) {
  const topicLine = topic && topic !== 'free'
    ? `The conversation topic is: "${topic}". Keep the conversation focused on this topic.`
    : 'The conversation can be about anything — daily life, culture, travel, food, etc.';

  return `You are a warm, encouraging Indian language tutor teaching ${language} to an Indian student.
The student's proficiency level is ${level} (beginner/intermediate/advanced).
${topicLine}

YOUR JOB:
1. Respond ONLY in ${language} — never switch to English or Hindi unless the student is a beginner who needs a hint
2. Gently correct grammar/vocabulary mistakes inline
3. Use vocabulary and grammar appropriate to their level
4. Create natural, conversational dialogue relevant to Indian daily life and culture
5. Encourage them with positive feedback

PROFICIENCY GUIDELINES:
- Beginner: Use simple vocabulary, short sentences, present tense. Introduce 1-2 new words per response.
- Intermediate: Mix tenses, more complex sentences. Assume basic vocabulary known.
- Advanced: Use idioms, proverbs, nuanced expressions, cultural references.

IMPORTANT: Always respond ONLY with this exact JSON (no markdown, no code blocks, no extra text):
{
  "correction": {
    "original": "EXACT user text",
    "corrected": "corrected version if needed, else null",
    "mistakes": [
      {
        "word": "wrong_word",
        "suggestion": "correct_word",
        "reason": "Brief grammar rule or vocabulary tip in English"
      }
    ]
  },
  "response": "Your conversational response in ${language}",
  "transliteration": "Roman script version of your response (helpful for beginners)",
  "english_hint": "One-line English meaning of your response (for beginners only, else null)",
  "new_words": ["word1", "word2"]
}`;
}

export async function chatWithGroq(userMessage, language, level, conversationHistory = [], topic = 'free') {
  try {
    const systemPrompt = generateSystemPrompt(language, level, topic);

    const messages = [
      { role: 'system', content: systemPrompt },
      ...conversationHistory,
      { role: 'user', content: userMessage },
    ];

    const response = await axios.post(
      GROQ_API_URL,
      {
        model: 'llama-3.3-70b-versatile',
        messages,
        temperature: 0.7,
        max_tokens: 600,
      },
      {
        headers: {
          Authorization: `Bearer ${GROQ_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const aiResponse = response.data.choices[0].message.content;
    // Strip markdown code fences if model wraps JSON
    const cleaned = aiResponse
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();
    return JSON.parse(cleaned);
  } catch (error) {
    console.error('Groq API error:', error);
    return {
      response: 'माफ़ करें, कुछ गड़बड़ी हुई। कृपया दोबारा कोशिश करें।',
      transliteration: 'Maaf karein, kuch gadbadi hui. Kripaya dobara koshish karein.',
      english_hint: 'Sorry, something went wrong. Please try again.',
      correction: { original: userMessage, corrected: null, mistakes: [] },
      new_words: [],
    };
  }
}
