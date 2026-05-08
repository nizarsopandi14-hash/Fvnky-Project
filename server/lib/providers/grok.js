import OpenAI from 'openai';

function getGroqClient() {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) throw new Error('Missing GROQ_API_KEY in .env');

  const baseURL = process.env.GROQ_BASE_URL || 'https://api.groq.com/openai/v1';

  return new OpenAI({ apiKey, baseURL });
}

export async function createGrokCompletion({ messages, model }) {
  const client = getGroqClient();

  const resolvedModel = model || process.env.GROQ_MODEL || 'llama-3.3-70b-versatile';

  const resp = await client.chat.completions.create({
    model: resolvedModel,
    messages,
    temperature: 0.4
  });

  return resp.choices?.[0]?.message?.content || '';
}
