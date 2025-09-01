
import React from 'react';
import type { HistoryItem } from '../types';

interface HistoryPanelProps {
  history: HistoryItem[];
  onSelect: (prompt: string) => void;
}

const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, onSelect }) => {
  return (
    <div className="panel bg-slate-50 border border-slate-200 rounded-xl p-5">
      <h3 className="text-slate-800 mb-4 font-semibold text-lg">📚 Prompt History</h3>
      <div className="max-h-52 overflow-y-auto border border-slate-200 rounded-lg bg-white">
        {history.length === 0 ? (
          <div className="p-5 text-center text-slate-500 text-sm">
            No prompts processed yet. Start by entering a prompt above!
          </div>
        ) : (
          history.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelect(item.fullPrompt)}
              className="px-4 py-3 border-b border-slate-200 cursor-pointer transition-colors hover:bg-slate-100 last:border-b-0"
            >
              <p className="text-sm text-slate-700 truncate font-medium">{item.prompt}</p>
              <p className="text-xs text-slate-400 mt-1">{item.timestamp}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default HistoryPanel;
