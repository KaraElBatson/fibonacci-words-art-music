"use strict";
/**
 * Main interface for Fibonacci Words Art & Music Project
 * Demonstrates the artistic applications of Fibonacci words
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.demoFibonacciWords = demoFibonacciWords;
exports.demoVisualArt = demoVisualArt;
exports.demoMusicGeneration = demoMusicGeneration;
exports.demoComprehensiveAnalysis = demoComprehensiveAnalysis;
exports.demoInteractiveExploration = demoInteractiveExploration;
exports.demoExportAndApplications = demoExportAndApplications;
const fibonacci_1 = require("./fibonacci");
const visual_art_1 = require("./visual-art");
const music_1 = require("./music");
const analysis_1 = require("./analysis");
console.log('🎨 Fibonacci Words in Art and Music 🎵');
console.log('======================================\n');
/**
 * Demo 1: Basic Fibonacci Word Generation
 */
function demoFibonacciWords() {
    console.log('📊 Demo 1: Fibonacci Word Generation');
    console.log('------------------------------------');
    for (let n = 1; n <= 8; n++) {
        const fibWord = (0, fibonacci_1.generateFibonacciWord)(n);
        console.log(`F${n}: ${fibWord.word} (length: ${fibWord.length})`);
    }
    console.log('\nValidation checks:');
    for (let n = 5; n <= 10; n++) {
        const fibWord = (0, fibonacci_1.generateFibonacciWord)(n);
        const isValid = (0, fibonacci_1.validateFibonacciWord)(fibWord.word);
        console.log(`F${n}: ${isValid ? '✅ Valid' : '❌ Invalid'} (no "00" or "111")`);
    }
    console.log('\n');
}
/**
 * Demo 2: Visual Art Generation
 */
function demoVisualArt() {
    console.log('🎨 Demo 2: Visual Art Generation');
    console.log('---------------------------------');
    const n = 10;
    const config = {
        width: 20,
        height: 10,
        cellSize: 1
    };
    const artwork = (0, visual_art_1.generateArtwork)(n, config);
    const symmetry = (0, visual_art_1.calculateSymmetryMetrics)(artwork.grid);
    const patterns = (0, visual_art_1.findRepeatingPatterns)(artwork.grid, 2);
    console.log(`Fibonacci Word F${n} Visual Art (${config.width}x${config.height} grid):`);
    console.log('\nASCII Art (0=░, 1=█):');
    console.log((0, visual_art_1.gridToASCII)(artwork.grid));
    console.log('\nAnalysis:');
    console.log(`- Black squares: ${artwork.analysis.blackCount} (${artwork.analysis.blackPercentage.toFixed(1)}%)`);
    console.log(`- White squares: ${artwork.analysis.whiteCount} (${artwork.analysis.whitePercentage.toFixed(1)}%)`);
    console.log(`- Horizontal symmetry: ${(symmetry.horizontalSymmetry * 100).toFixed(1)}%`);
    console.log(`- Vertical symmetry: ${(symmetry.verticalSymmetry * 100).toFixed(1)}%`);
    console.log(`- Diagonal symmetry: ${(symmetry.diagonalSymmetry * 100).toFixed(1)}%`);
    if (patterns.length > 0) {
        console.log('\nRepeating patterns found:');
        patterns.slice(0, 5).forEach(pattern => console.log(`- ${pattern}`));
    }
    else {
        console.log('\nNo significant repeating patterns found');
    }
    console.log('\n');
}
/**
 * Demo 3: Music Generation
 */
function demoMusicGeneration() {
    console.log('🎵 Demo 3: Music Generation');
    console.log('----------------------------');
    const n = 8;
    const config = {
        startNote: 60, // Middle C
        stepSize: 2, // Whole steps
        sequenceLength: 32,
        minNote: 48, // C below middle C
        maxNote: 84 // C above middle C
    };
    const sequence = (0, music_1.generateMusicSequence)(n, config);
    const comparison = (0, music_1.generateRandomComparison)(n, config);
    console.log(`Fibonacci Word F${n} Music Sequence (32 notes):`);
    console.log(`Starting note: ${(0, music_1.midiToNoteName)(config.startNote)} (MIDI ${config.startNote})`);
    console.log(`Fibonacci prefix: ${sequence.fibWordData.prefix}`);
    console.log('\nFirst 16 notes:');
    sequence.notes.slice(0, 16).forEach((note, index) => {
        const noteName = (0, music_1.midiToNoteName)(note);
        const prevNote = index > 0 ? sequence.notes[index - 1] : note;
        const interval = note - prevNote;
        const direction = interval > 0 ? '↑' : interval < 0 ? '↓' : '→';
        console.log(`${index + 1}. ${noteName} (${note}) ${direction} ${Math.abs(interval)}`);
    });
    console.log('\nMelody Visualization:');
    console.log((0, music_1.visualizeMelody)(sequence.notes.slice(0, 32)));
    console.log('\nAnalysis:');
    console.log(`- Note range: ${sequence.analysis.noteRange} semitones`);
    console.log(`- Unique notes: ${sequence.analysis.uniqueNotes}`);
    console.log(`- Direction changes: ${sequence.analysis.directionChanges}`);
    console.log('\nComparison with Random Sequence:');
    console.log(`- Range difference: ${comparison.comparison.rangeDifference} semitones`);
    console.log(`- Unique notes difference: ${comparison.comparison.uniqueNotesDifference}`);
    console.log(`- Direction changes difference: ${comparison.comparison.directionChangeDifference}`);
    console.log(`- Pattern diversity: Fibonacci=${comparison.comparison.patternDiversity.fibonacci}, Random=${comparison.comparison.patternDiversity.random}`);
    console.log('\n');
}
/**
 * Demo 4: Comprehensive Analysis
 */
function demoComprehensiveAnalysis() {
    console.log('📈 Demo 4: Comprehensive Analysis');
    console.log('----------------------------------');
    const nValues = [6, 8, 10, 12, 15];
    const comparison = (0, analysis_1.compareFibonacciWords)(nValues);
    console.log('Comparative Analysis of Fibonacci Words:');
    console.log('n\tLength\tEntropy\tComplexity\tVisual\tMusical');
    console.log('-\t-----\t-------\t----------\t------\t-------');
    comparison.words.forEach(word => {
        console.log(`${word.n}\t${word.length}\t${word.entropy.toFixed(3)}\t${word.complexity.toFixed(3)}\t${word.artisticAssessment.visual.structureScore.toFixed(2)}\t${word.artisticAssessment.musical.melodicPotential.toFixed(2)}`);
    });
    console.log('\nTrends:');
    console.log(`- Entropy: ${comparison.trends.entropyTrend}`);
    console.log(`- Complexity: ${comparison.trends.complexityTrend}`);
    console.log(`- Structure: ${comparison.trends.structureTrend}`);
    console.log('\nRecommendations:');
    comparison.recommendations.forEach(rec => console.log(`- ${rec}`));
    console.log('\n');
    // Detailed analysis of F10
    const f10Analysis = (0, analysis_1.analyzeFibonacciWord)(10);
    console.log(`Detailed Analysis of F${f10Analysis.n}:`);
    console.log(`- Word: ${f10Analysis.word.substring(0, 50)}... (${f10Analysis.length} symbols)`);
    console.log(`- Valid: ${f10Analysis.validation.isValid ? 'Yes' : 'No'}`);
    console.log(`- 0/1 ratio: ${(f10Analysis.statistics.zeroRatio * 100).toFixed(1)}% / ${(f10Analysis.statistics.oneRatio * 100).toFixed(1)}%`);
    console.log(`- Entropy: ${f10Analysis.entropy.toFixed(4)} bits`);
    console.log(`- Complexity: ${f10Analysis.complexity.toFixed(4)}`);
    console.log(`- Self-similarity: ${f10Analysis.selfSimilarity.toFixed(4)}`);
    console.log(`- Visual structure score: ${f10Analysis.artisticAssessment.visual.structureScore.toFixed(2)}`);
    console.log(`- Musical melodic potential: ${f10Analysis.artisticAssessment.musical.melodicPotential.toFixed(2)}`);
    console.log('\n');
}
/**
 * Demo 5: Interactive Exploration
 */
function demoInteractiveExploration() {
    console.log('🔍 Demo 5: Interactive Exploration');
    console.log('---------------------------------');
    console.log('Exploring different n values for various applications:\n');
    // Best for visual art
    console.log('📸 Best for Visual Art:');
    for (let n of [7, 10, 13]) {
        const artwork = (0, visual_art_1.generateArtwork)(n, { width: 16, height: 8, cellSize: 1 });
        const symmetry = (0, visual_art_1.calculateSymmetryMetrics)(artwork.grid);
        console.log(`F${n}: ${artwork.analysis.blackPercentage.toFixed(1)}% black, ${(symmetry.horizontalSymmetry * 100).toFixed(1)}% horizontal symmetry`);
    }
    console.log('\n🎼 Best for Music:');
    for (let n of [8, 11, 14]) {
        const sequence = (0, music_1.generateMusicSequence)(n, {
            startNote: 60,
            stepSize: 1,
            sequenceLength: 24,
            minNote: 48,
            maxNote: 72
        });
        console.log(`F${n}: ${sequence.analysis.noteRange} semitone range, ${sequence.analysis.uniqueNotes} unique notes, ${sequence.analysis.directionChanges} direction changes`);
    }
    console.log('\n📊 Pattern Analysis:');
    for (let n of [9, 12, 15]) {
        const analysis = (0, analysis_1.analyzeFibonacciWord)(n);
        console.log(`F${n}: Entropy=${analysis.entropy.toFixed(3)}, Complexity=${analysis.complexity.toFixed(3)}, Self-similarity=${analysis.selfSimilarity.toFixed(3)}`);
    }
    console.log('\n');
}
/**
 * Demo 6: Export and Practical Applications
 */
function demoExportAndApplications() {
    console.log('💾 Demo 6: Export and Practical Applications');
    console.log('---------------------------------------------');
    const n = 9;
    const config = {
        startNote: 62, // D above middle C
        stepSize: 1, // Semitones
        sequenceLength: 16,
        minNote: 48,
        maxNote: 76
    };
    const sequence = (0, music_1.generateMusicSequence)(n, config);
    console.log('MIDI Export Format:');
    console.log((0, music_1.exportToMidiString)(sequence));
    console.log('\nPractical Applications:');
    console.log('🎨 Visual Arts:');
    console.log('- Textile patterns and fabric design');
    console.log('- Architectural tile patterns');
    console.log('- Digital art and generative design');
    console.log('- Logo and branding patterns');
    console.log('\n🎵 Musical Applications:');
    console.log('- Algorithmic composition');
    console.log('- Background music generation');
    console.log('- Rhythmic pattern creation');
    console.log('- Melodic development tools');
    console.log('\n🔬 Scientific/Mathematical:');
    console.log('- Pattern recognition research');
    console.log('- Complexity theory studies');
    console.log('- Fractal and self-similarity analysis');
    console.log('- Educational demonstrations');
    console.log('\n💡 Key Insights:');
    console.log('- The absence of "00" and "111" creates balanced patterns');
    console.log('- Self-similar properties create fractal-like structures');
    console.log('- Non-repetitive but highly structured sequences');
    console.log('- Scalable patterns work at different sizes');
    console.log('- Natural aesthetic appeal from mathematical properties');
}
/**
 * Run all demos
 */
function runAllDemos() {
    demoFibonacciWords();
    demoVisualArt();
    demoMusicGeneration();
    demoComprehensiveAnalysis();
    demoInteractiveExploration();
    demoExportAndApplications();
    console.log('✅ All demos completed!');
    console.log('\nTo experiment further:');
    console.log('- Modify the n values in each demo');
    console.log('- Adjust grid sizes for visual art');
    console.log('- Change musical parameters (start note, step size)');
    console.log('- Create your own analysis functions');
    console.log('- Export results to files or other formats');
}
// Run the demos
if (require.main === module) {
    runAllDemos();
}
//# sourceMappingURL=index.js.map