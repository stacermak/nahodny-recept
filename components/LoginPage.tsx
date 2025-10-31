import React, { useState } from 'react';

interface LoginPageProps {
    onLogin: (user: string, pass: string) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onLogin(username, password);
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="p-8 max-w-sm w-full bg-white rounded-lg border border-gray-200 shadow-md">
                <h1 className="text-2xl font-bold text-center text-orange-600 mb-4">AI Vyhledávač Receptů</h1>
                <h2 className="text-xl font-semibold text-center text-gray-700 mb-6">Přihlášení</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="username" className="text-sm font-medium text-gray-900 block mb-2">Uživatelské jméno</label>
                        <input
                            type="text"
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-orange-500 focus:border-orange-500 block w-full p-2.5"
                            placeholder="admin"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="password"className="text-sm font-medium text-gray-900 block mb-2">Heslo</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-orange-500 focus:border-orange-500 block w-full p-2.5"
                            required
                        />
                    </div>
                     <p className="text-xs text-gray-500 text-center">Pro demo použijte: <br/>Uživatel: <strong>admin</strong>, Heslo: <strong>password</strong></p>
                    <button
                        type="submit"
                        className="w-full text-white bg-orange-600 hover:bg-orange-700 focus:ring-4 focus:ring-orange-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
                    >
                        Přihlásit se
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;
