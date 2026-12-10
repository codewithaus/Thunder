import { OpenRouter } from '@openrouter/sdk';
import "dotenv/config";

const client = new OpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY
});

const completion = await client.chat.send({
  chatRequest: {
    model: '~openai/gpt-sol-latest',
    messages: [
      {
        role: 'user',
        content: 'Who is the Education minister of India?',
      },
    ],
  },
});

if (completion instanceof ReadableStream) {
  throw new Error('Expected a non-streaming response');
}

console.log(completion.choices[0].message.content);