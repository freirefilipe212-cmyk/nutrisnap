'use client';

import { useState } from 'react';
import Navbar from '@/components/custom/navbar';
import FoodScanner from '@/components/custom/food-scanner';
import { TrendingUp, Flame, Droplet, Target, Calendar } from 'lucide-react';
import { Food } from '@/lib/types';

export default function Dashboard() {
  const [todayMeals, setTodayMeals] = useState<Food[]>([]);

  // Metas diárias (exemplo)
  const dailyGoals = {
    calories: 2000,
    protein: 150,
    carbs: 250,
    fat: 67,
  };

  // Progresso atual
  const currentProgress = todayMeals.reduce(
    (acc, food) => ({
      calories: acc.calories + food.nutrition.calories,
      protein: acc.protein + food.nutrition.protein,
      carbs: acc.carbs + food.nutrition.carbs,
      fat: acc.fat + food.nutrition.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  const handleScanComplete = (foods: Food[]) => {
    setTodayMeals([...todayMeals, ...foods]);
  };

  const getProgressPercentage = (current: number, goal: number) => {
    return Math.min((current / goal) * 100, 100);
  };

  const getProgressColor = (percentage: number) => {
    if (percentage < 70) return 'bg-emerald-500';
    if (percentage < 90) return 'bg-yellow-500';
    if (percentage <= 100) return 'bg-emerald-500';
    return 'bg-red-500';
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-8 md:pt-16">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Olá, João! 👋
          </h1>
          <p className="text-gray-600">
            Vamos registrar suas refeições de hoje
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Coluna Principal */}
          <div className="lg:col-span-2 space-y-6">
            {/* Scanner */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Escanear Nova Refeição
              </h2>
              <FoodScanner onScanComplete={handleScanComplete} />
            </div>

            {/* Progresso Diário */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Progresso de Hoje</h2>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="w-4 h-4" />
                  {new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long' })}
                </div>
              </div>

              <div className="space-y-6">
                {/* Calorias */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2">
                      <Flame className="w-5 h-5 text-orange-500" />
                      <span className="font-semibold text-gray-900">Calorias</span>
                    </div>
                    <span className="text-sm font-medium text-gray-600">
                      {currentProgress.calories} / {dailyGoals.calories} kcal
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full transition-all duration-500 ${getProgressColor(
                        getProgressPercentage(currentProgress.calories, dailyGoals.calories)
                      )}`}
                      style={{
                        width: `${getProgressPercentage(currentProgress.calories, dailyGoals.calories)}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Macros */}
                <div className="grid grid-cols-3 gap-4">
                  {/* Proteína */}
                  <div>
                    <div className="text-center mb-2">
                      <p className="text-sm text-gray-600">Proteína</p>
                      <p className="text-lg font-bold text-gray-900">
                        {currentProgress.protein.toFixed(0)}g
                      </p>
                      <p className="text-xs text-gray-500">de {dailyGoals.protein}g</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-500 ${getProgressColor(
                          getProgressPercentage(currentProgress.protein, dailyGoals.protein)
                        )}`}
                        style={{
                          width: `${getProgressPercentage(currentProgress.protein, dailyGoals.protein)}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Carboidratos */}
                  <div>
                    <div className="text-center mb-2">
                      <p className="text-sm text-gray-600">Carboidratos</p>
                      <p className="text-lg font-bold text-gray-900">
                        {currentProgress.carbs.toFixed(0)}g
                      </p>
                      <p className="text-xs text-gray-500">de {dailyGoals.carbs}g</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-500 ${getProgressColor(
                          getProgressPercentage(currentProgress.carbs, dailyGoals.carbs)
                        )}`}
                        style={{
                          width: `${getProgressPercentage(currentProgress.carbs, dailyGoals.carbs)}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Gorduras */}
                  <div>
                    <div className="text-center mb-2">
                      <p className="text-sm text-gray-600">Gorduras</p>
                      <p className="text-lg font-bold text-gray-900">
                        {currentProgress.fat.toFixed(0)}g
                      </p>
                      <p className="text-xs text-gray-500">de {dailyGoals.fat}g</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-500 ${getProgressColor(
                          getProgressPercentage(currentProgress.fat, dailyGoals.fat)
                        )}`}
                        style={{
                          width: `${getProgressPercentage(currentProgress.fat, dailyGoals.fat)}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Estatísticas Rápidas */}
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-6 text-white shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <Target className="w-6 h-6" />
                <h3 className="font-semibold text-lg">Sua Meta</h3>
              </div>
              <p className="text-3xl font-bold mb-2">Perder Peso</p>
              <p className="text-sm opacity-90">
                Déficit calórico de 500 kcal/dia
              </p>
            </div>

            {/* Sequência */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="w-6 h-6 text-emerald-600" />
                <h3 className="font-semibold text-gray-900">Sequência</h3>
              </div>
              <div className="text-center">
                <p className="text-5xl font-bold text-emerald-600 mb-2">7</p>
                <p className="text-gray-600">dias consecutivos</p>
              </div>
            </div>

            {/* Hidratação */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <Droplet className="w-6 h-6 text-blue-500" />
                <h3 className="font-semibold text-gray-900">Hidratação</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Hoje</span>
                  <span className="font-semibold text-gray-900">1.5L / 2.5L</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-blue-500 h-3 rounded-full transition-all duration-500"
                    style={{ width: '60%' }}
                  />
                </div>
                <button className="w-full bg-blue-50 text-blue-600 py-2 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors">
                  + Adicionar 250ml
                </button>
              </div>
            </div>

            {/* Dica do Dia */}
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6 border border-orange-200">
              <h3 className="font-semibold text-gray-900 mb-2">💡 Dica do Dia</h3>
              <p className="text-sm text-gray-700">
                Inclua mais proteínas no café da manhã para aumentar a saciedade ao longo do dia!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
