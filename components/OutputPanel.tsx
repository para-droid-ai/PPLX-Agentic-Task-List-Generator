
import React, { useState } from 'react';
import { CopyIcon } from './icons/CopyIcon';
import { SpinnerIcon } from './icons/SpinnerIcon';

interface OutputPanelProps {
  title: string;
  output: string;
  isLoading: boolean;
}

const OutputPanel: React.FC<OutputPanelProps> = ({ title, output, isLoading }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  const isError = output.startsWith('Error:');

  return (
    <div className="bg-white border border-slate-200 rounded-lg overflow-hidden h-full flex flex-col">
      <div className="bg-slate-800 text-white px-4 py-2 font-semibold flex justify-between items-center text-sm">
        <span>{title}</span>
        <button
          onClick={handleCopy}
          className="px-2 py-1 bg-green-500 text-white border-none rounded text-xs cursor-pointer hover:bg-green-600 transition-colors disabled:bg-gray-500"
          disabled={isLoading || !output || isError}
        >
          {copied ? 'Copied!' : <CopyIcon />}
        </button>
      </div>
      <div className="p-4 min-h-[200px] font-mono text-xs leading-relaxed bg-slate-900 text-slate-300 whitespace-pre-wrap flex-grow overflow-auto">
        {isLoading ? (
          <div className="flex items-center justify-center h-full text-slate-400">
             <SpinnerIcon />
            <span className="ml-2">Processing...</span>
          </div>
        ) : isError ? (
            <div className="text-red-400">{output}</div>
        ) : (
          <pre className="whitespace-pre-wrap break-words">{output}</pre>
        )}
      </div>
    </div>
  );
};

export default OutputPanel;
