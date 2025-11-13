import { NextRequest, NextResponse } from 'next/server';
import { analyzeFoodImage } from '@/lib/openai';
import { supabase } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  try {
    const { imageUrl, userId } = await req.json();

    if (!imageUrl || !userId) {
      return NextResponse.json(
        { error: 'Imagem e ID do usuário são obrigatórios' },
        { status: 400 }
      );
    }

    // Verificar limite diário do usuário
    const { data: user } = await supabase
      .from('users')
      .select('subscription_status')
      .eq('id', userId)
      .single();

    if (!user) {
      return NextResponse.json(
        { error: 'Usuário não encontrado' },
        { status: 404 }
      );
    }

    // Verificar limite para usuários gratuitos
    if (user.subscription_status === 'free') {
      const today = new Date().toISOString().split('T')[0];
      const { count } = await supabase
        .from('food_scans')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', userId)
        .gte('created_at', today);

      if (count && count >= 5) {
        return NextResponse.json(
          { error: 'Limite diário atingido. Faça upgrade para Premium!' },
          { status: 403 }
        );
      }
    }

    // Analisar imagem com OpenAI
    const nutritionalInfo = await analyzeFoodImage(imageUrl);

    // Salvar no banco de dados
    const { data: foodScan, error } = await supabase
      .from('food_scans')
      .insert({
        user_id: userId,
        image_url: imageUrl,
        food_name: nutritionalInfo.foodName,
        calories: nutritionalInfo.calories,
        protein: nutritionalInfo.protein,
        carbs: nutritionalInfo.carbs,
        fat: nutritionalInfo.fat,
        fiber: nutritionalInfo.fiber,
        sugar: nutritionalInfo.sugar,
        sodium: nutritionalInfo.sodium,
        confidence: nutritionalInfo.confidence,
        description: nutritionalInfo.description,
      })
      .select()
      .single();

    if (error) {
      throw error;
    }

    return NextResponse.json({
      success: true,
      data: {
        ...foodScan,
        nutritionalInfo,
      },
    });
  } catch (error: any) {
    console.error('Erro ao analisar comida:', error);
    return NextResponse.json(
      { error: error.message || 'Erro ao processar imagem' },
      { status: 500 }
    );
  }
}
