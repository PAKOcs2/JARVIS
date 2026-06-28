/* ═══════════════════════════════════════════════════════════════
   J.A.R.V.I.S. OS — api-config.js
   Qo'llab-quvvatlanadigan: Groq API (gsk_...)
═══════════════════════════════════════════════════════════════ */

(function (global) {

  function detectProvider(key) {
    const k = String(key || '').trim();
    if (!k) return 'none';
    if (k.startsWith('gsk_')) return 'groq';
    if (k.startsWith('AIza') || k.startsWith('AQ')) return 'gemini';
    return 'unknown';
  }

  function validateApiKey(key) {
    const k = String(key || '').trim();
    if (!k) return false;
    const p = detectProvider(k);
    return (p === 'groq' || p === 'gemini') && k.length >= 10;
  }

  function buildApiRequest(key, { systemPrompt, conversationHistory, userMessage }) {
    const k = String(key || '').trim();
    const provider = detectProvider(k);

    if (provider === 'groq') {
      const messages = [
        { role: 'system', content: systemPrompt },
        ...(conversationHistory || []).map(m => ({
          role: m.role === 'assistant' ? 'assistant' : 'user',
          content: m.content,
        })),
        { role: 'user', content: userMessage },
      ];
      return {
        provider: 'groq',
        url: 'https://api.groq.com/openai/v1/chat/completions',
        options: {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${k}`,
          },
          body: JSON.stringify({
            model: 'llama-3.3-70b-versatile',
            messages,
            temperature: 0.9,
            max_tokens: 2000,
          }),
        },
        parseResponse(data) {
          return data?.choices?.[0]?.message?.content || '';
        },
      };
    }

    if (provider === 'gemini') {
      const contents = (conversationHistory || []).map(m => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
      }));
      contents.push({ role: 'user', parts: [{ text: userMessage }] });
      return {
        provider: 'gemini',
        url: `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${k}`,
        options: {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents,
            generationConfig: { maxOutputTokens: 2000, temperature: 0.9 },
          }),
        },
        parseResponse(data) {
          return data?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';
        },
      };
    }

    throw new Error(
      'Noto\'g\'ri API kalit formati. ' +
      'Groq kaliti gsk_... bilan, Gemini kaliti AIza... yoki AQ... bilan boshlanadi.'
    );
  }

  global.JARVIS_API = { detectProvider, validateApiKey, buildApiRequest };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { detectProvider, validateApiKey, buildApiRequest };
  }

})(typeof window !== 'undefined' ? window : globalThis);
