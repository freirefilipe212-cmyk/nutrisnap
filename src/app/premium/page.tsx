'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Crown, 
  Check, 
  Sparkles, 
  Zap, 
  Shield, 
  TrendingUp,
  Users,
  Award,
  ChevronRight,
  Star,
  Lock,
  Unlock
} from 'lucide-react';
import Navbar from '@/components/custom/navbar';

type PlanType = 'free' | 'premium' | 'pro';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  icon: any;
  features: string[];
  popular?: boolean;
}

interface AddOn {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  icon: any;
}

export default function PremiumPage() {
  const [selectedPlan, setSelectedPlan] = useState<PlanType>('premium');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  // Produtos principais (planos)
  const plans: Record<PlanType, Product> = {
    free: {
      id: 'free',
      name: 'Gratuito',
      description: 'Perfeito para começar',
      price: 0,
      currency: '€',
      icon: Sparkles,
      features: [
        'Até 5 refeições por dia',
        'Análise nutricional básica',
        'Histórico de 7 dias',
        'Reconhecimento de alimentos por IA',
        'Contador de calorias básico'
      ]
    },
    premium: {
      id: 'premium',
      name: 'Premium',
      description: 'Mais popular entre usuários',
      price: billingCycle === 'monthly' ? 4.70 : 47.00,
      currency: '€',
      icon: Star,
      popular: true,
      features: [
        'Refeições ilimitadas',
        'Análise completa de nutrientes',
        'Histórico ilimitado + backup na nuvem',
        'Receitas exclusivas personalizadas',
        'Integração Google Fit / Apple Health',
        'Relatórios semanais detalhados',
        'Suporte prioritário',
        'Sem anúncios'
      ]
    },
    pro: {
      id: 'pro',
      name: 'Pro',
      description: 'Para profissionais e atletas',
      price: billingCycle === 'monthly' ? 14.45 : 144.50,
      currency: '€',
      icon: Crown,
      features: [
        'Tudo do Premium +',
        'Lista de compras inteligente',
        'Consultas com nutricionistas (2x/mês)',
        'Planos alimentares personalizados',
        'Análise de micronutrientes',
        'Rastreamento de suplementos',
        'API para desenvolvedores',
        'Acesso antecipado a novos recursos'
      ]
    }
  };

  // Add-ons (compras adicionais)
  const addOns: AddOn[] = [
    {
      id: 'extra_scans',
      name: 'Pacote de Escaneamentos',
      description: '100 escaneamentos extras',
      price: 2.99,
      currency: '€',
      icon: Zap
    },
    {
      id: 'nutrition_consultation',
      name: 'Consulta com Nutricionista',
      description: 'Sessão individual de 30 minutos',
      price: 29.99,
      currency: '€',
      icon: Users
    },
    {
      id: 'meal_plan',
      name: 'Plano Alimentar Personalizado',
      description: 'Plano de 30 dias criado por especialistas',
      price: 49.99,
      currency: '€',
      icon: Award
    },
    {
      id: 'recipe_pack',
      name: 'Pacote de Receitas Premium',
      description: '200+ receitas saudáveis exclusivas',
      price: 9.99,
      currency: '€',
      icon: Sparkles
    }
  ];

  const handlePurchase = (productId: string) => {
    // Aqui você integraria com sistema de pagamento (Stripe, RevenueCat, etc)
    console.log('Iniciando compra:', productId);
    alert(`Iniciando compra: ${productId}\n\nEm produção, isso abriria o sistema de pagamento.`);
  };

  const handleSubscribe = (planId: PlanType) => {
    if (planId === 'free') return;
    console.log('Iniciando assinatura:', planId, billingCycle);
    alert(`Assinando plano ${planId} (${billingCycle})\n\nEm produção, isso abriria o sistema de pagamento.`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-orange-50">
      <Navbar />
      
      <div className="pt-20 md:pt-32 pb-24 md:pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-100 to-emerald-100 text-orange-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Crown className="w-4 h-4" />
              Desbloqueie Todo o Potencial
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-4">
              Escolha Seu
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-orange-500"> Plano</span>
            </h1>
            
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
              Transforme sua jornada de saúde com recursos premium e suporte especializado
            </p>

            {/* Billing Toggle */}
            <div className="inline-flex items-center gap-3 bg-white rounded-full p-1 shadow-md">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  billingCycle === 'monthly'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Mensal
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-6 py-2 rounded-full font-medium transition-all relative ${
                  billingCycle === 'yearly'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Anual
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">
                  -17%
                </span>
              </button>
            </div>
          </div>

          {/* Plans Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {Object.entries(plans).map(([key, plan]) => {
              const Icon = plan.icon;
              const isSelected = selectedPlan === key;
              const isFree = key === 'free';
              
              return (
                <div
                  key={plan.id}
                  className={`relative bg-white rounded-3xl p-8 transition-all duration-300 ${
                    plan.popular
                      ? 'ring-2 ring-emerald-500 shadow-2xl transform scale-105'
                      : 'border-2 border-gray-200 hover:border-emerald-300 shadow-lg hover:shadow-xl'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-1.5 rounded-full text-sm font-semibold shadow-lg">
                      Mais Popular
                    </div>
                  )}

                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      plan.popular
                        ? 'bg-gradient-to-br from-emerald-100 to-teal-100'
                        : 'bg-gray-100'
                    }`}>
                      <Icon className={`w-6 h-6 ${
                        plan.popular ? 'text-emerald-600' : 'text-gray-600'
                      }`} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
                      <p className="text-sm text-gray-500">{plan.description}</p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-5xl font-bold text-gray-900">
                        {plan.currency}{plan.price.toFixed(2)}
                      </span>
                      {!isFree && (
                        <span className="text-gray-500">
                          /{billingCycle === 'monthly' ? 'mês' : 'ano'}
                        </span>
                      )}
                    </div>
                    {billingCycle === 'yearly' && !isFree && (
                      <p className="text-sm text-emerald-600 font-medium mt-1">
                        Economize {plan.currency}{((plan.price / 10) * 2).toFixed(2)} por ano
                      </p>
                    )}
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                          plan.popular ? 'text-emerald-600' : 'text-gray-400'
                        }`} />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => handleSubscribe(key as PlanType)}
                    disabled={isFree}
                    className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 ${
                      plan.popular
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:shadow-xl hover:scale-105'
                        : isFree
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-gray-900 text-white hover:bg-gray-800 hover:shadow-lg'
                    }`}
                  >
                    {isFree ? 'Plano Atual' : `Assinar ${plan.name}`}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Add-ons Section */}
          <div className="mb-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                Produtos Adicionais
              </h2>
              <p className="text-gray-600">
                Expanda suas funcionalidades com compras únicas
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {addOns.map((addon) => {
                const Icon = addon.icon;
                
                return (
                  <div
                    key={addon.id}
                    className="bg-white rounded-2xl p-6 border-2 border-gray-200 hover:border-emerald-400 transition-all duration-300 hover:shadow-xl group"
                  >
                    <div className="w-14 h-14 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-7 h-7 text-emerald-600" />
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {addon.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      {addon.description}
                    </p>

                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl font-bold text-gray-900">
                        {addon.currency}{addon.price}
                      </span>
                    </div>

                    <button
                      onClick={() => handlePurchase(addon.id)}
                      className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                    >
                      Comprar
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Features Comparison */}
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Compare os Recursos
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-4 px-4 text-gray-900 font-semibold">Recurso</th>
                    <th className="text-center py-4 px-4 text-gray-900 font-semibold">Gratuito</th>
                    <th className="text-center py-4 px-4 text-emerald-600 font-semibold">Premium</th>
                    <th className="text-center py-4 px-4 text-orange-600 font-semibold">Pro</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="py-4 px-4 text-gray-700">Escaneamentos diários</td>
                    <td className="text-center py-4 px-4">5</td>
                    <td className="text-center py-4 px-4 text-emerald-600 font-semibold">Ilimitado</td>
                    <td className="text-center py-4 px-4 text-orange-600 font-semibold">Ilimitado</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-4 text-gray-700">Histórico</td>
                    <td className="text-center py-4 px-4">7 dias</td>
                    <td className="text-center py-4 px-4"><Check className="w-5 h-5 text-emerald-600 mx-auto" /></td>
                    <td className="text-center py-4 px-4"><Check className="w-5 h-5 text-orange-600 mx-auto" /></td>
                  </tr>
                  <tr>
                    <td className="py-4 px-4 text-gray-700">Receitas personalizadas</td>
                    <td className="text-center py-4 px-4"><Lock className="w-5 h-5 text-gray-300 mx-auto" /></td>
                    <td className="text-center py-4 px-4"><Check className="w-5 h-5 text-emerald-600 mx-auto" /></td>
                    <td className="text-center py-4 px-4"><Check className="w-5 h-5 text-orange-600 mx-auto" /></td>
                  </tr>
                  <tr>
                    <td className="py-4 px-4 text-gray-700">Integração apps de saúde</td>
                    <td className="text-center py-4 px-4"><Lock className="w-5 h-5 text-gray-300 mx-auto" /></td>
                    <td className="text-center py-4 px-4"><Check className="w-5 h-5 text-emerald-600 mx-auto" /></td>
                    <td className="text-center py-4 px-4"><Check className="w-5 h-5 text-orange-600 mx-auto" /></td>
                  </tr>
                  <tr>
                    <td className="py-4 px-4 text-gray-700">Consultas com nutricionistas</td>
                    <td className="text-center py-4 px-4"><Lock className="w-5 h-5 text-gray-300 mx-auto" /></td>
                    <td className="text-center py-4 px-4"><Lock className="w-5 h-5 text-gray-300 mx-auto" /></td>
                    <td className="text-center py-4 px-4 text-orange-600 font-semibold">2x/mês</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-4 text-gray-700">Planos alimentares personalizados</td>
                    <td className="text-center py-4 px-4"><Lock className="w-5 h-5 text-gray-300 mx-auto" /></td>
                    <td className="text-center py-4 px-4"><Lock className="w-5 h-5 text-gray-300 mx-auto" /></td>
                    <td className="text-center py-4 px-4"><Check className="w-5 h-5 text-orange-600 mx-auto" /></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-8 md:p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Perguntas Frequentes
            </h2>

            <div className="space-y-6 max-w-3xl mx-auto">
              <div className="bg-white rounded-2xl p-6 shadow-md">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Posso cancelar minha assinatura a qualquer momento?
                </h3>
                <p className="text-gray-600">
                  Sim! Você pode cancelar sua assinatura a qualquer momento sem taxas adicionais. 
                  Você continuará tendo acesso aos recursos premium até o final do período pago.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-md">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Como funcionam os add-ons?
                </h3>
                <p className="text-gray-600">
                  Add-ons são compras únicas que expandem suas funcionalidades. Eles não expiram 
                  e ficam disponíveis permanentemente na sua conta.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-md">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Posso mudar de plano depois?
                </h3>
                <p className="text-gray-600">
                  Sim! Você pode fazer upgrade ou downgrade do seu plano a qualquer momento. 
                  O valor será ajustado proporcionalmente.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-md">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Há garantia de reembolso?
                </h3>
                <p className="text-gray-600">
                  Oferecemos garantia de reembolso de 14 dias para todas as assinaturas. 
                  Se não ficar satisfeito, devolvemos seu dinheiro sem perguntas.
                </p>
              </div>
            </div>
          </div>

          {/* CTA Final */}
          <div className="text-center mt-16">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Shield className="w-4 h-4" />
              Pagamento 100% Seguro
            </div>
            <p className="text-gray-600 mb-6">
              Aceitamos todos os principais cartões de crédito e métodos de pagamento
            </p>
            <div className="flex items-center justify-center gap-4 text-gray-400">
              <span className="text-2xl">💳</span>
              <span className="text-2xl">🔒</span>
              <span className="text-2xl">✓</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
