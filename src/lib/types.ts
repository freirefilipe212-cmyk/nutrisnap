// Tipos do NutriSnap

export interface User {
  id: string;
  name: string;
  email: string;
  weight: number; // kg
  height: number; // cm
  goal: 'lose' | 'maintain' | 'gain';
  dailyCalories: number;
  dailyProtein: number;
  dailyCarbs: number;
  dailyFat: number;
  plan: 'free' | 'premium' | 'pro';
  points: number;
  streak: number;
}

export interface NutritionalInfo {
  calories: number;
  protein: number; // g
  carbs: number; // g
  fat: number; // g
  fiber: number; // g
  vitamins?: {
    [key: string]: number;
  };
  minerals?: {
    [key: string]: number;
  };
}

export interface Food {
  id: string;
  name: string;
  quantity: string;
  nutrition: NutritionalInfo;
  imageUrl?: string;
}

export interface Meal {
  id: string;
  userId: string;
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  foods: Food[];
  timestamp: Date;
  totalNutrition: NutritionalInfo;
  imageUrl?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  points: number;
  unlocked: boolean;
  unlockedAt?: Date;
}

export interface DailyProgress {
  date: Date;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  mealsCount: number;
}
