
import { createPoll, vote, getPollResults, resetPolls } from './pollLogic';
import { TestType } from '../types';
import type { TestCase, TestResult } from '../types';

const asyncRun = <T,>(fn: () => T): Promise<T> => 
  new Promise(resolve => setTimeout(() => resolve(fn()), 50));

const createTest = (id: string, description: string, type: TestType, testFn: () => Omit<TestResult, 'passed'> & { passed: boolean }, isRefined: boolean = false, refinementNote?: string): TestCase => ({
  id,
  description,
  type,
  run: async () => {
    resetPolls();
    try {
      const result = await asyncRun(testFn);
      return result;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      return { passed: false, message: `Test failed with an unexpected error: ${message}` };
    }
  },
  isRefined,
  refinementNote
});


export const pollTestCases: TestCase[] = [
  // Unit Test 1: Happy Path
  createTest('unit-1', 'Should create a poll with valid inputs', TestType.Unit, () => {
    const question = 'Favorite color?';
    const options = ['Red', 'Green', 'Blue'];
    const poll = createPoll(question, options);

    if (poll.question !== question) {
      return { passed: false, message: `Expected question to be '${question}', but got '${poll.question}'` };
    }
    if (JSON.stringify(poll.options) !== JSON.stringify(options)) {
      return { passed: false, message: 'Options do not match' };
    }
    if (Object.values(poll.results).some(v => v !== 0)) {
      return { passed: false, message: 'Initial results should all be 0' };
    }
    return { passed: true, message: 'Poll created successfully with correct properties.' };
  }),

  // Unit Test 2: Edge Case
  createTest('unit-2', 'Should throw an error if poll options are not unique', TestType.Unit, () => {
    const question = 'Select a letter';
    const options = ['A', 'B', 'A'];
    try {
      createPoll(question, options);
      return { passed: false, message: 'Expected an error for duplicate options, but none was thrown.' };
    } catch (error) {
      if (error instanceof Error && error.message === 'Poll options must be unique.') {
        return { passed: true, message: 'Correctly threw error for duplicate options.' };
      }
      return { passed: false, message: `Threw an unexpected error: ${error}` };
    }
  }),

  // Unit Test 3: The "AI-Generated" version
  createTest('unit-3-ai', '[AI-Generated] Should increment vote count for a valid option', TestType.Unit, () => {
    const poll = createPoll('Is this test good?', ['Yes', 'No']);
    const updatedPoll = vote(poll.id, 'Yes');

    if (updatedPoll.results['Yes'] === 1) {
      return { passed: true, message: "Vote for 'Yes' was correctly recorded as 1." };
    }
    return { passed: false, message: `Expected 1 vote for 'Yes', but got ${updatedPoll.results['Yes']}.` };
  }),
  
  // Unit Test 4: The "Manually Refined" version
  createTest('unit-4-refined', '[Manually Refined] Should increment vote count and ensure others are unchanged', TestType.Unit, () => {
    const poll = createPoll('Is this test better?', ['Yes', 'No']);
    const updatedPoll = vote(poll.id, 'Yes');

    const voteYesCorrect = updatedPoll.results['Yes'] === 1;
    const voteNoUnchanged = updatedPoll.results['No'] === 0;

    if (voteYesCorrect && voteNoUnchanged) {
      return { passed: true, message: "Vote for 'Yes' is 1, and 'No' vote remained 0." };
    }
    return { 
      passed: false, 
      message: `Assertion failed. Votes for 'Yes': ${updatedPoll.results['Yes']} (expected 1). Votes for 'No': ${updatedPoll.results['No']} (expected 0).`
    };
  }, true, "Refinement: Added an assertion to confirm that voting for one option does not unintentionally alter the counts of other options. This makes the test more specific and robust."),

  // Integration Test 1
  createTest('integration-1', 'Full poll lifecycle: create, vote multiple times, and get results', TestType.Integration, () => {
    const poll = createPoll('Best programming language?', ['JS', 'Python', 'Rust']);
    vote(poll.id, 'JS');
    vote(poll.id, 'JS');
    vote(poll.id, 'Rust');
    
    const finalResults = getPollResults(poll.id);

    const jsVotesCorrect = finalResults['JS'] === 2;
    const pythonVotesCorrect = finalResults['Python'] === 0;
    const rustVotesCorrect = finalResults['Rust'] === 1;

    if (jsVotesCorrect && pythonVotesCorrect && rustVotesCorrect) {
      return { passed: true, message: 'Poll lifecycle completed successfully. Final results are correct.' };
    }
    return { passed: false, message: `Result mismatch. Expected JS:2, Python:0, Rust:1. Got: ${JSON.stringify(finalResults)}` };
  })
];
