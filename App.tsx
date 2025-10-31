import React, { useState, useMemo } from 'react';
import { Recipe, MealType } from './types';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import RecipeList from './components/RecipeList';
import AddRecipeModal from './components/AddRecipeModal';
import RecipeDetailPage from './components/RecipeDetailPage';

const initialRecipes: Recipe[] = [
    {
        id: '1',
        title: 'Klasické Boloňské Špagety',
        description: 'Bohatá a chutná masová omáčka podávaná na špagetách.',
        prepTime: 90,
        mealType: MealType.Večeře,
        ingredients: ['500g mletého hovězího', '1 cibule, nasekaná', '2 stroužky česneku, nasekané', '1 plechovka (800g) drcených rajčat', '1 plechovka (150g) rajčatového protlaku', '1/2 hrnku červeného vína', '1 lžička sušeného oregana', '500g špaget', 'Sůl a pepř podle chuti'],
        instructions: ['Ve velkém hrnci opečte mleté hovězí na středním ohni, dokud nezhnědne. Slijte přebytečný tuk.', 'Přidejte cibuli a česnek a vařte, dokud nezměknou.', 'Vmíchejte drcená rajčata, rajčatový protlak, červené víno a oregano. Osolte a opepřete.', 'Přiveďte k varu, poté snižte teplotu a nechte vařit alespoň 1 hodinu.', 'Uvařte špagety podle návodu na obalu. Podávejte omáčku přelitou přes těstoviny.'],
        imageUrl: 'https://picsum.photos/seed/bolognese/600/400'
    },
    {
        id: '2',
        title: 'Avokádový Toast s Vejcem',
        description: 'Jednoduchá, výživná a lahodná snídaně.',
        prepTime: 10,
        mealType: MealType.Snídaně,
        ingredients: ['2 plátky celozrnného chleba', '1 zralé avokádo', '2 velká vejce', '1 lžíce citronové šťávy', 'Vločky červené papriky, sůl a pepř podle chuti'],
        instructions: ['Opečte plátky chleba podle své chuti.', 'Rozmačkejte avokádo s citronovou šťávou, solí a pepřem.', 'Usmažte nebo uvařte vejce podle své preference.', 'Rozetřete rozmačkané avokádo na toasty, navrch položte vejce a posypte vločkami červené papriky.'],
        imageUrl: 'https://picsum.photos/seed/avocado/600/400'
    },
     {
        id: '3',
        title: 'Kuřecí Caesar Salát',
        description: 'Klasický salát s grilovaným kuřecím masem, římským salátem, krutony a Caesar dresinkem.',
        prepTime: 25,
        mealType: MealType.Oběd,
        ingredients: ['500g kuřecích prsou bez kůže a kostí', '1 hlávka římského salátu, nasekaná', '1 hrnek krutonů', '1/2 hrnku strouhaného parmazánu', 'Caesar dresink'],
        instructions: ['Osolte a opepřete kuřecí prsa a grilujte, dokud nejsou propečená. Nechte odpočinout a poté nakrájte na plátky.', 'Ve velké míse smíchejte nasekaný římský salát, krutony a parmazán.', 'Přidejte nakrájené kuře a přelijte Caesar dresinkem. Promíchejte a ihned podávejte.'],
        imageUrl: 'https://picsum.photos/seed/salad/600/400'
    }
];

const App: React.FC = () => {
    const [recipes, setRecipes] = useState<Recipe[]>(initialRecipes);
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
    const [isAddModalOpen, setAddModalOpen] = useState<boolean>(false);
    const [randomRecipeFilter, setRandomRecipeFilter] = useState<MealType | 'all'>('all');

    const filteredRecipes = useMemo(() => {
        if (!searchTerm) return recipes;
        return recipes.filter(recipe =>
            recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            recipe.ingredients.some(ing => ing.toLowerCase().includes(searchTerm.toLowerCase()))
        );
    }, [searchTerm, recipes]);

    const handleSelectRecipe = (recipe: Recipe) => {
        setSelectedRecipe(recipe);
    };

    const handleBackToList = () => {
        setSelectedRecipe(null);
    };

    const handleAddRecipe = (newRecipe: Omit<Recipe, 'id' | 'imageUrl'>) => {
        const recipeWithId: Recipe = {
            ...newRecipe,
            id: new Date().getTime().toString(),
            imageUrl: `https://picsum.photos/seed/${new Date().getTime()}/600/400`
        };
        setRecipes(prevRecipes => [recipeWithId, ...prevRecipes]);
        setAddModalOpen(false);
    };

    const handleGetRandomRecipe = () => {
        const candidates = randomRecipeFilter === 'all' 
            ? recipes 
            : recipes.filter(r => r.mealType === randomRecipeFilter);
        
        if (candidates.length > 0) {
            const randomIndex = Math.floor(Math.random() * candidates.length);
            handleSelectRecipe(candidates[randomIndex]);
        } else {
            alert(`Nebyly nalezeny žádné recepty pro kategorii: ${randomRecipeFilter}. Zvolte prosím jinou kategorii nebo přidejte další recepty.`);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
            <Header 
                onAddRecipe={() => setAddModalOpen(true)} 
            />
            
            {selectedRecipe ? (
                 <RecipeDetailPage recipe={selectedRecipe} onBack={handleBackToList} />
            ) : (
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

                        <RecipeList recipes={filteredRecipes} onRecipeSelect={handleSelectRecipe} />
                    </div>
                </main>
            )}

            {isAddModalOpen && (
                <AddRecipeModal onClose={() => setAddModalOpen(false)} onAddRecipe={handleAddRecipe} />
            )}
        </div>
    );
};

export default App;