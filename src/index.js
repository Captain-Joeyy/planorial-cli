export const toolLinks = Object.freeze([
  {
    "id": "ai-floor-plan-generator",
    "name": "AI Floor Plan Generator",
    "url": "https://planorial.com/ai-floor-plan-generator"
  },
  {
    "id": "floor-plan-editor",
    "name": "Floor Plan Editor",
    "url": "https://planorial.com/floor-plan-editor"
  },
  {
    "id": "floor-plan-creator",
    "name": "Floor Plan Creator",
    "url": "https://planorial.com/floor-plan-creator"
  },
  {
    "id": "kitchen-floor-plan",
    "name": "Kitchen Floor Plan",
    "url": "https://planorial.com/kitchen-floor-plan"
  },
  {
    "id": "office-floor-plan",
    "name": "Office Floor Plan",
    "url": "https://planorial.com/office-floor-plan"
  },
  {
    "id": "developers",
    "name": "Developer API Reference",
    "url": "https://planorial.com/developers"
  }
].map(Object.freeze));
const endpoints = [
  {
    "id": "credits",
    "url": "https://planorial.com/api/v1/credits",
    "method": "GET",
    "auth": true
  },
  {
    "id": "enhance",
    "url": "https://planorial.com/api/v1/floor-plan/enhance",
    "method": "POST",
    "auth": true
  },
  {
    "id": "generate",
    "url": "https://planorial.com/api/v1/floor-plan/generate",
    "method": "POST",
    "auth": true
  },
  {
    "id": "history",
    "url": "https://planorial.com/api/v1/history",
    "method": "GET",
    "auth": true
  },
  {
    "id": "openapi",
    "url": "https://planorial.com/openapi.json",
    "method": "GET",
    "auth": false
  },
  {
    "id": "public_config",
    "url": "https://planorial.com/api/config/public",
    "method": "GET",
    "auth": false
  }
];
export const endpointIds = Object.freeze(endpoints.map(({ id }) => id));

export function buildWorkbenchLink(toolId) {
  const tool = toolLinks.find(tool => tool.id === toolId);
  if (!tool) throw new Error('Unknown tool ID');
  return tool.url;
}

export function createClient({ apiKey = process.env.SITE_API_KEY, fetch: fetchImpl = globalThis.fetch } = {}) {
  return {
    async callEndpoint(endpointId, { query, body, signal } = {}) {
      const endpoint = endpoints.find(endpoint => endpoint.id === endpointId);
      if (!endpoint) throw new Error('Unknown endpoint ID');
      const { method, auth } = endpoint;
      const url = new URL(endpoint.url);
      if (query !== undefined) {
        if (!query || typeof query !== 'object' || Array.isArray(query)) throw new Error('Query must be an object');
        for (const [key, value] of Object.entries(query)) {
          if (typeof value !== 'string') throw new Error('Query values must be strings');
          url.searchParams.set(key, value);
        }
      }
      const headers = { accept: 'application/json' };
      if (auth) {
        if (!apiKey) throw new Error('Set SITE_API_KEY before calling this endpoint');
        headers.authorization = 'Bearer ' + apiKey;
      }
      if (body !== undefined) {
        if (method === 'GET' || method === 'HEAD') throw new Error(method + ' does not accept a request body');
        headers['content-type'] = 'application/json';
      }
      const response = await fetchImpl(url, {
        method, headers, body: body === undefined ? undefined : JSON.stringify(body),
        signal: signal ?? AbortSignal.timeout(30000), redirect: 'error',
      });
      if (!response.ok) throw new Error('API request failed with HTTP ' + response.status);
      if (method === 'HEAD' || [204, 205].includes(response.status)) return null;
      const contentType = response.headers.get('content-type') ?? '';
      return contentType.includes('/json') || contentType.includes('+json') ? response.json() : response.text();
    },
  };
}
