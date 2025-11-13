import OpenAI from 'openai';

// Cliente OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface NutritionalInfo {
  foodName: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number;
  sugar?: number;
  sodium?: number;
  confidence: number;
  description?: string;
}

/**
 * Analisa uma imagem de comida e retorna informações nutricionais
 * @param imageUrl URL da imagem ou base64
 * @returns Informações nutricionais detectadas
 */
export async function analyzeFoodImage(imageUrl: string): Promise<NutritionalInfo> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `Analise esta imagem de comida e forneça informações nutricionais detalhadas.
              
              Retorne APENAS um objeto JSON válido (sem markdown, sem explicações) com esta estrutura exata:
              {
                "foodName": "nome do alimento em português",
                "calories": número_de_calorias_estimadas,
                "protein": gramas_de_proteína,
                "carbs": gramas_de_carboidratos,
                "fat": gramas_de_gordura,
                "fiber": gramas_de_fibra,
                "sugar": gramas_de_açúcar,
                "sodium": miligramas_de_sódio,
                "confidence": número_entre_0_e_1_indicando_confiança,
                "description": "breve descrição do prato"
              }
              
              Seja preciso nas estimativas nutricionais baseado no tamanho aparente da porção.`
            },
            {
              type: "image_url",
              image_url: {
                url: imageUrl,
              },
            },
          ],
        },
      ],
      max_tokens: 500,
      response_format: { type: "json_object" }
    });

    const content = response.choices[0].message.content;
    if (!content) {
      throw new Error('Nenhuma resposta da API');
    }

    const nutritionalInfo = JSON.parse(content) as NutritionalInfo;
    
    // Validação básica
    if (!nutritionalInfo.foodName || typeof nutritionalInfo.calories !== 'number') {
      throw new Error('Resposta inválida da API');
    }

    return nutritionalInfo;
  } catch (error) {
    console.error('Erro ao analisar imagem:', error);
    throw new Error('Não foi possível analisar a imagem. Tente novamente.');
  }
}

/**
 * Gera sugestões de receitas saudáveis baseadas em preferências
 * @param preferences Preferências do usuário (vegetariano, vegano, etc.)
 * @param calorieTarget Meta de calorias
 * @returns Lista de sugestões de receitas
 */
export async function generateRecipeSuggestions(
  preferences: string[],
  calorieTarget?: number
): Promise<string[]> {
  try {
    const prompt = `Sugira 5 receitas saudáveis ${
      preferences.length > 0 ? `que sejam ${preferences.join(', ')}` : ''
    }${calorieTarget ? ` com aproximadamente ${calorieTarget} calorias` : ''}.
    
    Retorne APENAS um array JSON de strings com os nomes das receitas (sem markdown, sem explicações).
    Exemplo: ["Receita 1", "Receita 2", "Receita 3", "Receita 4", "Receita 5"]`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 300,
      response_format: { type: "json_object" }
    });

    const content = response.choices[0].message.content;
    if (!content) {
      throw new Error('Nenhuma resposta da API');
    }

    const result = JSON.parse(content);
    return result.recipes || [];
  } catch (error) {
    console.error('Erro ao gerar sugestões:', error);
    return [];
  }
}

export { openai };
