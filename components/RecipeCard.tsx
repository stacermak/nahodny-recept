
import React from 'react';
import Link from 'next/link';
import { Recipe } from '../types';
import ClockIcon from './icons/ClockIcon';
import TagIcon from './icons/TagIcon';

interface RecipeCardProps {
    recipe: Recipe;
    onRecipeSelect?: (recipe: Recipe) => void;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onRecipeSelect }) => {
    const cardContent = (
        <>
            <img className="w-full h-48 object-cover" src={recipe.imageUrl} alt={recipe.title} />
            <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 group-hover:text-orange-600 transition-colors">{recipe.title}</h3>
                <p className="text-gray-600 mt-2 text-sm h-10 overflow-hidden">{recipe.description}</p>
                <div className="mt-4 flex justify-between items-center text-sm text-gray-500">
                    <div className="flex items-center">
                        <ClockIcon className="h-4 w-4 mr-1" />
                        <span>{recipe.prepTime} min</span>
                    </div>
                    <div className="flex items-center">
                         <TagIcon className="h-4 w-4 mr-1" />
                        <span>{recipe.mealType}</span>
                    </div>
                </div>
            </div>
        </>
    );

    const className = "block bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer transform hover:-translate-y-1 transition-all duration-300 group";

    // FIX: Conditionally render a clickable div for onClick or a Link for href
    if (onRecipeSelect) {
        return (
            <div onClick={() => onRecipeSelect(recipe)} className={className}>
                {cardContent}
            </div>
        );
    }
    
    return (
        <Link 
            href={`/recipe/${recipe.id}`}
            className={className}
        >
            {cardContent}
        </Link>
    );
};

export default RecipeCard;
