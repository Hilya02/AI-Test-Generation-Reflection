
import React from 'react';
import TestRunnerComponent from './components/TestRunnerComponent';
import PollingAppComponent from './components/PollingAppComponent';
import ReflectionComponent from './components/ReflectionComponent';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans p-4 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-cyan-400 tracking-tight">
            Polling App Test Suite
          </h1>
          <p className="mt-2 text-lg text-gray-400">
            A demonstration of an AI-generated test suite for core application logic.
          </p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <TestRunnerComponent />
          </div>
          
          <div className="space-y-8">
            <PollingAppComponent />
            <ReflectionComponent />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
