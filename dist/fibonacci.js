"use strict";
/**
 * Fibonacci word generation and utilities
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateFibonacciWord = generateFibonacciWord;
exports.getFibonacciWordPrefix = getFibonacciWordPrefix;
exports.wordToBinaryArray = wordToBinaryArray;
exports.validateFibonacciWord = validateFibonacciWord;
exports.countPatterns = countPatterns;
/**
 * Generate the nth Fibonacci word
 * F1 = "1", F2 = "0", F(n) = F(n-1) + F(n-2) for n > 2
 */
function generateFibonacciWord(n) {
    if (n <= 0) {
        throw new Error("n must be positive");
    }
    let fibWords = ["", "1", "0"];
    if (n <= 2) {
        return {
            n,
            word: fibWords[n],
            length: fibWords[n].length
        };
    }
    for (let i = 3; i <= n; i++) {
        fibWords[i] = fibWords[i - 1] + fibWords[i - 2];
    }
    return {
        n,
        word: fibWords[n],
        length: fibWords[n].length
    };
}
/**
 * Get the first k symbols of the nth Fibonacci word
 */
function getFibonacciWordPrefix(n, k) {
    const fibWord = generateFibonacciWord(n);
    return fibWord.word.substring(0, Math.min(k, fibWord.word.length));
}
/**
 * Convert a Fibonacci word to an array of numbers (0s and 1s)
 */
function wordToBinaryArray(word) {
    return word.split('').map(char => parseInt(char));
}
/**
 * Validate that a word follows Fibonacci word constraints (no "00" or "111")
 */
function validateFibonacciWord(word) {
    if (word.includes("00"))
        return false;
    if (word.includes("111"))
        return false;
    return true;
}
/**
 * Count occurrences of specific patterns in a word
 */
function countPatterns(word) {
    const patterns = {};
    // Count single digits
    patterns["0"] = (word.match(/0/g) || []).length;
    patterns["1"] = (word.match(/1/g) || []).length;
    // Count pairs
    patterns["00"] = (word.match(/00/g) || []).length;
    patterns["01"] = (word.match(/01/g) || []).length;
    patterns["10"] = (word.match(/10/g) || []).length;
    patterns["11"] = (word.match(/11/g) || []).length;
    // Count triples
    patterns["000"] = (word.match(/000/g) || []).length;
    patterns["001"] = (word.match(/001/g) || []).length;
    patterns["010"] = (word.match(/010/g) || []).length;
    patterns["011"] = (word.match(/011/g) || []).length;
    patterns["100"] = (word.match(/100/g) || []).length;
    patterns["101"] = (word.match(/101/g) || []).length;
    patterns["110"] = (word.match(/110/g) || []).length;
    patterns["111"] = (word.match(/111/g) || []).length;
    return patterns;
}
//# sourceMappingURL=fibonacci.js.map