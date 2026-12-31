import { NextRequest, NextResponse } from 'next/server';

// Validar modo de inscrição e token
export function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get('hub.mode');
  const token = searchParams.get('hub.verify_token');
  const challenge = searchParams.get('hub.challenge');

  if (mode === 'subscribe' && token === process.env.WHATSAPP_VERIFY_TOKEN) {
    return new NextResponse(challenge ?? '', { status: 200 });
  } else {
    return new NextResponse('Forbidden', { status: 403 });
  }
}

// Processar eventos recebidos do webhook
export async function POST(request: NextRequest) {
  const payload = await request.json();

  // Log do payload para debugging
  console.log('📩 Webhook WhatsApp recebido:', JSON.stringify(payload, null, 2));

  // TODO: Aqui seria processado o evento (mensagens, status, etc.)

  return new NextResponse('EVENT_RECEIVED', { status: 200 });
}

/**
 * Envia uma mensagem pela WhatsApp Cloud API
 * @param to Número de telefone no formato internacional (ex: "5581987970471")
 * @param message Texto da mensagem
 * @returns Resposta da API
 */
export async function enviarMensagemWhatsApp(
  to: string,
  message: string
): Promise<Response> {
  const phoneNumberId = process.env.PHONE_NUMBER_ID;
  const token = process.env.WHATSAPP_TOKEN;

  if (!phoneNumberId || !token) {
    throw new Error('Variáveis de ambiente PHONE_NUMBER_ID ou WHATSAPP_TOKEN não definidas');
  }

  const url = `https://graph.facebook.com/v25.0/${phoneNumberId}/messages`;

  const body = {
    messaging_product: 'whatsapp',
    to,
    type: 'text',
    text: {
      body: message,
    },
  };

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });

  return response;
}

export { enviarMensagemWhatsApp };
