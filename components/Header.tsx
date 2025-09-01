
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-slate-800 to-slate-700 text-white p-6 text-center">
      <h1 className="text-3xl font-bold mb-2">🚀 PPLX Agentic Task List Generator</h1>
      <p className="text-slate-300">
        Transform vague prompts into structured, agent-ready task lists using Gemini API
      </p>
    </header>
  );
};

export default Header;
