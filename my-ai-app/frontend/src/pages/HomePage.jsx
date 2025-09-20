import React, { useState } from 'react';
import Login from '../components/Login';
import Register from '../components/Register';

const HomePage = () => {
  const [activeTab, setActiveTab] = useState('login'); // 'login' or 'register'

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-4">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-bold text-center mb-2">Welcome to Your AI Assistant</h1>
        <p className="text-center text-gray-400 mb-8">
          Log in or create an account to start the conversation.
        </p>

        <div className="bg-gray-800 rounded-lg shadow-xl p-8">
          <div className="flex border-b border-gray-700 mb-6">
            <button
              onClick={() => setActiveTab('login')}
              className={`flex-1 py-2 text-center font-semibold transition-colors duration-300 ${activeTab === 'login' ? 'text-blue-400 border-b-2 border-blue-400' : 'text-gray-500'}`}
            >
              Login
            </button>
            <button
              onClick={() => setActiveTab('register')}
              className={`flex-1 py-2 text-center font-semibold transition-colors duration-300 ${activeTab === 'register' ? 'text-blue-400 border-b-2 border-blue-400' : 'text-gray-500'}`}
            >
              Register
            </button>
          </div>

          <div>
            {activeTab === 'login' ? <Login /> : <Register />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
