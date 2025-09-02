
export interface Poll {
  id: string;
  question: string;
  options: string[];
  results: Record<string, number>;
}

export enum TestStatus {
  Pending = 'PENDING',
  Running = 'RUNNING',
  Passed = 'PASSED',
  Failed = 'FAILED',
}

export enum TestType {
  Unit = 'UNIT',
  Integration = 'INTEGRATION',
}

export interface TestResult {
  message: string;
  passed: boolean;
}

export interface TestCase {
  id: string;
  description: string;
  type: TestType;
  run: () => Promise<TestResult>;
  isRefined?: boolean;
  refinementNote?: string;
}
