import React, { useState } from 'react';

interface CreateProfileProps {
    onBack: () => void;
    onCreate: (details: { name: string; email: string }) => void;
}

const CreateProfile: React.FC<CreateProfileProps> = ({ onBack, onCreate }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name && email) {
            onCreate({ name, email });
        }
    };

    return (
        <div className="w-full max-w-md mx-auto flex flex-col justify-center flex-grow">
            <div className="text-center mb-8">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Create Your Profile</h2>
                <p className="mt-2 text-lg text-gray-400">Save your details for a faster booking experience.</p>
            </div>
            <form onSubmit={handleSubmit} className="bg-gray-900/50 p-6 rounded-xl shadow-md border border-gray-700 space-y-6">
                 <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300">Full Name</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-1 w-full pl-3 pr-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:ring-indigo-500 focus:border-indigo-500 transition"
                        placeholder="e.g., Alex Doe"
                        required
                    />
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email Address</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1 w-full pl-3 pr-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:ring-indigo-500 focus:border-indigo-500 transition"
                        placeholder="e.g., alex.doe@example.com"
                        required
                    />
                </div>
                <div className="flex items-center justify-between gap-4 pt-2">
                     <button
                        type="button"
                        onClick={onBack}
                        className="w-full bg-gray-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-gray-700 transition duration-300"
                    >
                        Back to Search
                    </button>
                    <button
                        type="submit"
                        className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-800 transition-transform transform hover:scale-105 duration-300"
                    >
                        Create Profile
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateProfile;
