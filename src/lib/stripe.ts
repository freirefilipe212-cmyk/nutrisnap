import Stripe from 'stripe';

// Cliente Stripe configurado para ambiente de testes (sandbox)
// Use chaves de teste (começam com sk_test_) para desenvolvimento
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-12-18.acacia',
  // Configurações para ambiente de testes
  typescript: true,
});

// Tipos de planos
export type PlanType = 'free' | 'premium' | 'pro';

export interface Plan {
  id: PlanType;
  name: string;
  price: number;
  priceId: string; // Price ID do Stripe
  features: string[];
  limits: {
    dailyScans: number;
    historyDays: number;
    recipes: boolean;
    nutritionist: boolean;
    integrations: boolean;
  };
}

// Configuração dos planos
export const PLANS: Record<PlanType, Plan> = {
  free: {
    id: 'free',
    name: 'Gratuito',
    price: 0,
    priceId: '', // Não precisa de Price ID
    features: [
      'Até 5 refeições por dia',
      'Análise nutricional básica',
      'Histórico de 7 dias',
    ],
    limits: {
      dailyScans: 5,
      historyDays: 7,
      recipes: false,
      nutritionist: false,
      integrations: false,
    },
  },
  premium: {
    id: 'premium',
    name: 'Premium',
    price: 4.70,
    priceId: process.env.STRIPE_PREMIUM_PRICE_ID || '',
    features: [
      'Refeições ilimitadas',
      'Análise completa de nutrientes',
      'Histórico ilimitado + backup',
      'Receitas exclusivas',
      'Integração Google Fit / Apple Health',
    ],
    limits: {
      dailyScans: -1, // ilimitado
      historyDays: -1, // ilimitado
      recipes: true,
      nutritionist: false,
      integrations: true,
    },
  },
  pro: {
    id: 'pro',
    name: 'Pro',
    price: 14.45,
    priceId: process.env.STRIPE_PRO_PRICE_ID || '',
    features: [
      'Tudo do Premium',
      'Lista de compras inteligente',
      'Consultas com nutricionistas',
      'Planos alimentares personalizados',
    ],
    limits: {
      dailyScans: -1,
      historyDays: -1,
      recipes: true,
      nutritionist: true,
      integrations: true,
    },
  },
};

/**
 * Verifica se está em modo de teste (sandbox)
 */
export function isTestMode(): boolean {
  const secretKey = process.env.STRIPE_SECRET_KEY || '';
  return secretKey.startsWith('sk_test_');
}

/**
 * Cria uma sessão de checkout do Stripe
 * @param planType Tipo do plano (premium ou pro)
 * @param userId ID do usuário
 * @param userEmail Email do usuário
 * @returns URL da sessão de checkout
 */
export async function createCheckoutSession(
  planType: 'premium' | 'pro',
  userId: string,
  userEmail: string
): Promise<string> {
  try {
    const plan = PLANS[planType];
    
    if (!plan.priceId) {
      throw new Error('Price ID não configurado para este plano');
    }

    // Log para ambiente de testes
    if (isTestMode()) {
      console.log('🧪 MODO TESTE: Criando checkout sandbox');
      console.log(`📦 Plano: ${planType} - R$ ${plan.price}`);
      console.log(`👤 Usuário: ${userEmail}`);
    }

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [
        {
          price: plan.priceId,
          quantity: 1,
        },
      ],
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/premium?canceled=true`,
      customer_email: userEmail,
      metadata: {
        userId,
        planType,
        testMode: isTestMode() ? 'true' : 'false',
      },
      subscription_data: {
        metadata: {
          userId,
          planType,
        },
        // Em modo teste, adiciona período de trial para facilitar testes
        ...(isTestMode() && {
          trial_period_days: 7,
        }),
      },
    });

    if (!session.url) {
      throw new Error('Erro ao criar sessão de checkout');
    }

    if (isTestMode()) {
      console.log('✅ Sessão de teste criada:', session.id);
      console.log('💳 Use cartões de teste do Stripe para simular pagamentos');
    }

    return session.url;
  } catch (error) {
    console.error('Erro ao criar checkout:', error);
    throw new Error('Não foi possível criar a sessão de pagamento');
  }
}

/**
 * Cria um portal de gerenciamento de assinatura
 * @param customerId ID do cliente no Stripe
 * @returns URL do portal
 */
export async function createCustomerPortal(customerId: string): Promise<string> {
  try {
    if (isTestMode()) {
      console.log('🧪 MODO TESTE: Criando portal sandbox');
    }

    const session = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard`,
    });

    return session.url;
  } catch (error) {
    console.error('Erro ao criar portal:', error);
    throw new Error('Não foi possível acessar o portal de assinatura');
  }
}

/**
 * Verifica o status de uma assinatura
 * @param subscriptionId ID da assinatura
 * @returns Status da assinatura
 */
export async function getSubscriptionStatus(
  subscriptionId: string
): Promise<'active' | 'canceled' | 'past_due' | 'incomplete'> {
  try {
    const subscription = await stripe.subscriptions.retrieve(subscriptionId);
    
    if (isTestMode()) {
      console.log('🧪 MODO TESTE: Status da assinatura:', subscription.status);
    }
    
    return subscription.status as 'active' | 'canceled' | 'past_due' | 'incomplete';
  } catch (error) {
    console.error('Erro ao verificar assinatura:', error);
    return 'canceled';
  }
}

/**
 * Cancela uma assinatura
 * @param subscriptionId ID da assinatura
 */
export async function cancelSubscription(subscriptionId: string): Promise<void> {
  try {
    if (isTestMode()) {
      console.log('🧪 MODO TESTE: Cancelando assinatura sandbox');
    }

    await stripe.subscriptions.cancel(subscriptionId);
  } catch (error) {
    console.error('Erro ao cancelar assinatura:', error);
    throw new Error('Não foi possível cancelar a assinatura');
  }
}

/**
 * Webhook handler para eventos do Stripe
 * @param body Corpo da requisição
 * @param signature Assinatura do webhook
 * @returns Evento processado
 */
export async function handleStripeWebhook(
  body: string,
  signature: string
): Promise<Stripe.Event> {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;
  
  try {
    const event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    
    if (isTestMode()) {
      console.log('🧪 MODO TESTE: Webhook recebido:', event.type);
    }
    
    return event;
  } catch (error) {
    console.error('Erro ao validar webhook:', error);
    throw new Error('Webhook inválido');
  }
}

export { stripe };
