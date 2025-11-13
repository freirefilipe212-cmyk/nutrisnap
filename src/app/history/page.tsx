'use client';

import { useState, useEffect } from 'react';
import { Calendar, TrendingUp, Trash2, AlertCircle } from 'lucide-react';
import Navbar from '@/components/custom/navbar';
import Link from 'next/link';

interface MealRecord {
  food: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  image: string;
  date: string;
}

export default function HistoryPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [history, setHistory] = useState<MealRecord[]>([]);

  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    setIsLoggedIn(loggedIn);

    if (loggedIn) {
      const savedHistory = JSON.parse(localStorage.getItem('mealHistory') || '[]');
      setHistory(savedHistory);
    }
  }, []);

  const deleteMeal = (index: number) => {
    const newHistory = history.filter((_, i) => i !== index);
    setHistory(newHistory);
    localStorage.setItem('mealHistory', JSON.stringify(newHistory));
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-white flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <AlertCircle className="w-16 h-16 text-orange-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Acesso Restrito</h2>
          <p className="text-gray-600 mb-6">
            Você precisa estar logado para ver seu histórico.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/login"
              className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
            >
              Fazer Login
            </Link>
            <Link
              href="/cadastro"
              className="bg-white text-gray-900 px-6 py-3 rounded-xl font-semibold border-2 border-gray-200 hover:border-emerald-500 transition-all"
            >
              Criar Conta
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-white pb-20 md:pb-8 md:pt-20">
      <Navbar />
      
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Refeições Recentes
          </h1>
          <p className="text-gray-600">
            Histórico das suas últimas refeições escaneadas
          </p>
        </div>

        {history.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Nenhuma refeição registrada
            </h3>
            <p className="text-gray-600 mb-6">
              Comece escaneando sua primeira refeição!
            </p>
            <Link
              href="/scan"
              className="inline-block bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
            >
              Escanear Refeição
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Resumo Diário */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
                <h2 className="text-xl font-bold text-gray-900">Resumo de Hoje</h2>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-orange-50 rounded-xl">
                  <p className="text-sm text-gray-600 mb-1">Total Calorias</p>
                  <p className="text-2xl font-bold text-orange-600">
                    {history.reduce((sum, meal) => sum + meal.calories, 0)}
                  </p>
                  <p className="text-xs text-gray-500">kcal</p>
                </div>

                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <p className="text-sm text-gray-600 mb-1">Proteínas</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {history.reduce((sum, meal) => sum + meal.protein, 0)}g
                  </p>
                </div>

                <div className="text-center p-4 bg-yellow-50 rounded-xl">
                  <p className="text-sm text-gray-600 mb-1">Carboidratos</p>
                  <p className="text-2xl font-bold text-yellow-600">
                    {history.reduce((sum, meal) => sum + meal.carbs, 0)}g
                  </p>
                </div>

                <div className="text-center p-4 bg-red-50 rounded-xl">
                  <p className="text-sm text-gray-600 mb-1">Gorduras</p>
                  <p className="text-2xl font-bold text-red-600">
                    {history.reduce((sum, meal) => sum + meal.fat, 0)}g
                  </p>
                </div>
              </div>
            </div>

            {/* Lista de Refeições */}
            <div className="space-y-4">
              {history.map((meal, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-lg p-4 md:p-6 hover:shadow-xl transition-all"
                >
                  <div className="flex flex-col md:flex-row gap-4">
                    {/* Imagem */}
                    <div className="w-full md:w-32 h-32 flex-shrink-0">
                      <img
                        src={meal.image}
                        alt={meal.food}
                        className="w-full h-full object-cover rounded-xl"
                      />
                    </div>

                    {/* Informações */}
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900 mb-1">
                            {meal.food}
                          </h3>
                          <p className="text-sm text-gray-500 flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {formatDate(meal.date)}
                          </p>
                        </div>
                        <button
                          onClick={() => deleteMeal(index)}
                          className="text-red-500 hover:text-red-700 transition-colors p-2"
                          title="Excluir refeição"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>

                      {/* Nutrientes */}
                      <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
                        <div className="bg-orange-50 p-2 rounded-lg text-center">
                          <p className="text-xs text-gray-600">Calorias</p>
                          <p className="text-sm font-bold text-orange-600">{meal.calories}</p>
                        </div>
                        <div className="bg-blue-50 p-2 rounded-lg text-center">
                          <p className="text-xs text-gray-600">Proteínas</p>
                          <p className="text-sm font-bold text-blue-600">{meal.protein}g</p>
                        </div>
                        <div className="bg-yellow-50 p-2 rounded-lg text-center">
                          <p className="text-xs text-gray-600">Carbs</p>
                          <p className="text-sm font-bold text-yellow-600">{meal.carbs}g</p>
                        </div>
                        <div className="bg-red-50 p-2 rounded-lg text-center">
                          <p className="text-xs text-gray-600">Gorduras</p>
                          <p className="text-sm font-bold text-red-600">{meal.fat}g</p>
                        </div>
                        <div className="bg-green-50 p-2 rounded-lg text-center">
                          <p className="text-xs text-gray-600">Fibras</p>
                          <p className="text-sm font-bold text-green-600">{meal.fiber}g</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
