import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { question } = body;

    // URL n8n webhook (Pastikan URL ini benar & Active)
    const N8N_WEBHOOK_URL = 'https://infrasonic-combustive-dora.ngrok-free.dev/webhook/webhook/chat';

    console.log('🔄 Sending to N8N:', N8N_WEBHOOK_URL);

    // Request ke n8n
    const response = await fetch(N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'ngrok-skip-browser-warning': 'true' 
      },
      body: JSON.stringify({ question }),
    });

    if (!response.ok) {
      throw new Error(`N8N Error: ${response.status}`);
    }

    const responseText = await response.text();
    
    let data;
    try {
      data = JSON.parse(responseText);
    } catch (parseError) {
      // Fallback jika n8n mengirim teks biasa
      data = { text: responseText };
    }
    
    return NextResponse.json(data);

  } catch (error: any) {
    console.error('❌ API Error:', error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}