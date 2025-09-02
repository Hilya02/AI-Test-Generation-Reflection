
import type { Poll } from '../types';

let polls: Record<string, Poll> = {};

// Helper to reset state for testing
export const resetPolls = (): void => {
  polls = {};
};

// Helper to get state for testing
export const getPolls = (): Record<string, Poll> => {
  return polls;
}

export const createPoll = (question: string, options: string[]): Poll => {
  if (!question.trim()) {
    throw new Error('Question cannot be empty.');
  }
  if (options.length < 2) {
    throw new Error('A poll must have at least two options.');
  }
  const uniqueOptions = new Set(options);
  if (uniqueOptions.size !== options.length) {
    throw new Error('Poll options must be unique.');
  }

  const id = `poll_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
  const results = options.reduce((acc, option) => {
    acc[option] = 0;
    return acc;
  }, {} as Record<string, number>);

  const newPoll: Poll = { id, question, options, results };
  polls[id] = newPoll;
  return { ...newPoll }; // Return a copy
};

export const vote = (pollId: string, option: string): Poll => {
  const poll = polls[pollId];
  if (!poll) {
    throw new Error('Poll not found.');
  }
  if (!poll.options.includes(option)) {
    throw new Error('Invalid option for this poll.');
  }

  poll.results[option] += 1;
  return { ...poll }; // Return a copy
};

export const getPollResults = (pollId: string): Record<string, number> => {
  const poll = polls[pollId];
  if (!poll) {
    throw new Error('Poll not found.');
  }
  return { ...poll.results }; // Return a copy
};
