import { NextRequest } from 'next/server';

const N8N_WEBHOOK_URL =
  'https://n8n.srv1577555.hstgr.cloud/webhook/56c7c985-3cb9-4487-a398-6fb902b50f16/chat';

export async function POST(req: NextRequest) {
  const contentType = req.headers.get('content-type') ?? 'application/json';
  const body = await req.text();

  const upstream = await fetch(N8N_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'content-type': contentType },
    body,
  });

  return new Response(upstream.body, {
    status: upstream.status,
    headers: {
      'content-type': upstream.headers.get('content-type') ?? 'application/json',
    },
  });
}
