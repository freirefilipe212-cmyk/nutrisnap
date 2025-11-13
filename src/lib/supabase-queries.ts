import { supabase } from './supabase'
import type { User, FoodScan } from './supabase'

// Autenticação
export async function signUp(email: string, password: string, userData: Omit<User, 'id' | 'created_at' | 'subscription_status'>) {
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
  })

  if (authError) throw authError

  // Criar perfil do usuário
  if (authData.user) {
    const { error: profileError } = await supabase
      .from('users')
      .insert({
        id: authData.user.id,
        email: authData.user.email,
        ...userData,
        subscription_status: 'free'
      })

    if (profileError) throw profileError
  }

  return authData
}

export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) throw error
  return data
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

export async function getCurrentUser() {
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

// Perfil do usuário
export async function getUserProfile(userId: string): Promise<User | null> {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single()

  if (error) throw error
  return data
}

export async function updateUserProfile(userId: string, updates: Partial<User>) {
  const { data, error } = await supabase
    .from('users')
    .update(updates)
    .eq('id', userId)
    .select()
    .single()

  if (error) throw error
  return data
}

// Scans de comida
export async function saveFoodScan(scan: Omit<FoodScan, 'id' | 'created_at'>) {
  const { data, error } = await supabase
    .from('food_scans')
    .insert(scan)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function getUserFoodScans(userId: string): Promise<FoodScan[]> {
  const { data, error } = await supabase
    .from('food_scans')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data || []
}

// Upload de imagem
export async function uploadFoodImage(file: File, userId: string): Promise<string> {
  const fileExt = file.name.split('.').pop()
  const fileName = `${userId}/${Date.now()}.${fileExt}`

  const { data, error } = await supabase.storage
    .from('food-images')
    .upload(fileName, file)

  if (error) throw error

  const { data: { publicUrl } } = supabase.storage
    .from('food-images')
    .getPublicUrl(fileName)

  return publicUrl
}

// Assinatura Premium
export async function upgradeToPremium(userId: string) {
  const { data, error } = await supabase
    .from('users')
    .update({ subscription_status: 'premium' })
    .eq('id', userId)
    .select()
    .single()

  if (error) throw error
  return data
}
