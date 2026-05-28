import { createOpenAI } from '@ai-sdk/openai';
import { streamText } from 'ai';
import { NextRequest } from 'next/server';

export const dynamic = 'force-dynamic';

const openAIModelName = process.env.OPENAI_MODEL || 'gpt-4.1';

export async function POST(req: NextRequest) {
  try {
    const { messages, simulationMode, apiKey } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return new Response(JSON.stringify({ error: 'Invalid messages format' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const resolvedApiKey = apiKey || process.env.OPENAI_API_KEY;

    if (!resolvedApiKey) {
      return new Response(JSON.stringify({ error: 'API key is not set' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const model = createOpenAI({ apiKey: resolvedApiKey });

    let systemMessage;

    if (simulationMode) {
      systemMessage = messages[0].content;
      messages.shift();
    } else {
      systemMessage = "Di que no puedes hablar en este momento sin el consentimiento de tu creador.";
    }

    try {
      const result = await streamText({
        model: model(openAIModelName),
        maxTokens: 512,
        messages: [
          { role: 'system', content: systemMessage },
          ...messages,
        ],
      });

      return new Response(result.toDataStream(), {
        status: 200,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    } catch (err) {
      console.error('OpenAI API error:', err);
      const modelError = err as Error;

      try {
        const fallbackResult = await streamText({
          model: model('gpt-4.1'),
          maxTokens: 512,
          messages: [
            { role: 'system', content: systemMessage },
            ...messages,
          ],
        });

        return new Response(fallbackResult.toDataStream(), {
          status: 200,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      } catch (fallbackErr) {
        console.error('Fallback model error:', fallbackErr);
        return new Response(JSON.stringify({
          error: 'OpenAI API error',
          message: modelError.message || 'Failed to generate response'
        }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        });
      }
    }
  } catch (err) {
    console.error('Chat API error:', err);
    const error = err as Error;
    return new Response(JSON.stringify({
      error: 'Something went wrong',
      message: error.message || 'Unknown error'
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
