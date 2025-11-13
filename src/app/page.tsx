'use client';

import Link from 'next/link';
import { Camera, TrendingUp, Award, Sparkles, Check, Crown, Star } from 'lucide-react';
import Navbar from '@/components/custom/navbar';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      <Navbar />
      
      {/* Hero Section */}
      <div className="pt-20 md:pt-32 pb-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Reconhecimento Nutricional por IA
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Descubra o que você está
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-600"> comendo</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Tire uma foto da sua refeição e receba análise nutricional completa em segundos. 
            Acompanhe suas metas e conquiste uma vida mais saudável.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/cadastro"
              className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
            >
              <Camera className="w-5 h-5" />
              Começar Agora
            </Link>
            <Link
              href="/premium"
              className="w-full sm:w-auto bg-white text-gray-900 px-8 py-4 rounded-2xl font-semibold text-lg border-2 border-gray-200 hover:border-emerald-500 transition-all duration-300 hover:scale-105"
            >
              Ver Planos
            </Link>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            Como Funciona
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Camera className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">1. Tire uma Foto</h3>
              <p className="text-gray-600">
                Fotografe sua refeição com o celular. Simples e rápido.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">2. IA Analisa</h3>
              <p className="text-gray-600">
                Nossa inteligência artificial identifica os alimentos e calcula os nutrientes.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">3. Acompanhe</h3>
              <p className="text-gray-600">
                Veja seu progresso, conquiste metas e melhore sua alimentação.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="py-16 px-4 bg-gradient-to-b from-white to-emerald-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
            O Que Nossos Usuários Dizem
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Milhares de pessoas já transformaram sua alimentação com o NutriSnap
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "Incrível! Perdi 8kg em 3 meses apenas acompanhando minhas refeições. A análise por foto é super prática e precisa."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center text-white font-bold">
                  MC
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Maria Clara</p>
                  <p className="text-sm text-gray-500">Lisboa, Portugal</p>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "Finalmente consigo controlar minha alimentação sem complicação. O app é intuitivo e as sugestões de receitas são ótimas!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold">
                  RS
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Ricardo Silva</p>
                  <p className="text-sm text-gray-500">Porto, Portugal</p>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "Como atleta, preciso controlar meus macros. O NutriSnap tornou isso muito mais fácil. Recomendo demais!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-white font-bold">
                  AF
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Ana Ferreira</p>
                  <p className="text-sm text-gray-500">Coimbra, Portugal</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Planos Preview */}
      <div className="py-16 px-4 bg-emerald-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
            Escolha Seu Plano
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Comece grátis e evolua conforme suas necessidades
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Free */}
            <div className="bg-white rounded-2xl p-8 border-2 border-gray-200 hover:border-emerald-500 transition-all duration-300 hover:shadow-xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Gratuito</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">€0</span>
                <span className="text-gray-600">/mês</span>
              </div>
              
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">Até 5 refeições por dia</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">Análise nutricional básica</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">Histórico de 7 dias</span>
                </li>
              </ul>
              
              <Link
                href="/cadastro"
                className="block w-full bg-gray-100 text-gray-900 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors text-center"
              >
                Começar Grátis
              </Link>
            </div>

            {/* Premium */}
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-8 text-white transform scale-105 shadow-2xl relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                Mais Popular
              </div>
              
              <h3 className="text-2xl font-bold mb-2">Premium</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">€4,70</span>
                <span className="opacity-90">/mês</span>
              </div>
              
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>Refeições ilimitadas</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>Análise completa de nutrientes</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>Histórico ilimitado + backup</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>Receitas exclusivas</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>Integração Google Fit / Apple Health</span>
                </li>
              </ul>
              
              <Link
                href="/premium"
                className="block w-full bg-white text-emerald-600 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors text-center"
              >
                Assinar Premium
              </Link>
            </div>

            {/* Pro */}
            <div className="bg-white rounded-2xl p-8 border-2 border-orange-200 hover:border-orange-500 transition-all duration-300 hover:shadow-xl">
              <div className="flex items-center gap-2 mb-2">
                <Crown className="w-6 h-6 text-orange-500" />
                <h3 className="text-2xl font-bold text-gray-900">Pro</h3>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">€14,45</span>
                <span className="text-gray-600">/mês</span>
              </div>
              
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">Tudo do Premium +</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">Lista de compras inteligente</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">Consultas com nutricionistas</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">Planos alimentares personalizados</span>
                </li>
              </ul>
              
              <Link
                href="/premium"
                className="block w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all text-center"
              >
                Assinar Pro
              </Link>
            </div>
          </div>

          <div className="text-center mt-8">
            <Link
              href="/premium"
              className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-semibold transition-colors"
            >
              Ver comparação completa de recursos
              <Crown className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* CTA Final */}
      <div className="py-16 px-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <Award className="w-16 h-16 mx-auto mb-6 opacity-90" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Comece Sua Jornada Saudável Hoje
          </h2>
          <p className="text-lg opacity-90 mb-8">
            Junte-se a milhares de usuários que já transformaram sua alimentação
          </p>
          <Link
            href="/cadastro"
            className="inline-block bg-white text-emerald-600 px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            Criar Conta Grátis
          </Link>
        </div>
      </div>

      {/* Footer */}
      <div className="py-8 px-4 bg-gray-900 text-gray-400 text-center pb-24 md:pb-8">
        <p className="text-sm">
          © 2024 NutriSnap. Todos os direitos reservados.
        </p>
      </div>
    </div>
  );
}
