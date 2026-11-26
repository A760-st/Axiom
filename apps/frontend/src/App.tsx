import React from 'react';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-900 text-white">
      <div className="max-w-2xl text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-indigo-400">Axiom 2.0</h1>
        <p className="text-lg text-slate-300">
          Modular Monolith Platform Baseline &amp; Development Foundation
        </p>
        <div className="p-4 rounded-lg bg-slate-800 border border-slate-700 text-sm text-slate-400 text-left">
          <p className="font-semibold text-slate-200 mb-2">Phase 0 Status: Ready</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Modular Monolith Backend (14 Modules)</li>
            <li>PostgreSQL &amp; Prisma ORM Layer</li>
            <li>React + Vite + Tailwind Frontend</li>
            <li>Centralized Error Handling &amp; Logging</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
