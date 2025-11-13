import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Tipos para o banco de dados
export type User = {
  id: string
  email: string
  name: string
  age: number
  weight: number
  height: number
  sex: 'male' | 'female' | 'other'
  created_at: string
  subscription_status: 'free' | 'premium'
}

export type FoodScan = {
  id: string
  user_id: string
  image_url: string
  food_name: string
  calories: number
  protein: number
  carbs: number
  fat: number
  created_at: string
}
