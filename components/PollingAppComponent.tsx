
import React, { useState } from 'react';
import type { Poll } from '../types';
import * as pollLogic from '../logic/pollLogic';

const PollingAppComponent: React.FC = () => {
  const [activePoll, setActivePoll] = useState<Poll | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [message, setMessage] = useState<string>('');
  const [showResults, setShowResults] = useState<boolean>(false);

  const handleCreatePoll = () => {
    pollLogic.resetPolls();
    setShowResults(false);
    setSelectedOption(null);
    try {
      const newPoll = pollLogic.createPoll('Which tech is most exciting in 2024?', ['AI', 'WebAssembly', 'Quantum Computing', 'VR/AR']);
      setActivePoll(newPoll);
      setMessage('New poll created!');
    } catch (e) {
      setMessage(e instanceof Error ? e.message : 'Error creating poll');
    }
  };

  const handleVote = () => {
    if (!activePoll || !selectedOption) {
      setMessage('Please select an option to vote.');
      return;
    }
    try {
      const updatedPoll = pollLogic.vote(activePoll.id, selectedOption);
      setActivePoll(updatedPoll);
      setMessage(`Voted for ${selectedOption}!`);
      setShowResults(true);
    } catch (e) {
      setMessage(e instanceof Error ? e.message : 'Error voting');
    }
  };
  
  const totalVotes = activePoll ? Object.values(activePoll.results).reduce((sum, count) => sum + count, 0) : 0;

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl shadow-2xl border border-gray-700">
      <h3 className="text-xl font-bold mb-4 text-white">Live Poll Demo</h3>
      {!activePoll ? (
        <button onClick={handleCreatePoll} className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition-colors">
          Create Demo Poll
        </button>
      ) : (
        <div className="space-y-4">
          <p className="font-semibold text-gray-200">{activePoll.question}</p>
          
          {!showResults ? (
            <div className="space-y-2">
              {activePoll.options.map(option => (
                <label key={option} className={`block p-3 rounded-lg cursor-pointer transition-colors ${selectedOption === option ? 'bg-cyan-500 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}>
                  <input
                    type="radio"
                    name="poll-option"
                    value={option}
                    checked={selectedOption === option}
                    onChange={(e) => setSelectedOption(e.target.value)}
                    className="sr-only"
                  />
                  {option}
                </label>
              ))}
            </div>
          ) : (
             <div className="space-y-2">
              {activePoll.options.map((option) => {
                  const votes = activePoll.results[option];
                  const percentage = totalVotes > 0 ? (votes / totalVotes) * 100 : 0;
                  return (
                    <div key={option} className="bg-gray-700 rounded-lg overflow-hidden">
                        <div className="relative p-3">
                            <div style={{ width: `${percentage}%`}} className="absolute top-0 left-0 h-full bg-cyan-500/50 transition-all duration-500"></div>
                            <div className="relative flex justify-between items-center">
                               <span>{option}</span>
                               <span className="font-bold">{percentage.toFixed(0)}% ({votes})</span>
                            </div>
                        </div>
                    </div>
                  )
              })}
             </div>
          )}

          <div className="flex space-x-2">
            {!showResults && (
              <button onClick={handleVote} disabled={!selectedOption} className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                Vote
              </button>
            )}
            <button onClick={handleCreatePoll} className="w-full bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition-colors">
              Reset Poll
            </button>
          </div>
        </div>
      )}
      {message && <p className="text-sm text-center mt-4 text-gray-400">{message}</p>}
    </div>
  );
};

export default PollingAppComponent;
