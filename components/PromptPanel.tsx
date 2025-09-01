
import React from 'react';
import { EXAMPLE_PROMPTS } from '../constants';

interface PromptPanelProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  onGenerate: (provider: 'pplx' | 'gemini' | 'both') => void;
  isLoading: boolean;
}

const PromptPanel: React.FC<PromptPanelProps> = ({ prompt, setPrompt, onGenerate, isLoading }) => {
  return (
    <div className="panel bg-slate-50 border border-slate-200 rounded-xl p-5">
      <h3 className="text-slate-800 mb-4 font-semibold text-lg">📝 Prompt Input</h3>
      <div className="grid gap-4">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="w-full min-h-[120px] p-4 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 resize-vertical"
          placeholder="Enter your vague or complex prompt here... e.g., 'Help me research the best laptop for video editing under $2000'"
        />

        <div className="flex flex-wrap gap-2">
          {EXAMPLE_PROMPTS.map((item) => (
            <button
              key={item.label}
              onClick={() => setPrompt(item.prompt)}
              className="px-3 py-1.5 bg-teal-100 text-teal-800 border border-teal-200 rounded-md cursor-pointer text-xs font-medium hover:bg-teal-200 transition duration-200"
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-2">
          <button
            onClick={() => onGenerate('pplx')}
            disabled={isLoading}
            className="btn px-5 py-2.5 border-none rounded-lg font-semibold cursor-pointer transition-all duration-200 text-sm bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            🔄 Reformat (PPLX-Style)
          </button>
          <button
            onClick={() => onGenerate('gemini')}
            disabled={isLoading}
            className="btn px-5 py-2.5 border-none rounded-lg font-semibold cursor-pointer transition-all duration-200 text-sm bg-green-500 text-white hover:bg-green-600 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            🔄 Reformat (Gemini-Style)
          </button>
          <button
            onClick={() => onGenerate('both')}
            disabled={isLoading}
            className="btn px-5 py-2.5 border-none rounded-lg font-semibold cursor-pointer transition-all duration-200 text-sm bg-orange-500 text-white hover:bg-orange-600 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            🚀 Reformat with Both
          </button>
        </div>
      </div>
    </div>
  );
};

export default PromptPanel;
