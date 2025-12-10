
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

// 1. Definição do Schema de Validação (O que o n8n DEVE mandar)
const n8nPayloadSchema = z.object({
  campaign_id: z.string(), // ID da campanha para atualizar
  status: z.enum(['PROCESSING', 'COMPLETED', 'FAILED', 'PAUSED']).optional(),
  
  // Métricas para incrementar
  stats: z.object({
    sent: z.number().int().default(0),      // Enviados
    read: z.number().int().default(0),      // Lidos
    failed: z.number().int().default(0),    // Falhas
  }).optional(),
  
  // Mensagem de erro ou log (opcional)
  error_message: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    // ---------------------------------------------------------
    // 1. SEGURANÇA: Verificar se a requisição vem mesmo do n8n
    // ---------------------------------------------------------
    const secret = req.headers.get('x-n8n-secret');
    const envSecret = process.env.N8N_CALLBACK_SECRET;

    if (!envSecret) {
        console.error('[API Error] N8N_CALLBACK_SECRET não está definido no .env');
        return NextResponse.json({ error: 'Internal Server Error: Secret not configured' }, { status: 500 });
    }

    if (secret !== envSecret) {
      return NextResponse.json(
        { error: 'Unauthorized: Invalid Secret' },
        { status: 401 }
      );
    }

    // ---------------------------------------------------------
    // 2. VALIDAÇÃO: Parse do JSON recebido
    // ---------------------------------------------------------
    const body = await req.json();
    const validation = n8nPayloadSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid Payload', details: validation.error.format() },
        { status: 400 }
      );
    }

    const { campaign_id, status, stats } = validation.data;

    // ---------------------------------------------------------
    // 3. ATUALIZAÇÃO NO BANCO DE DADOS (SIMULADO)
    // ---------------------------------------------------------
    // Em um app real, aqui você faria o update no banco de dados.
    // Ex: await db.campaign.update(...)

    // Por enquanto, apenas logamos a ação para confirmar o recebimento.
    console.log(`[N8N-CALLBACK] Recebida atualização para a Campanha ${campaign_id}:`, { status, stats });
    
    // TODO: Implementar a lógica para encontrar a campanha no estado da aplicação
    // e atualizar suas estatísticas para refletir na UI em tempo real.
    // Isso pode ser feito via WebSockets ou Server-Sent Events no futuro.


    return NextResponse.json({ 
      success: true, 
      message: `Campanha ${campaign_id} marcada para atualização.` 
    });

  } catch (error) {
    console.error('[API Error] Falha no callback do n8n:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
