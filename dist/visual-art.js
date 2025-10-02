"use strict";
/**
 * Visual art generation from Fibonacci words
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateArtwork = generateArtwork;
exports.gridToASCII = gridToASCII;
exports.calculateSymmetryMetrics = calculateSymmetryMetrics;
exports.findRepeatingPatterns = findRepeatingPatterns;
const fibonacci_1 = require("./fibonacci");
/**
 * Generate a black-and-white grid from a Fibonacci word
 * 0 = white, 1 = black
 */
function generateArtwork(n, config) {
    const fibWordData = (0, fibonacci_1.generateFibonacciWord)(n);
    const binaryArray = (0, fibonacci_1.wordToBinaryArray)(fibWordData.word);
    // Create grid
    const grid = [];
    let arrayIndex = 0;
    for (let y = 0; y < config.height; y++) {
        const row = [];
        for (let x = 0; x < config.width; x++) {
            if (arrayIndex < binaryArray.length) {
                row.push(binaryArray[arrayIndex]);
                arrayIndex++;
            }
            else {
                // If we run out of bits, wrap around
                row.push(binaryArray[arrayIndex % binaryArray.length]);
                arrayIndex++;
            }
        }
        grid.push(row);
    }
    // Analyze the artwork
    const blackCount = grid.flat().filter(cell => cell === 1).length;
    const whiteCount = grid.flat().filter(cell => cell === 0).length;
    const totalCells = config.width * config.height;
    return {
        grid,
        config,
        fibWordData,
        analysis: {
            blackCount,
            whiteCount,
            blackPercentage: (blackCount / totalCells) * 100,
            whitePercentage: (whiteCount / totalCells) * 100,
            patternCounts: analyzeGridPatterns(grid)
        }
    };
}
/**
 * Analyze patterns in the grid
 */
function analyzeGridPatterns(grid) {
    const patterns = {};
    const height = grid.length;
    const width = grid[0]?.length || 0;
    // Count horizontal pairs
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width - 1; x++) {
            const pair = `${grid[y][x]}${grid[y][x + 1]}`;
            patterns[pair] = (patterns[pair] || 0) + 1;
        }
    }
    // Count vertical pairs
    for (let y = 0; y < height - 1; y++) {
        for (let x = 0; x < width; x++) {
            const pair = `${grid[y][x]}${grid[y + 1][x]}`;
            patterns[`v${pair}`] = (patterns[`v${pair}`] || 0) + 1;
        }
    }
    // Count 2x2 blocks
    for (let y = 0; y < height - 1; y++) {
        for (let x = 0; x < width - 1; x++) {
            const block = `${grid[y][x]}${grid[y][x + 1]}${grid[y + 1][x]}${grid[y + 1][x + 1]}`;
            patterns[block] = (patterns[block] || 0) + 1;
        }
    }
    return patterns;
}
/**
 * Convert grid to ASCII art for console display
 */
function gridToASCII(grid, symbols = { 0: '░', 1: '█' }) {
    return grid.map(row => row.map(cell => symbols[cell]).join('')).join('\n');
}
/**
 * Calculate symmetry metrics for the grid
 */
function calculateSymmetryMetrics(grid) {
    const height = grid.length;
    const width = grid[0]?.length || 0;
    let horizontalMatches = 0;
    let verticalMatches = 0;
    let diagonalMatches = 0;
    // Horizontal symmetry
    for (let y = 0; y < Math.floor(height / 2); y++) {
        for (let x = 0; x < width; x++) {
            if (grid[y][x] === grid[height - 1 - y][x]) {
                horizontalMatches++;
            }
        }
    }
    // Vertical symmetry
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < Math.floor(width / 2); x++) {
            if (grid[y][x] === grid[y][width - 1 - x]) {
                verticalMatches++;
            }
        }
    }
    // Diagonal symmetry
    const minDim = Math.min(height, width);
    for (let i = 0; i < minDim; i++) {
        for (let j = 0; j < minDim - i; j++) {
            if (grid[i][j] === grid[j][i]) {
                diagonalMatches++;
            }
        }
    }
    const totalHorizontal = Math.floor(height / 2) * width;
    const totalVertical = height * Math.floor(width / 2);
    const totalDiagonal = (minDim * (minDim + 1)) / 2;
    return {
        horizontalSymmetry: totalHorizontal > 0 ? horizontalMatches / totalHorizontal : 0,
        verticalSymmetry: totalVertical > 0 ? verticalMatches / totalVertical : 0,
        diagonalSymmetry: totalDiagonal > 0 ? diagonalMatches / totalDiagonal : 0
    };
}
/**
 * Find repeating patterns in the grid
 */
function findRepeatingPatterns(grid, minPatternLength = 2) {
    const height = grid.length;
    const width = grid[0]?.length || 0;
    const patterns = [];
    // Convert grid to a single string for pattern analysis
    const gridString = grid.map(row => row.join('')).join('');
    // Look for repeating patterns
    for (let len = minPatternLength; len <= Math.floor(gridString.length / 2); len++) {
        for (let i = 0; i <= gridString.length - len; i++) {
            const pattern = gridString.substring(i, i + len);
            // Count occurrences
            let count = 0;
            let pos = 0;
            while ((pos = gridString.indexOf(pattern, pos)) !== -1) {
                count++;
                pos++;
            }
            if (count > 1) {
                patterns.push(`${pattern} (appears ${count} times)`);
            }
        }
    }
    return [...new Set(patterns)]; // Remove duplicates
}
//# sourceMappingURL=visual-art.js.map