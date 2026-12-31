import { NextRequest, NextResponse } from 'next/server';
import { enviarMensagemWhatsApp } from '@/lib/whatsapp';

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

  // Verificar estrutura do payload de mensagens
  const entry = payload.entry?.[0]?.changes?.[0]?.value;

  if (entry && entry.messages?.[0]?.type === 'text') {
    const message = entry.messages[0];
    const from = message.from;
    const textBody = message.text.body;

    // Resposta automática simples
    const resposta = `Olá! Recebi sua mensagem: "${textBody}". Entraremos em contato em breve.`;

    try {
      await enviarMensagemWhatsApp(from, resposta);
    } catch (error) {
      console.error('Erro ao enviar resposta automática:', error);
    }
  } else {
    // Payload de status ou outro tipo de evento — apenas log
    console.log('📩 Webhook WhatsApp recebido (não é mensagem de texto):', JSON.stringify(payload, null, 2));
  }

  return new NextResponse('EVENT_RECEIVED', { status: 200 });
}
