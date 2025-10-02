/**
 * Fibonacci word generation and utilities
 */
export interface FibonacciWordData {
    n: number;
    word: string;
    length: number;
}
/**
 * Generate the nth Fibonacci word
 * F1 = "1", F2 = "0", F(n) = F(n-1) + F(n-2) for n > 2
 */
export declare function generateFibonacciWord(n: number): FibonacciWordData;
/**
 * Get the first k symbols of the nth Fibonacci word
 */
export declare function getFibonacciWordPrefix(n: number, k: number): string;
/**
 * Convert a Fibonacci word to an array of numbers (0s and 1s)
 */
export declare function wordToBinaryArray(word: string): number[];
/**
 * Validate that a word follows Fibonacci word constraints (no "00" or "111")
 */
export declare function validateFibonacciWord(word: string): boolean;
/**
 * Count occurrences of specific patterns in a word
 */
export declare function countPatterns(word: string): {
    [pattern: string]: number;
};
//# sourceMappingURL=fibonacci.d.ts.map