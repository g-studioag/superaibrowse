import React, { useState } from 'react';
import { useAuth } from '../hooks/AuthContext';
import { getAiResponse } from '../services/api';

const DashboardPage = () => {
  const { logout } = useAuth();
  const [prompt, setPrompt] = useState('');
  const [history, setHistory] = useState([]); // [{type: 'user' | 'ai', content: ''}]
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;

    const newHistory = [...history, { type: 'user', content: prompt }];
    setHistory(newHistory);
    setPrompt('');
    setIsLoading(true);

    try {
      const response = await getAiResponse({ prompt });
      const aiContent = response.data.data;
      setHistory([...newHistory, { type: 'ai', content: aiContent }]);
    } catch (error) {
      console.error('Failed to get AI response:', error);
      setHistory([...newHistory, { type: 'ai', content: 'Sorry, something went wrong.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-white">
      <header className="flex justify-between items-center p-4 bg-gray-800 border-b border-gray-700">
        <h1 className="text-xl font-bold">AI Dashboard</h1>
        <button
          onClick={logout}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-md font-semibold"
        >
          Logout
        </button>
      </header>

      <main className="flex-1 overflow-y-auto p-6 space-y-4">
        {history.map((item, index) => (
          <div key={index} className={`flex ${item.type === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xl p-4 rounded-lg ${item.type === 'user' ? 'bg-blue-600' : 'bg-gray-700'}`}>
              <p>{item.content}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="max-w-xl p-4 rounded-lg bg-gray-700">
              <p>Thinking...</p>
            </div>
          </div>
        )}
      </main>

      <footer className="p-4 bg-gray-800 border-t border-gray-700">
        <form onSubmit={handleSubmit} className="flex space-x-4">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ask the AI anything..."
            className="flex-1 px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            disabled={isLoading}
          />
          <button
            type="submit"
            className="px-6 py-2 bg-green-600 hover:bg-green-700 rounded-md font-semibold disabled:bg-gray-500"
            disabled={isLoading || !prompt.trim()}
          >
            Send
          </button>
        </form>
      </footer>
    </div>
  );
};

export default DashboardPage;
