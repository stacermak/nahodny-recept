
import React from 'react';
import { Recipe } from '../types';
import XIcon from './icons/XIcon';
import ClockIcon from './icons/ClockIcon';
import TagIcon from './icons/TagIcon';

interface RecipeModalProps {
    recipe: Recipe;
    onClose: () => void;
}

const RecipeModal: React.FC<RecipeModalProps> = ({ recipe, onClose }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto relative animate-fade-in-up">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
                >
                    <XIcon className="h-6 w-6" />
                </button>

                <img className="w-full h-64 object-cover rounded-t-lg" src={recipe.imageUrl} alt={recipe.title} />
                
                <div className="p-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">{recipe.title}</h2>
                    <p className="text-gray-600 mb-6">{recipe.description}</p>
                    
                    <div className="flex flex-wrap gap-4 text-gray-700 mb-6 border-y py-4">
                       <div className="flex items-center">
                            <ClockIcon className="h-5 w-5 mr-2 text-orange-500" />
                            <strong>Prep Time:</strong><span className="ml-2">{recipe.prepTime} minutes</span>
                        </div>
                         <div className="flex items-center">
                            <TagIcon className="h-5 w-5 mr-2 text-orange-500" />
                            <strong>Meal Type:</strong><span className="ml-2">{recipe.mealType}</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="md:col-span-1">
                            <h3 className="text-xl font-semibold mb-3 text-gray-800">Ingredients</h3>
                            <ul className="list-disc list-inside space-y-2 text-gray-600">
                                {recipe.ingredients.map((ing, index) => (
                                    <li key={index}>{ing}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="md:col-span-2">
                            <h3 className="text-xl font-semibold mb-3 text-gray-800">Instructions</h3>
                            <ol className="list-decimal list-inside space-y-3 text-gray-600">
                                {recipe.instructions.map((step, index) => (
                                    <li key={index}>{step}</li>
                                ))}
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RecipeModal;
