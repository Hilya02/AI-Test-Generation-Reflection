
import React, { useState, useCallback } from 'react';
import { pollTestCases } from '../logic/pollTests';
import { TestStatus } from '../types';
import type { TestCase, TestResult } from '../types';
import TestResultItem from './TestResultItem';

interface TestRunState {
  status: TestStatus;
  result: TestResult | null;
}

const TestRunnerComponent: React.FC = () => {
  const [testStates, setTestStates] = useState<Record<string, TestRunState>>(() =>
    pollTestCases.reduce((acc, testCase) => {
      acc[testCase.id] = { status: TestStatus.Pending, result: null };
      return acc;
    }, {} as Record<string, TestRunState>)
  );
  const [isRunning, setIsRunning] = useState(false);

  const runTests = useCallback(async () => {
    setIsRunning(true);
    
    // Reset states to pending before running
    setTestStates(prev => {
        const newState = {...prev};
        for (const key in newState) {
            newState[key] = { status: TestStatus.Pending, result: null };
        }
        return newState;
    });

    // Short delay to allow UI to update to pending state
    await new Promise(resolve => setTimeout(resolve, 100));

    for (const testCase of pollTestCases) {
      setTestStates(prev => ({
        ...prev,
        [testCase.id]: { status: TestStatus.Running, result: null },
      }));

      const result = await testCase.run();

      setTestStates(prev => ({
        ...prev,
        [testCase.id]: {
          status: result.passed ? TestStatus.Passed : TestStatus.Failed,
          result: result,
        },
      }));
    }
    setIsRunning(false);
  }, []);
  
  const summary = React.useMemo(() => {
    const states = Object.values(testStates);
    const total = states.length;
    const passed = states.filter(s => s.status === TestStatus.Passed).length;
    const failed = states.filter(s => s.status === TestStatus.Failed).length;
    const pending = states.filter(s => s.status === TestStatus.Pending).length;
    const running = states.filter(s => s.status === TestStatus.Running).length;
    return { total, passed, failed, pending, running };
  }, [testStates]);


  return (
    <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl shadow-2xl border border-gray-700">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div>
            <h2 className="text-2xl font-bold text-white">Test Suite: <span className="text-cyan-400">pollLogic.ts</span></h2>
            <p className="text-gray-400">Executing unit and integration tests for the core poll functionality.</p>
        </div>
        <button
          onClick={runTests}
          disabled={isRunning}
          className="mt-4 sm:mt-0 w-full sm:w-auto bg-cyan-500 hover:bg-cyan-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-2 px-6 rounded-lg transition-all duration-300 shadow-lg hover:shadow-cyan-500/50 flex items-center justify-center space-x-2"
        >
          {isRunning ? (
             <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
             </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                <path fillRule="evenodd" d="M2 10a.75.75 0 0 1 .75-.75h12.59l-2.1-1.95a.75.75 0 1 1 1.02-1.1l3.5 3.25a.75.75 0 0 1 0 1.1l-3.5 3.25a.75.75 0 1 1-1.02-1.1l2.1-1.95H2.75A.75.75 0 0 1 2 10Z" clipRule="evenodd" />
            </svg>
          )}
          <span>{isRunning ? 'Running...' : 'Run All Tests'}</span>
        </button>
      </div>
      
      <div className="flex justify-around bg-gray-900/50 p-3 rounded-lg mb-6 text-center text-sm font-semibold">
        <div><span className="text-green-400">{summary.passed}</span> <span className="text-gray-400">Passed</span></div>
        <div><span className="text-red-400">{summary.failed}</span> <span className="text-gray-400">Failed</span></div>
        <div><span className="text-gray-500">{summary.pending + summary.running}</span> <span className="text-gray-400">Pending</span></div>
        <div><span className="text-white">{summary.total}</span> <span className="text-gray-400">Total</span></div>
      </div>

      <div className="space-y-4">
        {pollTestCases.map((testCase) => (
          <TestResultItem
            key={testCase.id}
            testCase={testCase}
            status={testStates[testCase.id].status}
            result={testStates[testCase.id].result}
          />
        ))}
      </div>
    </div>
  );
};

export default TestRunnerComponent;
