'use client';

import Navbar from '@/components/custom/navbar';
import { Trophy, Star, Flame, Target, TrendingUp, Award, Lock } from 'lucide-react';

export default function Achievements() {
  const achievements = [
    {
      id: '1',
      title: 'Primeira Refeição',
      description: 'Registre sua primeira refeição',
      icon: Star,
      points: 10,
      unlocked: true,
      unlockedAt: '15 Jan 2024',
    },
    {
      id: '2',
      title: 'Sequência de 7 Dias',
      description: 'Registre refeições por 7 dias consecutivos',
      icon: Flame,
      points: 50,
      unlocked: true,
      unlockedAt: '22 Jan 2024',
    },
    {
      id: '3',
      title: 'Meta Atingida',
      description: 'Atinja sua meta diária de calorias',
      icon: Target,
      points: 25,
      unlocked: true,
      unlockedAt: '16 Jan 2024',
    },
    {
      id: '4',
      title: 'Proteína Master',
      description: 'Atinja sua meta de proteínas por 5 dias',
      icon: TrendingUp,
      points: 75,
      unlocked: true,
      unlockedAt: '20 Jan 2024',
    },
    {
      id: '5',
      title: 'Sequência de 30 Dias',
      description: 'Registre refeições por 30 dias consecutivos',
      icon: Trophy,
      points: 200,
      unlocked: false,
    },
    {
      id: '6',
      title: 'Nutricionista Amador',
      description: 'Registre 100 refeições',
      icon: Award,
      points: 150,
      unlocked: false,
    },
  ];

  const unlockedAchievements = achievements.filter(a => a.unlocked);
  const lockedAchievements = achievements.filter(a => !a.unlocked);
  const totalPoints = unlockedAchievements.reduce((sum, a) => sum + a.points, 0);

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-8 md:pt-16">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Conquistas
          </h1>
          <p className="text-gray-600">
            Acompanhe seu progresso e desbloqueie recompensas
          </p>
        </div>

        {/* Estatísticas */}
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-6 text-white shadow-lg">
            <Trophy className="w-8 h-8 mb-3 opacity-90" />
            <p className="text-3xl font-bold mb-1">{unlockedAchievements.length}</p>
            <p className="text-sm opacity-90">Conquistas Desbloqueadas</p>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white shadow-lg">
            <Star className="w-8 h-8 mb-3 opacity-90" />
            <p className="text-3xl font-bold mb-1">{totalPoints}</p>
            <p className="text-sm opacity-90">Pontos Totais</p>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
            <Flame className="w-8 h-8 mb-3 opacity-90" />
            <p className="text-3xl font-bold mb-1">7</p>
            <p className="text-sm opacity-90">Dias de Sequência</p>
          </div>
        </div>

        {/* Conquistas Desbloqueadas */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Desbloqueadas</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {unlockedAchievements.map((achievement) => {
              const Icon = achievement.icon;
              return (
                <div
                  key={achievement.id}
                  className="bg-white rounded-2xl p-6 shadow-sm border-2 border-emerald-200 hover:shadow-md transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-7 h-7 text-emerald-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">
                        {achievement.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">
                        {achievement.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-emerald-600 font-medium">
                          +{achievement.points} pontos
                        </span>
                        <span className="text-xs text-gray-500">
                          {achievement.unlockedAt}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Conquistas Bloqueadas */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Bloqueadas</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {lockedAchievements.map((achievement) => {
              const Icon = achievement.icon;
              return (
                <div
                  key={achievement.id}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 opacity-60 hover:opacity-80 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center flex-shrink-0 relative">
                      <Icon className="w-7 h-7 text-gray-400" />
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-gray-300 rounded-full flex items-center justify-center">
                        <Lock className="w-3 h-3 text-gray-600" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">
                        {achievement.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">
                        {achievement.description}
                      </p>
                      <span className="text-xs text-gray-500 font-medium">
                        +{achievement.points} pontos
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Ranking (Preview) */}
        <div className="mt-8 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 border border-purple-200">
          <div className="flex items-center gap-3 mb-4">
            <Trophy className="w-6 h-6 text-purple-600" />
            <h3 className="text-xl font-semibold text-gray-900">Ranking Global</h3>
          </div>
          <p className="text-gray-700 mb-4">
            Você está em <span className="font-bold text-purple-600">#127</span> no ranking global!
          </p>
          <button className="w-full bg-purple-600 text-white py-3 rounded-xl font-semibold hover:bg-purple-700 transition-colors">
            Ver Ranking Completo
          </button>
        </div>
      </div>
    </div>
  );
}
