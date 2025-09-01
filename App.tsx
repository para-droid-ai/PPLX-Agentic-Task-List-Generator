
import React, { useState, useCallback } from 'react';
import type { HistoryItem } from './types';
import { SYSTEM_PROMPT_GEMINI_STYLE, SYSTEM_PROMPT_PPLX_STYLE } from './constants';
import { generateAgenticTaskList } from './services/geminiService';
import Header from './components/Header';
import PromptPanel from './components/PromptPanel';
import OutputPanel from './components/OutputPanel';
import HistoryPanel from './components/HistoryPanel';
import { extractTaskContent } from './utils/formatter';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [pplxOutput, setPplxOutput] = useState('Ready to generate agentic task list...');
  const [geminiOutput, setGeminiOutput] = useState('Ready to generate agentic task list...');
  const [isPplxLoading, setIsPplxLoading] = useState(false);
  const [isGeminiLoading, setIsGeminiLoading] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  
  const addToHistory = (p: string) => {
    if(!p.trim()) return;
    const newHistoryItem: HistoryItem = {
      id: new Date().toISOString(),
      fullPrompt: p,
      prompt: p.substring(0, 100) + (p.length > 100 ? '...' : ''),
      timestamp: new Date().toLocaleString(),
    };
    setHistory(prev => [newHistoryItem, ...prev.slice(0, 9)]);
  };

  const handleGenerate = useCallback(async (provider: 'pplx' | 'gemini' | 'both') => {
    if (!prompt.trim()) {
      alert('Please enter a prompt first.');
      return;
    }
    
    addToHistory(prompt);

    if (provider === 'pplx' || provider === 'both') {
      setIsPplxLoading(true);
      setPplxOutput('');
      const result = await generateAgenticTaskList(prompt, SYSTEM_PROMPT_PPLX_STYLE);
      setPplxOutput(extractTaskContent(result));
      setIsPplxLoading(false);
    }

    if (provider === 'gemini' || provider === 'both') {
      setIsGeminiLoading(true);
      setGeminiOutput('');
      const result = await generateAgenticTaskList(prompt, SYSTEM_PROMPT_GEMINI_STYLE);
      setGeminiOutput(extractTaskContent(result));
      setIsGeminiLoading(false);
    }
  }, [prompt]);

  const handleSelectHistory = useCallback((fullPrompt: string) => {
    setPrompt(fullPrompt);
  }, []);

  return (
    <div className="bg-gradient-to-br from-indigo-300 to-purple-400 min-h-screen p-2 sm:p-5">
      <div className="container max-w-7xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
        <Header />
        <main className="p-4 sm:p-6 grid gap-4 sm:gap-6">
          <PromptPanel 
            prompt={prompt} 
            setPrompt={setPrompt} 
            onGenerate={handleGenerate} 
            isLoading={isPplxLoading || isGeminiLoading}
          />

          <div className="panel bg-slate-50 border border-slate-200 rounded-xl p-5">
            <h3 className="text-slate-800 mb-4 font-semibold text-lg">📤 Agentic Task List Output</h3>
            <div className="grid md:grid-cols-2 gap-5">
              <OutputPanel 
                title="PPLX-Style Output" 
                output={pplxOutput} 
                isLoading={isPplxLoading} 
              />
              <OutputPanel 
                title="Gemini-Style Output" 
                output={geminiOutput} 
                isLoading={isGeminiLoading} 
              />
            </div>
          </div>
          
          <HistoryPanel history={history} onSelect={handleSelectHistory} />
        </main>
      </div>
    </div>
  );
};

export default App;
