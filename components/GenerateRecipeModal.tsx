import React, { useState } from 'react';
import XIcon from './icons/XIcon';
import SparklesIcon from './icons/SparklesIcon';

interface GenerateRecipeModalProps {
    onClose: () => void;
    onGenerate: (prompt: string) => void;
    isGenerating: boolean;
}

const GenerateRecipeModal: React.FC<GenerateRecipeModalProps> = ({ onClose, onGenerate, isGenerating }) => {
    const [prompt, setPrompt] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (prompt.trim()) {
            onGenerate(prompt);
        }
    };
    
    const quickPrompts = [
        "rychlá večeře do 30 minut",
        "zdravý vegetariánský oběd",
        "luxusní čokoládový dezert",
        "jednoduché snídaňové smoothie"
    ];

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-lg relative">
                 <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
                >
                    <XIcon className="h-6 w-6" />
                </button>
                <div className="p-8">
                    <div className="flex items-center mb-6">
                        <SparklesIcon className="h-8 w-8 text-purple-500 mr-3" />
                        <h2 className="text-2xl font-bold text-gray-900">Generovat Recept s AI</h2>
                    </div>
                    
                    <p className="text-gray-600 mb-4">
                        Popište, jaký recept byste si přáli vytvořit. Například "pikantní kuřecí jídlo s rýží" nebo "veganský recept na těstoviny".
                    </p>

                    <form onSubmit={handleSubmit}>
                        <textarea
                            value={prompt}
                            onChange={e => setPrompt(e.target.value)}
                            placeholder="např. rychlý a snadný dezert na oslavu"
                            rows={3}
                            className="w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-purple-500 focus:border-purple-500"
                            disabled={isGenerating}
                        />

                        <div className="mt-3 text-sm text-gray-500">
                           <span className="font-medium">Nebo zkuste jeden z těchto:</span>
                           <div className="flex flex-wrap gap-2 mt-2">
                            {quickPrompts.map(p => (
                                <button
                                    key={p}
                                    type="button"
                                    onClick={() => setPrompt(p)}
                                    disabled={isGenerating}
                                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 text-xs transition"
                                >
                                    {p}
                                </button>
                            ))}
                           </div>
                        </div>

                        <div className="mt-6 flex justify-end">
                            <button
                                type="submit"
                                className="inline-flex items-center px-6 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:bg-purple-300"
                                disabled={isGenerating || !prompt.trim()}
                            >
                                {isGenerating ? 'Generuji...' : 'Generovat'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default GenerateRecipeModal;
