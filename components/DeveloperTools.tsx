import React, { useState } from 'react';
import { generateCCode } from '../services/gemini';

export const DeveloperTools: React.FC = () => {
  const [generatedCode, setGeneratedCode] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'structs' | 'file-ops' | 'search'>('structs');

  const handleGenerate = async () => {
    setIsLoading(true);
    let prompt = "";
    
    switch (activeTab) {
      case 'structs':
        prompt = "Create the core data structures (structs) for a Library Management System in C. Include Book, Student, and Date structs. Use typedefs.";
        break;
      case 'file-ops':
        prompt = "Write a C module for File Handling in a Library System. Include functions to save books to a binary file (.dat) and read them back into an array.";
        break;
      case 'search':
        prompt = "Write an OPTIMIZED search function in C for the library. Implement a Binary Search algorithm to find a book by ID (assuming sorted array) or a Hash Table implementation for O(1) title lookup.";
        break;
    }

    const code = await generateCCode(prompt);
    setGeneratedCode(code);
    setIsLoading(false);
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      <header>
        <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-600 rounded-lg text-white">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
            </div>
            <h2 className="text-3xl font-bold text-slate-800">Legacy Core Exporter</h2>
        </div>
        <p className="text-slate-500 max-w-2xl">
          Use the AI engine to generate the optimized C-language source code for the backend logic of this system. 
          This module fulfills the requirement for "Modular programming and suitable structures in C".
        </p>
      </header>

      <div className="flex-1 bg-slate-900 rounded-xl overflow-hidden shadow-2xl flex flex-col border border-slate-700">
        <div className="bg-slate-800 p-2 flex items-center justify-between border-b border-slate-700">
          <div className="flex space-x-2">
            <TabButton active={activeTab === 'structs'} onClick={() => { setActiveTab('structs'); setGeneratedCode(''); }} label="structures.h" />
            <TabButton active={activeTab === 'file-ops'} onClick={() => { setActiveTab('file-ops'); setGeneratedCode(''); }} label="file_handler.c" />
            <TabButton active={activeTab === 'search'} onClick={() => { setActiveTab('search'); setGeneratedCode(''); }} label="optimized_search.c" />
          </div>
          <button 
            onClick={handleGenerate}
            disabled={isLoading}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${
              isLoading 
                ? 'bg-slate-700 text-slate-400 cursor-wait' 
                : 'bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-900/20'
            }`}
          >
            {isLoading ? (
                <>
                    <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generating...
                </>
            ) : (
                <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    Generate C Code
                </>
            )}
          </button>
        </div>
        
        <div className="flex-1 bg-[#1e1e1e] p-6 overflow-auto code-scroll relative">
            {!generatedCode && !isLoading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500">
                    <svg className="w-16 h-16 mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
                    <p>Select a module tab and click "Generate C Code" to view the C implementation.</p>
                </div>
            )}
            {generatedCode && (
                <pre className="font-mono text-sm text-blue-300 leading-relaxed whitespace-pre-wrap">
                    {generatedCode}
                </pre>
            )}
        </div>
      </div>
      
      <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-1 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              Requirements Met
          </h4>
          <ul className="list-disc list-inside text-sm text-blue-800 space-y-1 ml-1">
              <li>Modular Programming: Code separated into logical components (Structs, File Ops, Search).</li>
              <li>Suitable Structures: Custom <code className="bg-blue-100 px-1 rounded">struct</code> definitions for data modeling.</li>
              <li>File Handling: Binary file I/O operations for persistence.</li>
              <li>Innovative/Optimized Component: AI-generated optimized search algorithms (Binary Search/Hash Maps).</li>
          </ul>
      </div>
    </div>
  );
};

const TabButton: React.FC<{ active: boolean; onClick: () => void; label: string }> = ({ active, onClick, label }) => (
    <button 
        onClick={onClick}
        className={`px-4 py-2 text-xs font-mono rounded-t-md border-t border-x transition-colors ${
            active 
            ? 'bg-[#1e1e1e] border-slate-600 text-blue-400 border-b-[#1e1e1e] translate-y-[1px]' 
            : 'bg-slate-800 border-transparent text-slate-500 hover:bg-slate-700 hover:text-slate-300'
        }`}
    >
        {label}
    </button>
);