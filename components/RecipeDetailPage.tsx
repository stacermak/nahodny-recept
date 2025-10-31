
import React from 'react';
import Link from 'next/link';
import { Recipe } from '../types';
import ClockIcon from './icons/ClockIcon';
import TagIcon from './icons/TagIcon';

interface RecipeDetailPageProps {
    recipe: Recipe;
    onBack?: () => void;
}

const RecipeDetailPage: React.FC<RecipeDetailPageProps> = ({ recipe, onBack }) => {
    const backButtonContent = (
        <>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Zpět na seznam receptů
        </>
    );

    const backButtonClassName = "inline-flex items-center text-orange-600 hover:text-orange-800 font-medium transition";

    return (
        <main className="container mx-auto px-4 py-8">
            <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="p-4 sm:p-6">
                    {/* FIX: Conditionally render a button for onClick or a Link for href */}
                    {onBack ? (
                        <button onClick={onBack} className={backButtonClassName}>
                            {backButtonContent}
                        </button>
                    ) : (
                        <Link
                            href="/"
                            className={backButtonClassName}
                        >
                            {backButtonContent}
                        </Link>
                    )}
                </div>
                
                <img className="w-full h-64 sm:h-80 object-cover" src={recipe.imageUrl} alt={recipe.title} />
                
                <div className="p-6 sm:p-8">
                    <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">{recipe.title}</h1>
                    <p className="text-gray-600 mb-6 text-base sm:text-lg">{recipe.description}</p>
                    
                    <div className="flex flex-wrap gap-4 sm:gap-6 text-gray-700 mb-8 border-y py-4">
                       <div className="flex items-center">
                            <ClockIcon className="h-5 w-5 mr-2 text-orange-500" />
                            <strong>Doba přípravy:</strong><span className="ml-2">{recipe.prepTime} minut</span>
                        </div>
                         <div className="flex items-center">
                            <TagIcon className="h-5 w-5 mr-2 text-orange-500" />
                            <strong>Typ jídla:</strong><span className="ml-2">{recipe.mealType}</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="md:col-span-1">
                            <h3 className="text-2xl font-semibold mb-4 text-gray-800">Ingredience</h3>
                            <ul className="list-disc list-inside space-y-2 text-gray-700">
                                {recipe.ingredients.map((ing, index) => (
                                    <li key={index}>{ing}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="md:col-span-2">
                            <h3 className="text-2xl font-semibold mb-4 text-gray-800">Postup</h3>
                            <ol className="list-decimal list-inside space-y-4 text-gray-700 prose max-w-none">
                                {recipe.instructions.map((step, index) => (
                                    <li key={index}>{step}</li>
                                ))}
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default RecipeDetailPage;
