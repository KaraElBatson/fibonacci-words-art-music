/**
 * Advanced analysis tools for Fibonacci words and their artistic applications
 */
export interface ComprehensiveAnalysis {
    n: number;
    word: string;
    length: number;
    validation: {
        isValid: boolean;
        has00: boolean;
        has111: boolean;
    };
    statistics: {
        zeroCount: number;
        oneCount: number;
        zeroRatio: number;
        oneRatio: number;
    };
    patterns: {
        [key: string]: number;
    };
    entropy: number;
    complexity: number;
    selfSimilarity: number;
    artisticAssessment: {
        visual: {
            structureScore: number;
            randomnessScore: number;
            symmetryPotential: number;
        };
        musical: {
            melodicPotential: number;
            rhythmicPotential: number;
            harmonicPotential: number;
        };
    };
}
/**
 * Perform comprehensive analysis of a Fibonacci word
 */
export declare function analyzeFibonacciWord(n: number): ComprehensiveAnalysis;
/**
 * Compare multiple Fibonacci words
 */
export declare function compareFibonacciWords(nValues: number[]): {
    words: ComprehensiveAnalysis[];
    trends: {
        entropyTrend: 'increasing' | 'decreasing' | 'stable';
        complexityTrend: 'increasing' | 'decreasing' | 'stable';
        structureTrend: 'increasing' | 'decreasing' | 'stable';
    };
    recommendations: string[];
};
//# sourceMappingURL=analysis.d.ts.map