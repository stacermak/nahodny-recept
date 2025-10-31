import React from 'react';
import RecipeDetailPage from '../../../components/RecipeDetailPage';
import { initialRecipes } from '../../../data/recipes';
import { notFound } from 'next/navigation';
import Header from '../../../components/Header';

interface PageProps {
  params: { id: string };
}

export async function generateMetadata({ params }: PageProps) {
  const recipe = initialRecipes.find(r => r.id === params.id);
  return {
    title: recipe ? `${recipe.title} | Vyhledávač Receptů` : 'Recept nenalezen',
    description: recipe?.description,
  };
}

// Note: In a real app with a database, you wouldn't need a dummy onAddRecipe.
// This is a workaround because the Header component is shared and expects the prop.
const dummyOnAddRecipe = () => {};

export default function RecipePage({ params }: PageProps) {
    const { id } = params;
    // In a real app, you would fetch this data from a database or API.
    const recipe = initialRecipes.find(r => r.id === id);

    if (!recipe) {
        notFound();
    }

    return (
        <>
            <Header onAddRecipe={dummyOnAddRecipe} />
            <RecipeDetailPage recipe={recipe} />
        </>
    );
}
