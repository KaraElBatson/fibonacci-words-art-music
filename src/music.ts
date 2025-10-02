/**
 * Music generation from Fibonacci words
 */

import { getFibonacciWordPrefix, wordToBinaryArray } from './fibonacci';

export interface MusicConfig {
  startNote: number;  // MIDI note number (60 = Middle C)
  stepSize: number;   // Semitones to step up/down
  sequenceLength: number;
  minNote: number;    // Minimum MIDI note number
  maxNote: number;    // Maximum MIDI note number
}

export interface NoteEvent {
  note: number;
  time: number;
  duration: number;
  velocity: number;
}

export interface MusicSequence {
  notes: number[];
  midiNotes: NoteEvent[];
  config: MusicConfig;
  fibWordData: {
    n: number;
    prefix: string;
    length: number;
  };
  analysis: {
    noteRange: number;
    uniqueNotes: number;
    intervals: number[];
    directionChanges: number;
    patterns: { [key: string]: number };
  };
}

/**
 * Generate a music sequence from Fibonacci word
 * 0 = step down, 1 = step up
 */
export function generateMusicSequence(n: number, config: MusicConfig): MusicSequence {
  const fibWord = getFibonacciWordPrefix(n, config.sequenceLength);
  const binaryArray = wordToBinaryArray(fibWord);

  // Generate note sequence
  const notes: number[] = [config.startNote];
  let currentNote = config.startNote;

  for (let i = 0; i < binaryArray.length; i++) {
    const bit = binaryArray[i];
    const step = bit === 1 ? config.stepSize : -config.stepSize;
    const newNote = currentNote + step;

    // Keep notes within bounds
    if (newNote >= config.minNote && newNote <= config.maxNote) {
      currentNote = newNote;
    } else {
      // Reverse direction if we hit a boundary
      currentNote = currentNote - step;
    }

    notes.push(currentNote);
  }

  // Convert to MIDI events
  const midiNotes: NoteEvent[] = notes.map((note, index) => ({
    note,
    time: index * 0.5,  // Quarter notes
    duration: 0.4,      // Slightly shorter than time for legato effect
    velocity: 80       // Medium velocity
  }));

  // Analyze the sequence
  const analysis = analyzeMusicSequence(notes, binaryArray);

  return {
    notes,
    midiNotes,
    config,
    fibWordData: {
      n,
      prefix: fibWord,
      length: fibWord.length
    },
    analysis
  };
}

/**
 * Analyze the music sequence
 */
function analyzeMusicSequence(notes: number[], binaryArray: number[]): MusicSequence['analysis'] {
  // Calculate note range
  const minNote = Math.min(...notes);
  const maxNote = Math.max(...notes);
  const noteRange = maxNote - minNote;

  // Count unique notes
  const uniqueNotes = new Set(notes).size;

  // Calculate intervals
  const intervals: number[] = [];
  for (let i = 1; i < notes.length; i++) {
    intervals.push(notes[i] - notes[i - 1]);
  }

  // Count direction changes
  let directionChanges = 0;
  for (let i = 2; i < notes.length; i++) {
    const prevInterval = notes[i - 1] - notes[i - 2];
    const currInterval = notes[i] - notes[i - 1];
    if (Math.sign(prevInterval) !== Math.sign(currInterval)) {
      directionChanges++;
    }
  }

  // Analyze melodic patterns
  const patterns: { [key: string]: number } = {};

  // Count interval patterns
  for (let i = 0; i < intervals.length - 1; i++) {
    const pattern = `${intervals[i]},${intervals[i + 1]}`;
    patterns[pattern] = (patterns[pattern] || 0) + 1;
  }

  // Count melodic contours (up/down/up-down/etc.)
  for (let i = 0; i < binaryArray.length - 2; i++) {
    const contour = binaryArray.slice(i, i + 3).join('');
    patterns[`contour_${contour}`] = (patterns[`contour_${contour}`] || 0) + 1;
  }

  return {
    noteRange,
    uniqueNotes,
    intervals,
    directionChanges,
    patterns
  };
}

/**
 * Convert MIDI note numbers to note names
 */
export function midiToNoteName(midiNote: number): string {
  const noteNames = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const octave = Math.floor(midiNote / 12) - 1;
  const noteName = noteNames[midiNote % 12];
  return `${noteName}${octave}`;
}

/**
 * Generate a comparison with random sequence
 */
export function generateRandomComparison(n: number, config: MusicConfig): {
  fibonacci: MusicSequence;
  random: MusicSequence;
  comparison: {
    rangeDifference: number;
    uniqueNotesDifference: number;
    directionChangeDifference: number;
    patternDiversity: { fibonacci: number; random: number };
  };
} {
  const fibonacci = generateMusicSequence(n, config);

  // Generate random binary sequence of same length
  const randomBinary = Array.from({ length: config.sequenceLength }, () =>
    Math.random() < 0.5 ? 0 : 1
  );

  // Generate random note sequence
  const randomNotes: number[] = [config.startNote];
  let currentNote = config.startNote;

  for (let i = 0; i < randomBinary.length; i++) {
    const bit = randomBinary[i];
    const step = bit === 1 ? config.stepSize : -config.stepSize;
    const newNote = currentNote + step;

    if (newNote >= config.minNote && newNote <= config.maxNote) {
      currentNote = newNote;
    } else {
      currentNote = currentNote - step;
    }

    randomNotes.push(currentNote);
  }

  const randomMidiNotes: NoteEvent[] = randomNotes.map((note, index) => ({
    note,
    time: index * 0.5,
    duration: 0.4,
    velocity: 80
  }));

  const randomAnalysis = analyzeMusicSequence(randomNotes, randomBinary);

  const random: MusicSequence = {
    notes: randomNotes,
    midiNotes: randomMidiNotes,
    config,
    fibWordData: {
      n,
      prefix: randomBinary.join(''),
      length: randomBinary.length
    },
    analysis: randomAnalysis
  };

  // Calculate comparison metrics
  const comparison = {
    rangeDifference: Math.abs(fibonacci.analysis.noteRange - random.analysis.noteRange),
    uniqueNotesDifference: Math.abs(fibonacci.analysis.uniqueNotes - random.analysis.uniqueNotes),
    directionChangeDifference: Math.abs(fibonacci.analysis.directionChanges - random.analysis.directionChanges),
    patternDiversity: {
      fibonacci: Object.keys(fibonacci.analysis.patterns).length,
      random: Object.keys(random.analysis.patterns).length
    }
  };

  return { fibonacci, random, comparison };
}

/**
 * Export sequence as MIDI-style string representation
 */
export function exportToMidiString(sequence: MusicSequence): string {
  const lines: string[] = [];

  lines.push(`MIDI Sequence from Fibonacci Word F${sequence.fibWordData.n}`);
  lines.push(`Fibonacci prefix: ${sequence.fibWordData.prefix}`);
  lines.push(`Sequence length: ${sequence.notes.length} notes`);
  lines.push('');
  lines.push('Note Timeline:');
  lines.push('Time\tNote\tNote Name\tDuration\tVelocity');

  sequence.midiNotes.forEach(event => {
    const noteName = midiToNoteName(event.note);
    lines.push(`${event.time.toFixed(1)}\t${event.note}\t${noteName}\t${event.duration}\t${event.velocity}`);
  });

  lines.push('');
  lines.push('Analysis:');
  lines.push(`Note range: ${sequence.analysis.noteRange} semitones`);
  lines.push(`Unique notes: ${sequence.analysis.uniqueNotes}`);
  lines.push(`Direction changes: ${sequence.analysis.directionChanges}`);
  lines.push(`Intervals: [${sequence.analysis.intervals.join(', ')}]`);

  return lines.join('\n');
}

/**
 * Create a simple melody visualization
 */
export function visualizeMelody(notes: number[]): string {
  const minNote = Math.min(...notes);
  const maxNote = Math.max(...notes);
  const range = maxNote - minNote;

  if (range === 0) return '─'.repeat(notes.length);

  const lines: string[] = [];
  const height = Math.min(range + 1, 20); // Limit height for display

  for (let level = height - 1; level >= 0; level--) {
    const line: string[] = [];
    const threshold = minNote + (range * level / (height - 1));

    for (const note of notes) {
      if (Math.abs(note - threshold) < range / (height - 1) * 0.5) {
        line.push('♪');
      } else {
        line.push(' ');
      }
    }
    lines.push(line.join(''));
  }

  return lines.join('\n');
}