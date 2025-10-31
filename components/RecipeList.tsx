
import React from 'react';
import { Recipe } from '../types';
import RecipeCard from './RecipeCard';

interface RecipeListProps {
    recipes: Recipe[];
    onRecipeSelect?: (recipe: Recipe) => void;
}

const RecipeList: React.FC<RecipeListProps> = ({ recipes, onRecipeSelect }) => {
    if (recipes.length === 0) {
        return <p className="text-center text-gray-500 mt-12">Nebyly nalezeny žádné recepty. Zkuste jiné vyhledávání nebo přidejte nový recept!</p>;
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {/* FIX: Pass onRecipeSelect to RecipeCard */}
            {recipes.map(recipe => (
                <RecipeCard key={recipe.id} recipe={recipe} onRecipeSelect={onRecipeSelect} />
            ))}
        </div>
    );
};

export default RecipeList;
