'use client';

import { useState } from 'react';
import { Camera, Loader2, CheckCircle } from 'lucide-react';
import { Food } from '@/lib/types';

interface FoodScannerProps {
  onScanComplete?: (foods: Food[]) => void;
}

export default function FoodScanner({ onScanComplete }: FoodScannerProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [scannedFoods, setScannedFoods] = useState<Food[]>([]);

  const simulateScan = () => {
    setIsScanning(true);
    
    // Simula análise de IA (2 segundos)
    setTimeout(() => {
      const mockFoods: Food[] = [
        {
          id: '1',
          name: 'Arroz Integral',
          quantity: '150g',
          nutrition: {
            calories: 195,
            protein: 4.5,
            carbs: 40.5,
            fat: 1.5,
            fiber: 3.0,
          },
        },
        {
          id: '2',
          name: 'Peito de Frango Grelhado',
          quantity: '120g',
          nutrition: {
            calories: 198,
            protein: 37.2,
            carbs: 0,
            fat: 4.3,
            fiber: 0,
          },
        },
        {
          id: '3',
          name: 'Brócolis Cozido',
          quantity: '100g',
          nutrition: {
            calories: 35,
            protein: 2.4,
            carbs: 7.2,
            fat: 0.4,
            fiber: 3.3,
          },
        },
      ];
      
      setScannedFoods(mockFoods);
      setIsScanning(false);
      onScanComplete?.(mockFoods);
    }, 2000);
  };

  const totalNutrition = scannedFoods.reduce(
    (acc, food) => ({
      calories: acc.calories + food.nutrition.calories,
      protein: acc.protein + food.nutrition.protein,
      carbs: acc.carbs + food.nutrition.carbs,
      fat: acc.fat + food.nutrition.fat,
      fiber: acc.fiber + food.nutrition.fiber,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 }
  );

  return (
    <div className="w-full">
      {/* Botão de Scan */}
      <button
        onClick={simulateScan}
        disabled={isScanning}
        className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-4 px-6 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-3"
      >
        {isScanning ? (
          <>
            <Loader2 className="w-6 h-6 animate-spin" />
            Analisando sua refeição...
          </>
        ) : (
          <>
            <Camera className="w-6 h-6" />
            Escanear Refeição
          </>
        )}
      </button>

      {/* Resultados */}
      {scannedFoods.length > 0 && !isScanning && (
        <div className="mt-6 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center gap-2 text-emerald-600">
            <CheckCircle className="w-5 h-5" />
            <h3 className="font-semibold text-lg">Alimentos Identificados</h3>
          </div>

          {/* Lista de Alimentos */}
          <div className="space-y-3">
            {scannedFoods.map((food) => (
              <div
                key={food.id}
                className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-900">{food.name}</h4>
                    <p className="text-sm text-gray-500">{food.quantity}</p>
                  </div>
                  <span className="text-emerald-600 font-bold text-lg">
                    {food.nutrition.calories} kcal
                  </span>
                </div>
                
                <div className="grid grid-cols-4 gap-2 text-center text-sm">
                  <div>
                    <p className="text-gray-500 text-xs">Proteína</p>
                    <p className="font-semibold text-gray-900">{food.nutrition.protein}g</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">Carbs</p>
                    <p className="font-semibold text-gray-900">{food.nutrition.carbs}g</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">Gordura</p>
                    <p className="font-semibold text-gray-900">{food.nutrition.fat}g</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">Fibra</p>
                    <p className="font-semibold text-gray-900">{food.nutrition.fiber}g</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-4 border border-emerald-200">
            <h4 className="font-semibold text-gray-900 mb-3">Total da Refeição</h4>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
              <div>
                <p className="text-emerald-600 text-xs font-medium">Calorias</p>
                <p className="font-bold text-gray-900 text-lg">{totalNutrition.calories}</p>
              </div>
              <div>
                <p className="text-emerald-600 text-xs font-medium">Proteína</p>
                <p className="font-bold text-gray-900 text-lg">{totalNutrition.protein.toFixed(1)}g</p>
              </div>
              <div>
                <p className="text-emerald-600 text-xs font-medium">Carbs</p>
                <p className="font-bold text-gray-900 text-lg">{totalNutrition.carbs.toFixed(1)}g</p>
              </div>
              <div>
                <p className="text-emerald-600 text-xs font-medium">Gordura</p>
                <p className="font-bold text-gray-900 text-lg">{totalNutrition.fat.toFixed(1)}g</p>
              </div>
              <div>
                <p className="text-emerald-600 text-xs font-medium">Fibra</p>
                <p className="font-bold text-gray-900 text-lg">{totalNutrition.fiber.toFixed(1)}g</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
