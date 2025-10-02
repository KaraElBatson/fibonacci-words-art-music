/**
 * Music generation from Fibonacci words
 */
export interface MusicConfig {
    startNote: number;
    stepSize: number;
    sequenceLength: number;
    minNote: number;
    maxNote: number;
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
        patterns: {
            [key: string]: number;
        };
    };
}
/**
 * Generate a music sequence from Fibonacci word
 * 0 = step down, 1 = step up
 */
export declare function generateMusicSequence(n: number, config: MusicConfig): MusicSequence;
/**
 * Convert MIDI note numbers to note names
 */
export declare function midiToNoteName(midiNote: number): string;
/**
 * Generate a comparison with random sequence
 */
export declare function generateRandomComparison(n: number, config: MusicConfig): {
    fibonacci: MusicSequence;
    random: MusicSequence;
    comparison: {
        rangeDifference: number;
        uniqueNotesDifference: number;
        directionChangeDifference: number;
        patternDiversity: {
            fibonacci: number;
            random: number;
        };
    };
};
/**
 * Export sequence as MIDI-style string representation
 */
export declare function exportToMidiString(sequence: MusicSequence): string;
/**
 * Create a simple melody visualization
 */
export declare function visualizeMelody(notes: number[]): string;
//# sourceMappingURL=music.d.ts.map