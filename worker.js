import { onRequestPost as chat } from './functions/api/chat.js';
import { onRequestPost as tts } from './functions/api/tts.js';

const routes = { '/api/chat': chat, '/api/tts': tts };

export default {
  async fetch(request, env) {
    const handler = routes[new URL(request.url).pathname];
    if (handler) {
      if (request.method !== 'POST') return new Response('Gunakan POST', { status: 405 });
      return handler({ request, env });
    }
    return env.ASSETS.fetch(request);
  }
};
