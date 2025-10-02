# Fibonacci Words in Art and Music

A TypeScript project exploring the artistic applications of Fibonacci words in visual art and music generation.

## Overview

This project demonstrates how Fibonacci words - mathematical sequences with fascinating properties - can be used to create compelling visual art and musical compositions. The absence of "00" and "111" patterns creates balanced, self-similar structures that exhibit both randomness and order.

## Features

### 🎨 Visual Art Generation
- Generate black-and-white grid patterns from Fibonacci words
- Map 0 → white squares, 1 → black squares
- Analyze symmetry, repetition, and structure
- Export to ASCII art format

### 🎵 Music Generation
- Convert Fibonacci words to melodic sequences
- Map 0 → step down, 1 → step up
- Generate MIDI-style note sequences
- Compare with random sequences
- Visualize melody contours

### 📊 Comprehensive Analysis
- Entropy and complexity calculations
- Self-similarity measurements
- Pattern detection and validation
- Artistic potential assessment
- Comparative analysis across different n values

## Installation

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Run the demos
npm run dev
```

## Usage

### Basic Fibonacci Word Generation

```typescript
import { generateFibonacciWord } from './src/fibonacci';

const fibWord = generateFibonacciWord(10);
console.log(fibWord.word); // "0100101001001010010100100101001001010010100100101001010"
```

### Visual Art Generation

```typescript
import { generateArtwork, gridToASCII } from './src/visual-art';

const artwork = generateArtwork(10, { width: 20, height: 10, cellSize: 1 });
console.log(gridToASCII(artwork.grid));
```

### Music Generation

```typescript
import { generateMusicSequence } from './src/music';

const sequence = generateMusicSequence(8, {
  startNote: 60,    // Middle C
  stepSize: 2,      // Whole steps
  sequenceLength: 32,
  minNote: 48,      // C below middle C
  maxNote: 84       // C above middle C
});

console.log(sequence.notes); // Array of MIDI note numbers
```

### Analysis

```typescript
import { analyzeFibonacciWord } from './src/analysis';

const analysis = analyzeFibonacciWord(10);
console.log(`Entropy: ${analysis.entropy}`);
console.log(`Complexity: ${analysis.complexity}`);
console.log(`Self-similarity: ${analysis.selfSimilarity}`);
```

## Running Demos

The project includes comprehensive demonstrations:

```bash
npm run dev
```

This will run all demos showing:
- Fibonacci word generation and validation
- Visual art pattern creation
- Music sequence generation
- Comprehensive analysis
- Interactive exploration
- Export capabilities

## Mathematical Background

Fibonacci words are defined as:
- F₁ = "1"
- F₂ = "0"
- F(n) = F(n-1) + F(n-2) for n > 2

Key properties:
- **No "00" patterns**: Prevents large white areas in visual art
- **No "111" patterns**: Prevents large black areas in visual art
- **Self-similarity**: Patterns repeat at different scales
- **Balanced structure**: Natural aesthetic appeal

## Artistic Applications

### Visual Arts
- **Textile Design**: Create fabric patterns with natural flow
- **Architecture**: Generate tile and mosaic patterns
- **Digital Art**: Create generative artworks
- **Brand Identity**: Design unique logos and patterns

### Musical Applications
- **Algorithmic Composition**: Generate melodies with natural phrasing
- **Background Music**: Create ambient soundscapes
- **Rhythmic Patterns**: Develop interesting percussion sequences
- **Educational Tools**: Teach music theory concepts

### Scientific Applications
- **Complexity Research**: Study pattern formation
- **Fractal Analysis**: Explore self-similar structures
- **Pattern Recognition**: Test analysis algorithms
- **Mathematical Education**: Demonstrate mathematical beauty

## Key Insights

1. **Structured Randomness**: Fibonacci words balance predictability and surprise
2. **Natural Aesthetics**: The mathematical properties create visually and musically pleasing results
3. **Scalability**: Patterns work well at different sizes and scales
4. **Non-repetitive**: Despite structure, sequences don't simply repeat
5. **Constraint-based Creativity**: Limitations ("00", "111") enhance creativity

## Project Structure

```
src/
├── fibonacci.ts      # Core Fibonacci word generation
├── visual-art.ts    # Visual art generation and analysis
├── music.ts         # Music sequence generation
├── analysis.ts      # Comprehensive analysis tools
└── index.ts         # Main interface and demos
```

## Contributing

Feel free to experiment with:
- Different mapping strategies (colors, musical intervals)
- Additional analysis methods
- Export formats (images, MIDI files)
- Integration with other artistic tools

## License

MIT License - feel free to use this project for educational and artistic purposes.