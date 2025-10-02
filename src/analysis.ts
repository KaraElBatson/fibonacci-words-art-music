/**
 * Advanced analysis tools for Fibonacci words and their artistic applications
 */

import { generateFibonacciWord, countPatterns, validateFibonacciWord } from './fibonacci';
import { calculateSymmetryMetrics, findRepeatingPatterns } from './visual-art';
import { generateMusicSequence, generateRandomComparison } from './music';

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
  patterns: { [key: string]: number };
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
export function analyzeFibonacciWord(n: number): ComprehensiveAnalysis {
  const fibWord = generateFibonacciWord(n);
  const word = fibWord.word;

  // Basic validation
  const validation = {
    isValid: validateFibonacciWord(word),
    has00: word.includes("00"),
    has111: word.includes("111")
  };

  // Basic statistics
  const zeroCount = (word.match(/0/g) || []).length;
  const oneCount = (word.match(/1/g) || []).length;
  const total = zeroCount + oneCount;

  const statistics = {
    zeroCount,
    oneCount,
    zeroRatio: total > 0 ? zeroCount / total : 0,
    oneRatio: total > 0 ? oneCount / total : 0
  };

  // Pattern analysis
  const patterns = countPatterns(word);

  // Calculate entropy (information content)
  const entropy = calculateEntropy(word);

  // Calculate complexity measures
  const complexity = calculateComplexity(word);

  // Calculate self-similarity
  const selfSimilarity = calculateSelfSimilarity(word);

  // Artistic assessment
  const artisticAssessment = assessArtisticPotential(word, n);

  return {
    n,
    word,
    length: fibWord.length,
    validation,
    statistics,
    patterns,
    entropy,
    complexity,
    selfSimilarity,
    artisticAssessment
  };
}

/**
 * Calculate Shannon entropy of the word
 */
function calculateEntropy(word: string): number {
  const total = word.length;
  if (total === 0) return 0;

  const zeroCount = (word.match(/0/g) || []).length;
  const oneCount = (word.match(/1/g) || []).length;

  const p0 = zeroCount / total;
  const p1 = oneCount / total;

  let entropy = 0;
  if (p0 > 0) entropy -= p0 * Math.log2(p0);
  if (p1 > 0) entropy -= p1 * Math.log2(p1);

  return entropy;
}

/**
 * Calculate complexity using Lempel-Ziv complexity approximation
 */
function calculateComplexity(word: string): number {
  if (word.length === 0) return 0;

  let complexity = 1;
  let i = 0;

  while (i < word.length) {
    let l = 1;
    while (i + l <= word.length) {
      const subsequence = word.substring(i, i + l);
      const prefix = word.substring(0, i + l - 1);

      if (prefix.includes(subsequence.substring(0, subsequence.length - 1))) {
        l++;
      } else {
        break;
      }
    }
    complexity++;
    i += l - 1;
  }

  return complexity / word.length;
}

/**
 * Calculate self-similarity using autocorrelation
 */
function calculateSelfSimilarity(word: string): number {
  if (word.length <= 1) return 1;

  let totalSimilarity = 0;
  let comparisons = 0;

  for (let lag = 1; lag < Math.min(word.length, 50); lag++) {
    let matches = 0;
    const maxComparisons = word.length - lag;

    for (let i = 0; i < maxComparisons; i++) {
      if (word[i] === word[i + lag]) {
        matches++;
      }
    }

    totalSimilarity += matches / maxComparisons;
    comparisons++;
  }

  return comparisons > 0 ? totalSimilarity / comparisons : 0;
}

/**
 * Assess artistic potential of the word
 */
function assessArtisticPotential(word: string, n: number): ComprehensiveAnalysis['artisticAssessment'] {
  const patterns = countPatterns(word);

  // Visual assessment
  const visualStructureScore = calculateVisualStructureScore(patterns, word.length);
  const visualRandomnessScore = calculateVisualRandomnessScore(patterns, word.length);
  const visualSymmetryScore = calculateVisualSymmetryScore(word);

  // Musical assessment
  const musicalMelodicScore = calculateMusicalMelodicScore(patterns, word.length);
  const musicalRhythmicScore = calculateMusicalRhythmicScore(patterns);
  const musicalHarmonicScore = calculateMuscularHarmonicScore(patterns);

  return {
    visual: {
      structureScore: visualStructureScore,
      randomnessScore: visualRandomnessScore,
      symmetryPotential: visualSymmetryScore
    },
    musical: {
      melodicPotential: musicalMelodicScore,
      rhythmicPotential: musicalRhythmicScore,
      harmonicPotential: musicalHarmonicScore
    }
  };
}

function calculateVisualStructureScore(patterns: { [key: string]: number }, length: number): number {
  const totalPairs = patterns["01"] + patterns["10"] + patterns["00"] + patterns["11"];
  const alternatingRatio = (patterns["01"] + patterns["10"]) / totalPairs;

  // Higher structure score for balanced alternation
  return Math.min(alternatingRatio * 2, 1);
}

function calculateVisualRandomnessScore(patterns: { [key: string]: number }, length: number): number {
  // Check for uniformity of pattern distribution
  const patternValues = Object.values(patterns).filter(count => count > 0);
  if (patternValues.length === 0) return 0;

  const mean = patternValues.reduce((a, b) => a + b, 0) / patternValues.length;
  const variance = patternValues.reduce((sum, count) => sum + Math.pow(count - mean, 2), 0) / patternValues.length;

  // Higher variance = more randomness
  return Math.min(variance / (mean * mean), 1);
}

function calculateVisualSymmetryScore(word: string): number {
  let symmetryScore = 0;

  // Check for various symmetries
  const half = Math.floor(word.length / 2);

  // Check palindrome-like properties
  let forwardMatches = 0;
  for (let i = 0; i < half; i++) {
    if (word[i] === word[word.length - 1 - i]) {
      forwardMatches++;
    }
  }

  symmetryScore += forwardMatches / half;

  // Check for repetition patterns
  for (let period = 2; period <= Math.min(half, 10); period++) {
    let matches = 0;
    for (let i = 0; i < word.length - period; i++) {
      if (word[i] === word[i + period]) {
        matches++;
      }
    }
    if (matches / (word.length - period) > 0.7) {
      symmetryScore += 0.3;
    }
  }

  return Math.min(symmetryScore, 1);
}

function calculateMusicalMelodicScore(patterns: { [key: string]: number }, length: number): number {
  const totalPairs = patterns["01"] + patterns["10"] + patterns["00"] + patterns["11"];
  const directionChanges = patterns["01"] + patterns["10"];

  // Good melodies have balanced direction changes
  return Math.min(directionChanges / totalPairs * 2, 1);
}

function calculateMusicalRhythmicScore(patterns: { [key: string]: number }): number {
  // Look for rhythmic patterns in longer sequences
  const triplePatterns = Object.keys(patterns).filter(key => key.length === 3);
  const patternDiversity = triplePatterns.length;

  return Math.min(patternDiversity / 8, 1); // Normalize to 0-1
}

function calculateMuscularHarmonicScore(patterns: { [key: string]: number }): number {
  // Harmonic potential relates to interval patterns
  const intervals = patterns["01"] + patterns["10"];
  const repetitions = patterns["00"] + patterns["11"];

  // Balance between motion and stability
  const total = intervals + repetitions;
  if (total === 0) return 0;

  const balance = 1 - Math.abs(intervals - repetitions) / total;
  return balance;
}

/**
 * Compare multiple Fibonacci words
 */
export function compareFibonacciWords(nValues: number[]): {
  words: ComprehensiveAnalysis[];
  trends: {
    entropyTrend: 'increasing' | 'decreasing' | 'stable';
    complexityTrend: 'increasing' | 'decreasing' | 'stable';
    structureTrend: 'increasing' | 'decreasing' | 'stable';
  };
  recommendations: string[];
} {
  const words = nValues.map(n => analyzeFibonacciWord(n));

  // Analyze trends
  const entropyValues = words.map(w => w.entropy);
  const complexityValues = words.map(w => w.complexity);
  const structureValues = words.map(w => w.artisticAssessment.visual.structureScore);

  const trends = {
    entropyTrend: calculateTrend(entropyValues),
    complexityTrend: calculateTrend(complexityValues),
    structureTrend: calculateTrend(structureValues)
  };

  // Generate recommendations
  const recommendations = generateRecommendations(words, trends);

  return { words, trends, recommendations };
}

function calculateTrend(values: number[]): 'increasing' | 'decreasing' | 'stable' {
  if (values.length < 2) return 'stable';

  let increases = 0;
  let decreases = 0;

  for (let i = 1; i < values.length; i++) {
    if (values[i] > values[i - 1]) increases++;
    else if (values[i] < values[i - 1]) decreases++;
  }

  if (increases > decreases) return 'increasing';
  if (decreases > increases) return 'decreasing';
  return 'stable';
}

function generateRecommendations(words: ComprehensiveAnalysis[], trends: any): string[] {
  const recommendations: string[] = [];

  const avgEntropy = words.reduce((sum, w) => sum + w.entropy, 0) / words.length;
  const avgComplexity = words.reduce((sum, w) => sum + w.complexity, 0) / words.length;

  if (avgEntropy > 0.8) {
    recommendations.push("High entropy suggests good randomness for visual art applications");
  }

  if (avgComplexity > 0.6) {
    recommendations.push("High complexity indicates interesting melodic potential");
  }

  if (trends.entropyTrend === 'increasing') {
    recommendations.push("Entropy increases with n, suggesting larger n values for more random-looking art");
  }

  if (trends.structureTrend === 'decreasing') {
    recommendations.push("Structure decreases with n, suggesting smaller n values for more organized patterns");
  }

  // Find best n for different applications
  const bestVisual = words.reduce((best, current) =>
    current.artisticAssessment.visual.structureScore > best.artisticAssessment.visual.structureScore
      ? current : best
  );

  const bestMusical = words.reduce((best, current) =>
    current.artisticAssessment.musical.melodicPotential > best.artisticAssessment.musical.melodicPotential
      ? current : best
  );

  recommendations.push(`F${bestVisual.n} shows highest visual structure score`);
  recommendations.push(`F${bestMusical.n} shows highest musical melodic potential`);

  return recommendations;
}