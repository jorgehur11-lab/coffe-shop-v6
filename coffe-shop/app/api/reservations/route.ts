import { NextRequest } from 'next/server';

const WEBHOOK_URL = 'https://n8n.srv1577555.hstgr.cloud/webhook/make_reservation';

export async function POST(req: NextRequest) {
  const { name, partySize, date, time } = await req.json();

  if (!name || !partySize || !date || !time) {
    return Response.json({ error: 'Missing required fields.' }, { status: 400 });
  }

  const secret = process.env.RESERVATION_WEBHOOK_SECRET;
  if (!secret) {
    return Response.json({ error: 'Server misconfiguration.' }, { status: 500 });
  }

  const upstream = await fetch(WEBHOOK_URL, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-weebhook-secret': secret,
    },
    body: JSON.stringify({
      guest_name: name,
      group_size: Number(partySize),
      booking_time: `${date} ${time}`,
    }),
  });

  if (!upstream.ok) {
    return Response.json({ error: 'Booking service unavailable.' }, { status: 502 });
  }

  return Response.json({ success: true }, { status: 200 });
}
