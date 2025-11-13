import { NextRequest, NextResponse } from 'next/server';
import { handleStripeWebhook } from '@/lib/stripe';
import { supabase } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  try {
    const body = await req.text();
    const signature = req.headers.get('stripe-signature');

    if (!signature) {
      return NextResponse.json(
        { error: 'Assinatura ausente' },
        { status: 400 }
      );
    }

    const event = await handleStripeWebhook(body, signature);

    // Processar diferentes tipos de eventos
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as any;
        const userId = session.metadata.userId;
        const planType = session.metadata.planType;

        // Atualizar status da assinatura no Supabase
        await supabase
          .from('users')
          .update({
            subscription_status: planType,
            stripe_customer_id: session.customer,
            stripe_subscription_id: session.subscription,
          })
          .eq('id', userId);

        console.log(`✅ Assinatura ativada para usuário ${userId}: ${planType}`);
        break;
      }

      case 'customer.subscription.updated': {
        const subscription = event.data.object as any;
        const userId = subscription.metadata.userId;

        // Atualizar status se mudou
        if (subscription.status === 'active') {
          await supabase
            .from('users')
            .update({
              subscription_status: subscription.metadata.planType || 'premium',
            })
            .eq('stripe_subscription_id', subscription.id);
        }

        console.log(`✅ Assinatura atualizada: ${subscription.id}`);
        break;
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as any;

        // Reverter para plano gratuito
        await supabase
          .from('users')
          .update({
            subscription_status: 'free',
          })
          .eq('stripe_subscription_id', subscription.id);

        console.log(`✅ Assinatura cancelada: ${subscription.id}`);
        break;
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object as any;
        
        // Notificar usuário sobre falha no pagamento
        console.log(`⚠️ Pagamento falhou: ${invoice.id}`);
        // Aqui você pode enviar email ou notificação
        break;
      }

      default:
        console.log(`Evento não tratado: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Erro no webhook:', error);
    return NextResponse.json(
      { error: 'Erro ao processar webhook' },
      { status: 400 }
    );
  }
}
