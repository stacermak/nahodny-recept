import React, { useState } from 'react';
import { Recipe, MealType } from '../types';
import XIcon from './icons/XIcon';

interface AddRecipeModalProps {
    onClose: () => void;
    onAddRecipe: (recipe: Omit<Recipe, 'id' | 'imageUrl'>) => void;
}

const AddRecipeModal: React.FC<AddRecipeModalProps> = ({ onClose, onAddRecipe }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [prepTime, setPrepTime] = useState('');
    const [mealType, setMealType] = useState<MealType>(MealType.Večeře);
    const [ingredients, setIngredients] = useState('');
    const [instructions, setInstructions] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newRecipe = {
            title,
            description,
            prepTime: parseInt(prepTime, 10),
            mealType,
            ingredients: ingredients.split('\n').filter(line => line.trim() !== ''),
            instructions: instructions.split('\n').filter(line => line.trim() !== ''),
        };
        onAddRecipe(newRecipe);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
                >
                    <XIcon className="h-6 w-6" />
                </button>
                <div className="p-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Přidat Nový Recept</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="title" className="block text-sm font-medium text-gray-700">Název</label>
                            <input type="text" id="title" value={title} onChange={e => setTitle(e.target.value)} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-orange-500 focus:border-orange-500"/>
                        </div>
                        <div>
                            <label htmlFor="description" className="block text-sm font-medium text-gray-700">Popis</label>
                            <textarea id="description" value={description} onChange={e => setDescription(e.target.value)} rows={2} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-orange-500 focus:border-orange-500"></textarea>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="prepTime" className="block text-sm font-medium text-gray-700">Doba přípravy (minuty)</label>
                                <input type="number" id="prepTime" value={prepTime} onChange={e => setPrepTime(e.target.value)} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-orange-500 focus:border-orange-500"/>
                            </div>
                            <div>
                                <label htmlFor="mealType" className="block text-sm font-medium text-gray-700">Typ jídla</label>
                                <select id="mealType" value={mealType} onChange={e => setMealType(e.target.value as MealType)} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-orange-500 focus:border-orange-500">
                                    {Object.values(MealType).map(type => <option key={type} value={type}>{type}</option>)}
                                </select>
                            </div>
                        </div>
                        <div>
                            <label htmlFor="ingredients" className="block text-sm font-medium text-gray-700">Ingredience (každá na nový řádek)</label>
                            <textarea id="ingredients" value={ingredients} onChange={e => setIngredients(e.target.value)} rows={4} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-orange-500 focus:border-orange-500"></textarea>
                        </div>
                        <div>
                            <label htmlFor="instructions" className="block text-sm font-medium text-gray-700">Postup (každý krok na nový řádek)</label>
                            <textarea id="instructions" value={instructions} onChange={e => setInstructions(e.target.value)} rows={6} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-orange-500 focus:border-orange-500"></textarea>
                        </div>
                        <div className="pt-4 flex justify-end space-x-3">
                            <button type="button" onClick={onClose} className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500">Zrušit</button>
                            <button type="submit" className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500">Přidat Recept</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddRecipeModal;
