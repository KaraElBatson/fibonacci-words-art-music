/**
 * Visual art generation from Fibonacci words
 */
export interface GridConfig {
    width: number;
    height: number;
    cellSize: number;
}
export interface ArtworkData {
    grid: number[][];
    config: GridConfig;
    fibWordData: {
        n: number;
        word: string;
        length: number;
    };
    analysis: {
        blackCount: number;
        whiteCount: number;
        blackPercentage: number;
        whitePercentage: number;
        patternCounts: {
            [key: string]: number;
        };
    };
}
/**
 * Generate a black-and-white grid from a Fibonacci word
 * 0 = white, 1 = black
 */
export declare function generateArtwork(n: number, config: GridConfig): ArtworkData;
/**
 * Convert grid to ASCII art for console display
 */
export declare function gridToASCII(grid: number[][], symbols?: {
    [key: number]: string;
}): string;
/**
 * Calculate symmetry metrics for the grid
 */
export declare function calculateSymmetryMetrics(grid: number[][]): {
    horizontalSymmetry: number;
    verticalSymmetry: number;
    diagonalSymmetry: number;
};
/**
 * Find repeating patterns in the grid
 */
export declare function findRepeatingPatterns(grid: number[][], minPatternLength?: number): string[];
//# sourceMappingURL=visual-art.d.ts.map