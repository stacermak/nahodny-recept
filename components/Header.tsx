import React from 'react';
import Link from 'next/link';
import PlusIcon from './icons/PlusIcon';

interface HeaderProps {
    onAddRecipe: () => void;
}

const Header: React.FC<HeaderProps> = ({ onAddRecipe }) => {
    return (
        <header className="bg-white shadow-md sticky top-0 z-10">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-orange-600">
                    <Link href="/">Vyhledávač Receptů</Link>
                </h1>
                <div className="flex items-center space-x-2 sm:space-x-4">
                    <button
                        onClick={onAddRecipe}
                        className="inline-flex items-center px-3 py-2 sm:px-4 sm:py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition"
                    >
                        <PlusIcon className="h-5 w-5 mr-0 sm:mr-2" />
                         <span className="hidden sm:inline">Přidat Recept</span>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
