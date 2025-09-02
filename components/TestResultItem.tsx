
import React from 'react';
import { TestStatus, TestType } from '../types';
import type { TestCase, TestResult } from '../types';
import CheckCircleIcon from './icons/CheckCircleIcon';
import XCircleIcon from './icons/XCircleIcon';
import ClockIcon from './icons/ClockIcon';

interface TestResultItemProps {
  testCase: TestCase;
  status: TestStatus;
  result: TestResult | null;
}

const statusConfig = {
  [TestStatus.Passed]: {
    icon: <CheckCircleIcon className="w-6 h-6 text-green-400" />,
    textColor: 'text-green-400',
    bgColor: 'bg-green-500/10',
    borderColor: 'border-green-500/30',
  },
  [TestStatus.Failed]: {
    icon: <XCircleIcon className="w-6 h-6 text-red-400" />,
    textColor: 'text-red-400',
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/30',
  },
  [TestStatus.Running]: {
    icon: <ClockIcon className="w-6 h-6 text-blue-400 animate-spin" />,
    textColor: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/30',
  },
  [TestStatus.Pending]: {
    icon: <ClockIcon className="w-6 h-6 text-gray-500" />,
    textColor: 'text-gray-500',
    bgColor: 'bg-gray-700/20',
    borderColor: 'border-gray-700',
  },
};

const TestResultItem: React.FC<TestResultItemProps> = ({ testCase, status, result }) => {
  const config = statusConfig[status];

  return (
    <div className={`p-4 border rounded-lg transition-all duration-300 ${config.bgColor} ${config.borderColor}`}>
      <div className="flex items-start sm:items-center space-x-4">
        <div className="flex-shrink-0">{config.icon}</div>
        <div className="flex-grow">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <p className="font-semibold text-gray-200">{testCase.description}</p>
            <div className="flex items-center space-x-2 mt-1 sm:mt-0">
              <span className={`text-xs font-mono px-2 py-0.5 rounded ${testCase.type === TestType.Unit ? 'bg-sky-600 text-sky-100' : 'bg-purple-600 text-purple-100'}`}>
                {testCase.type}
              </span>
              <span className={`text-xs font-bold uppercase px-2 py-0.5 rounded ${config.bgColor} ${config.textColor}`}>
                {status}
              </span>
            </div>
          </div>
          {testCase.isRefined && (
            <div className="mt-2 p-2 border-l-2 border-yellow-500 bg-yellow-500/10 text-yellow-300 text-sm rounded-r-md">
              <span className="font-bold">Refined Test:</span> {testCase.refinementNote}
            </div>
          )}
          {result && (
            <p className={`mt-2 text-sm ${result.passed ? 'text-gray-300' : 'text-red-300'} font-mono`}>
              {result.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default TestResultItem;
