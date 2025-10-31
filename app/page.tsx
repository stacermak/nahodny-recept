'use client';

import React, { useState, useMemo } from 'react';
import { Recipe, MealType } from '../types';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import RecipeList from '../components/RecipeList';
import AddRecipeModal from '../components/AddRecipeModal';
import { initialRecipes } from '../data/recipes';
import { useRouter } from 'next/navigation';

export default function HomePage() {
    const [recipes, setRecipes] = useState<Recipe[]>(initialRecipes);
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [isAddModalOpen, setAddModalOpen] = useState<boolean>(false);
    const [randomRecipeFilter, setRandomRecipeFilter] = useState<MealType | 'all'>('all');
    const router = useRouter();

    const filteredRecipes = useMemo(() => {
        if (!searchTerm) return recipes;
        return recipes.filter(recipe =>
            recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            recipe.ingredients.some(ing => ing.toLowerCase().includes(searchTerm.toLowerCase()))
        );
    }, [searchTerm, recipes]);

    const handleAddRecipe = (newRecipe: Omit<Recipe, 'id' | 'imageUrl'>) => {
        const recipeWithId: Recipe = {
            ...newRecipe,
            id: new Date().getTime().toString(),
            imageUrl: `https://picsum.photos/seed/${new Date().getTime()}/600/400`
        };
        // Note: In a real app, this should update a persistent data store.
        // For this demo, we are only updating the component state.
        setRecipes(prevRecipes => [recipeWithId, ...prevRecipes]);
        initialRecipes.unshift(recipeWithId); // Also update the shared array for demo purposes
        setAddModalOpen(false);
    };

    const handleGetRandomRecipe = () => {
        const candidates = randomRecipeFilter === 'all' 
            ? recipes 
            : recipes.filter(r => r.mealType === randomRecipeFilter);
        
        if (candidates.length > 0) {
            const randomIndex = Math.floor(Math.random() * candidates.length);
            const randomRecipe = candidates[randomIndex];
            router.push(`/recipe/${randomRecipe.id}`);
        } else {
            alert(`Nebyly nalezeny žádné recepty pro kategorii: ${randomRecipeFilter}. Zvolte prosím jinou kategorii nebo přidejte další recepty.`);
        }
    };

    return (
        <>
            <Header 
                onAddRecipe={() => setAddModalOpen(true)} 
            />
            
            <main className="container mx-auto px-4 py-8">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-700 mb-4">Najděte Své Další Oblíbené Jídlo</h2>
                    <p className="text-center text-gray-500 mb-8">Prohledávejte sbírku lahodných receptů.</p>
                    
                    <SearchBar onSearch={setSearchTerm} />
                    
                    <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 my-8 p-6 bg-orange-50 rounded-lg border border-orange-200">
                        <label htmlFor="random-filter" className="text-gray-700 font-medium whitespace-nowrap">Najít náhodný recept:</label>
                        <select 
                            id="random-filter"
                            value={randomRecipeFilter}
                            onChange={(e) => setRandomRecipeFilter(e.target.value as MealType | 'all')}
                            className="bg-white border border-gray-300 rounded-md py-2 px-4 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
                        >
                            <option value="all">Z jakékoliv kategorie</option>
                            {Object.values(MealType).map(type => (
                                <option key={type} value={type}>{type}</option>
                            ))}
                        </select>
                         <button
                            onClick={handleGetRandomRecipe}
                            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition"
                        >
                            Zkusit štěstí
                        </button>
                    </div>

                    <RecipeList recipes={filteredRecipes} />
                </div>
            </main>

            {isAddModalOpen && (
                <AddRecipeModal onClose={() => setAddModalOpen(false)} onAddRecipe={handleAddRecipe} />
            )}
        </>
    );
};
