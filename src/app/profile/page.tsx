'use client';

import { useState } from 'react';
import Navbar from '@/components/custom/navbar';
import { User, Target, TrendingUp, Settings, Crown, LogOut } from 'lucide-react';

export default function Profile() {
  const [userData] = useState({
    name: 'João Silva',
    email: 'joao.silva@email.com',
    weight: 82,
    height: 175,
    goal: 'lose',
    plan: 'premium',
    points: 1250,
    streak: 7,
    joinedDate: '15 de Janeiro, 2024',
  });

  const goalLabels = {
    lose: 'Perder Peso',
    maintain: 'Manter Peso',
    gain: 'Ganhar Massa',
  };

  const planLabels = {
    free: 'Gratuito',
    premium: 'Premium',
    pro: 'Pro',
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-8 md:pt-16">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Meu Perfil
          </h1>
          <p className="text-gray-600">
            Gerencie suas informações e preferências
          </p>
        </div>

        <div className="space-y-6">
          {/* Card do Usuário */}
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                  <User className="w-10 h-10" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-1">{userData.name}</h2>
                  <p className="text-sm opacity-90">{userData.email}</p>
                  <p className="text-xs opacity-75 mt-1">Membro desde {userData.joinedDate}</p>
                </div>
              </div>
              {userData.plan === 'premium' && (
                <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                  <Crown className="w-4 h-4" />
                  <span className="text-sm font-semibold">Premium</span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                <p className="text-2xl font-bold">{userData.points}</p>
                <p className="text-xs opacity-90">Pontos</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                <p className="text-2xl font-bold">{userData.streak}</p>
                <p className="text-xs opacity-90">Dias Seguidos</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                <p className="text-2xl font-bold">87%</p>
                <p className="text-xs opacity-90">Taxa de Sucesso</p>
              </div>
            </div>
          </div>

          {/* Informações Físicas */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
              Informações Físicas
            </h3>
            
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="text-sm text-gray-600 mb-1">Peso Atual</p>
                <p className="text-2xl font-bold text-gray-900">{userData.weight} kg</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="text-sm text-gray-600 mb-1">Altura</p>
                <p className="text-2xl font-bold text-gray-900">{userData.height} cm</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="text-sm text-gray-600 mb-1">IMC</p>
                <p className="text-2xl font-bold text-gray-900">
                  {(userData.weight / Math.pow(userData.height / 100, 2)).toFixed(1)}
                </p>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="text-sm text-gray-600 mb-1">Meta Peso</p>
                <p className="text-2xl font-bold text-gray-900">75 kg</p>
              </div>
            </div>
          </div>

          {/* Objetivo */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-emerald-600" />
              Objetivo Atual
            </h3>
            
            <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200">
              <p className="text-lg font-semibold text-emerald-900 mb-2">
                {goalLabels[userData.goal as keyof typeof goalLabels]}
              </p>
              <p className="text-sm text-emerald-700">
                Déficit calórico de 500 kcal/dia para perda gradual e saudável
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
                Alterar Objetivo
              </button>
              <button className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-lg text-sm font-medium hover:bg-emerald-200 transition-colors">
                Ajustar Metas
              </button>
            </div>
          </div>

          {/* Metas Diárias */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Metas Nutricionais Diárias
            </h3>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Calorias</span>
                <span className="font-semibold text-gray-900">2000 kcal</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Proteínas</span>
                <span className="font-semibold text-gray-900">150g</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Carboidratos</span>
                <span className="font-semibold text-gray-900">250g</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Gorduras</span>
                <span className="font-semibold text-gray-900">67g</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Água</span>
                <span className="font-semibold text-gray-900">2.5L</span>
              </div>
            </div>
          </div>

          {/* Plano Atual */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Crown className="w-5 h-5 text-orange-500" />
              Plano Atual: {planLabels[userData.plan as keyof typeof planLabels]}
            </h3>
            
            <div className="p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-200 mb-4">
              <p className="text-sm text-gray-700 mb-3">
                Você está aproveitando todos os benefícios do plano Premium!
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                  Refeições ilimitadas
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                  Análise nutricional completa
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                  Histórico ilimitado
                </li>
              </ul>
            </div>

            <button className="w-full px-4 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all">
              Fazer Upgrade para Pro
            </button>
          </div>

          {/* Ações */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Settings className="w-5 h-5 text-gray-600" />
              Configurações
            </h3>
            
            <div className="space-y-2">
              <button className="w-full px-4 py-3 bg-gray-50 text-gray-700 rounded-lg text-left font-medium hover:bg-gray-100 transition-colors">
                Notificações
              </button>
              <button className="w-full px-4 py-3 bg-gray-50 text-gray-700 rounded-lg text-left font-medium hover:bg-gray-100 transition-colors">
                Privacidade e Segurança
              </button>
              <button className="w-full px-4 py-3 bg-gray-50 text-gray-700 rounded-lg text-left font-medium hover:bg-gray-100 transition-colors">
                Integrações
              </button>
              <button className="w-full px-4 py-3 bg-gray-50 text-gray-700 rounded-lg text-left font-medium hover:bg-gray-100 transition-colors">
                Ajuda e Suporte
              </button>
              <button className="w-full px-4 py-3 bg-red-50 text-red-600 rounded-lg text-left font-medium hover:bg-red-100 transition-colors flex items-center gap-2">
                <LogOut className="w-4 h-4" />
                Sair da Conta
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
