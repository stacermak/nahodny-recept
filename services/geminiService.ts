import { GoogleGenAI, Type } from "@google/genai";
import { Recipe, MealType } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const recipeSchema = {
    type: Type.OBJECT,
    properties: {
        title: {
            type: Type.STRING,
            description: "Název receptu."
        },
        description: {
            type: Type.STRING,
            description: "Krátký, lákavý popis jídla."
        },
        prepTime: {
            type: Type.INTEGER,
            description: "Celková doba přípravy a vaření v minutách."
        },
        mealType: {
            type: Type.STRING,
            description: "Kategorie jídla.",
            enum: Object.values(MealType),
        },
        ingredients: {
            type: Type.ARRAY,
            description: "Seznam ingrediencí potřebných pro recept.",
            items: {
                type: Type.STRING
            }
        },
        instructions: {
            type: Type.ARRAY,
            description: "Seznam kroků pro přípravu jídla.",
            items: {
                type: Type.STRING
            }
        }
    },
    required: ["title", "description", "prepTime", "mealType", "ingredients", "instructions"]
};

export const generateRecipeWithAI = async (prompt: string): Promise<Omit<Recipe, 'id' | 'imageUrl'> | null> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Vygeneruj recept v českém jazyce na základě následujícího zadání: "${prompt}". Ujisti se, že výstup je kreativní, jasný a dodržuje standardní formát receptů.`,
            config: {
                responseMimeType: 'application/json',
                responseSchema: recipeSchema,
                temperature: 0.8,
            },
        });

        const jsonText = response.text.trim();
        const recipeData = JSON.parse(jsonText);
        
        // Validate mealType from response
        if (Object.values(MealType).includes(recipeData.mealType as MealType)) {
             return recipeData as Omit<Recipe, 'id' | 'imageUrl'>;
        } else {
            console.warn(`Generated recipe has invalid mealType: ${recipeData.mealType}. Defaulting to 'Večeře'.`);
            recipeData.mealType = MealType.Večeře;
            return recipeData as Omit<Recipe, 'id' | 'imageUrl'>;
        }

    } catch (error) {
        console.error("Error generating recipe with Gemini:", error);
        return null;
    }
};
