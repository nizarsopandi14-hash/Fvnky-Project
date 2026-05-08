import OpenAI from 'openai';

function getOpenAIClient() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error('Missing OPENAI_API_KEY in .env');
  // Lazy init agar server bisa start tanpa OPENAI_API_KEY jika provider tidak dipakai
  return new OpenAI({ apiKey });
}

export async function createChatCompletion({ messages, model }) {
  const openai = getOpenAIClient();

  const resp = await openai.chat.completions.create({
    model,
    messages,
    temperature: 0.4
  });

  return resp.choices?.[0]?.message?.content || '';
}


