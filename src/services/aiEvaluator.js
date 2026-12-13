import { getAISettings } from './storageService';

function clamp(num, min, max) {
  return Math.max(min, Math.min(max, Math.round(num)));
}

export function isAIConfigured() {
  const settings = getAISettings();
  if (settings.provider === 'gemini' && settings.geminiApiKey.trim()) return true;
  if (settings.provider === 'openai' && settings.openaiApiKey.trim()) return true;
  return Boolean(settings.geminiApiKey.trim() || settings.openaiApiKey.trim());
}

function buildEvaluationPrompt(categoryName, items) {
  const formatted = items
    .map(
      (item, idx) =>
        `Question ${idx + 1}: ${item.question}\nKey Concepts Expected: ${(item.expectedConcepts || []).join(', ')}\nCandidate Answer: ${item.answer}`
    )
    .join('\n\n---\n\n');

  return `You are an expert technical & career interview coach evaluating a "${categoryName}" mock interview.
Analyze each candidate answer carefully for Relevance, Clarity, and Completeness.
Return ONLY valid JSON matching this exact shape (no markdown fences):
{
  "overallScore": <number 0-100>,
  "metrics": {
    "relevance": { "score": <number 0-100>, "summary": "<1-2 concise sentences>" },
    "clarity": { "score": <number 0-100>, "summary": "<1-2 concise sentences>" },
    "completeness": { "score": <number 0-100>, "summary": "<1-2 concise sentences>" }
  },
  "strongPoints": ["<point 1>", "<point 2>", "<point 3>"],
  "areasToImprove": ["<area 1>", "<area 2>", "<area 3>"],
  "suggestions": ["<actionable suggestion 1>", "<actionable suggestion 2>", "<actionable suggestion 3>"],
  "questionFeedback": [
    {
      "questionId": "<matching index 0..N-1 as string or number>",
      "score": <number 0-100>,
      "relevanceScore": <number 0-100>,
      "clarityScore": <number 0-100>,
      "completenessScore": <number 0-100>,
      "feedback": "<constructive 2-sentence critique>",
      "betterAnswerTip": "<how to improve this specific answer>",
      "modelAnswer": "<concise strong example answer>"
    }
  ]
}

Here are the candidate's questions and answers:
${formatted}`;
}

function normalizeAIResponse(parsed, items, engineLabel) {
  const qFeedback = items.map((item, idx) => {
    const match = parsed.questionFeedback?.[idx] || {};
    return {
      question: item.question,
      userAnswer: item.answer,
      score: clamp(match.score ?? 0, 0, 100),
      relevanceScore: clamp(match.relevanceScore ?? 0, 0, 100),
      clarityScore: clamp(match.clarityScore ?? 0, 0, 100),
      completenessScore: clamp(match.completenessScore ?? 0, 0, 100),
      feedback: match.feedback || 'Evaluated by AI.',
      betterAnswerTip: match.betterAnswerTip || '',
      modelAnswer: match.modelAnswer || item.sampleAnswer || '',
    };
  });

  return {
    evaluated: true,
    engine: engineLabel,
    overallScore: clamp(parsed.overallScore ?? 0, 0, 100),
    metrics: {
      relevance: {
        score: clamp(parsed.metrics?.relevance?.score ?? 0, 0, 100),
        summary: parsed.metrics?.relevance?.summary || '',
      },
      clarity: {
        score: clamp(parsed.metrics?.clarity?.score ?? 0, 0, 100),
        summary: parsed.metrics?.clarity?.summary || '',
      },
      completeness: {
        score: clamp(parsed.metrics?.completeness?.score ?? 0, 0, 100),
        summary: parsed.metrics?.completeness?.summary || '',
      },
    },
    strongPoints: Array.isArray(parsed.strongPoints) ? parsed.strongPoints : [],
    areasToImprove: Array.isArray(parsed.areasToImprove) ? parsed.areasToImprove : [],
    suggestions: Array.isArray(parsed.suggestions) ? parsed.suggestions : [],
    questionFeedback: qFeedback,
  };
}

async function evaluateWithGemini(apiKey, categoryName, items) {
  const prompt = buildEvaluationPrompt(categoryName, items);
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.4,
        responseMimeType: 'application/json',
      },
    }),
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    const msg = errData?.error?.message || `Gemini API error (${response.status})`;
    throw new Error(msg);
  }

  const data = await response.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  if (!rawText) {
    throw new Error('Gemini API returned an empty evaluation response.');
  }
  const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
  const parsed = JSON.parse(cleaned);
  return normalizeAIResponse(parsed, items, 'Gemini Live AI');
}

async function evaluateWithOpenAI(apiKey, categoryName, items) {
  const prompt = buildEvaluationPrompt(categoryName, items);
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      temperature: 0.4,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: 'You are a supportive, rigorous interview coach returning structured JSON.' },
        { role: 'user', content: prompt },
      ],
    }),
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    const msg = errData?.error?.message || `OpenAI API error (${response.status})`;
    throw new Error(msg);
  }

  const data = await response.json();
  const rawText = data?.choices?.[0]?.message?.content || '';
  if (!rawText) {
    throw new Error('OpenAI API returned an empty evaluation response.');
  }
  const parsed = JSON.parse(rawText);
  return normalizeAIResponse(parsed, items, 'OpenAI Live AI');
}

export async function evaluateInterviewSession({ categoryName, items }) {
  const settings = getAISettings();

  if (settings.provider === 'gemini' && settings.geminiApiKey.trim()) {
    return await evaluateWithGemini(settings.geminiApiKey.trim(), categoryName, items);
  }

  if (settings.provider === 'openai' && settings.openaiApiKey.trim()) {
    return await evaluateWithOpenAI(settings.openaiApiKey.trim(), categoryName, items);
  }

  if (settings.geminiApiKey.trim()) {
    return await evaluateWithGemini(settings.geminiApiKey.trim(), categoryName, items);
  }

  if (settings.openaiApiKey.trim()) {
    return await evaluateWithOpenAI(settings.openaiApiKey.trim(), categoryName, items);
  }

  const err = new Error(
    'AI Evaluator is not configured. Please add your Gemini or OpenAI API key in AI Setup (or .env) to evaluate interview answers.'
  );
  err.code = 'AI_NOT_CONFIGURED';
  throw err;
}
