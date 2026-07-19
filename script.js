"use strict";

const SHARPS = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const FLATS = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
const NOTE_VALUES = {
  C: 0, "C#": 1, Db: 1, D: 2, "D#": 3, Eb: 3, E: 4, Fb: 4,
  "E#": 5, F: 5, "F#": 6, Gb: 6, G: 7, "G#": 8, Ab: 8,
  A: 9, "A#": 10, Bb: 10, B: 11, Cb: 11, "B#": 0
};

const form = document.querySelector("#transpose-form");
const progressionInput = document.querySelector("#progression");
const semitoneOutput = document.querySelector("#semitone-value");
const directionLabel = document.querySelector("#direction-label");
const errorMessage = document.querySelector("#error-message");
const resultPanel = document.querySelector("#result-panel");
const result = document.querySelector("#result");
const originalResult = document.querySelector("#original-result");
const shiftBadge = document.querySelector("#shift-badge");
const capoToggle = document.querySelector("#capo-toggle");
const capoSuggestion = document.querySelector("#capo-suggestion");
const resultVoicingsGrid = document.querySelector("#result-voicings-grid");
const playProgressionButton = document.querySelector("#play-progression");
const stopProgressionButton = document.querySelector("#stop-progression");
const progressionTempoInput = document.querySelector("#progression-tempo");
const progressionTempoRange = document.querySelector("#progression-tempo-range");
const progressionTempoMinus = document.querySelector("#progression-tempo-minus");
const progressionTempoPlus = document.querySelector("#progression-tempo-plus");
const progressionInstrumentInputs = Array.from(document.querySelectorAll('input[name="progression-instrument"]'));
const progressionPatternInputs = Array.from(document.querySelectorAll('input[name="progression-pattern"]'));
const progressionBeatsInputs = Array.from(document.querySelectorAll('input[name="progression-beats"]'));
const progressionSourceInputs = Array.from(document.querySelectorAll('input[name="progression-source"]'));
const progressionLoopInput = document.querySelector("#progression-loop");
const progressionSequence = document.querySelector("#progression-sequence");
const progressionNowPlaying = document.querySelector("#progression-now-playing");
const progressionChordPosition = document.querySelector("#progression-chord-position");
const progressionBeatPosition = document.querySelector("#progression-beat-position");
const progressionMeterFill = document.querySelector("#progression-meter-fill");
const progressionAnnouncement = document.querySelector("#progression-announcement");
const piano = document.querySelector("#piano");
const pianoKeys = document.querySelectorAll(".piano-key");
const handButtons = document.querySelectorAll(".hand-button");
const fingeringText = document.querySelector("#fingering-text");
const appPages = document.querySelectorAll(".app-page");
const navLinks = document.querySelectorAll(".nav-link");
const spellingInputs = Array.from(document.querySelectorAll('input[name="spelling"]'));
const explorerSelectorLabel = document.querySelector("#explorer-selector-label");
const explorerChangeChordButton = document.querySelector("#explorer-change-chord");
const explorerDetailName = document.querySelector("#explorer-detail-name");
const explorerDetailNotes = document.querySelector("#explorer-detail-notes");
const instrumentViewButtons = Array.from(document.querySelectorAll(".instrument-tab"));
const pianoView = document.querySelector("#piano-view");
const guitarView = document.querySelector("#guitar-view");
const pianoDetailNotes = document.querySelector("#piano-detail-notes");
const pianoDetailType = document.querySelector("#piano-detail-type");
const pianoFormula = document.querySelector("#piano-formula");
const pianoAboutTitle = document.querySelector("#piano-about-title");
const pianoAboutList = document.querySelector("#piano-about-list");
const guitarDetailNotes = document.querySelector("#guitar-detail-notes");
const guitarDetailType = document.querySelector("#guitar-detail-type");
const guitarShapeText = document.querySelector("#guitar-shape-text");
const guitarTip = document.querySelector("#guitar-tip");
const guitarChordName = document.querySelector("#guitar-chord-name");
const guitarDiagram = document.querySelector("#guitar-diagram");
const guitarUnavailable = document.querySelector("#guitar-unavailable");
const guitarFingeringControl = document.querySelector("#guitar-fingering-control");
const guitarFingeringOptions = document.querySelector("#guitar-fingering-options");
const guitarFingeringDescription = document.querySelector("#guitar-fingering-description");
const guitarFingeringName = document.querySelector("#guitar-fingering-name");
const guitarFingeringList = document.querySelector("#guitar-fingering-list");
const guitarLegend = document.querySelector("#guitar-legend");
const guitarUnavailableNotes = document.querySelector("#guitar-unavailable-notes");
const guitarInformation = document.querySelector("#guitar-information");
const missingViewPianoButton = document.querySelector("#missing-view-piano");
const missingChooseChordButton = document.querySelector("#missing-choose-chord");
const missingSimplerChordButton = document.querySelector("#missing-simpler-chord");
const playButtons = Array.from(document.querySelectorAll(".play-chord-button"));
const playbackModeInputs = Array.from(document.querySelectorAll('input[name="playback-mode"]'));
const pianoArpeggioSpeedControl = document.querySelector("#piano-arpeggio-speed-control");
const pianoArpeggioSpeedInputs = Array.from(document.querySelectorAll('input[name="piano-arpeggio-speed"]'));
const guitarDirectionControl = document.querySelector("#guitar-direction-control");
const guitarDirectionLabel = document.querySelector("#guitar-direction-label");
const guitarDirectionDown = document.querySelector("#guitar-direction-down");
const guitarDirectionUp = document.querySelector("#guitar-direction-up");
const guitarDirectionInputs = Array.from(document.querySelectorAll('input[name="guitar-direction"]'));
const guitarStrumSpeedControl = document.querySelector("#guitar-strum-speed-control");
const guitarStrumSpeedInputs = Array.from(document.querySelectorAll('input[name="guitar-strum-speed"]'));
const guitarArpeggioSpeedControl = document.querySelector("#guitar-arpeggio-speed-control");
const guitarArpeggioSpeedInputs = Array.from(document.querySelectorAll('input[name="guitar-arpeggio-speed"]'));
const pianoToneInputs = Array.from(document.querySelectorAll('input[name="piano-tone"]'));
const guitarToneInputs = Array.from(document.querySelectorAll('input[name="guitar-tone"]'));
const pianoSoundSettings = document.querySelector("#piano-sound-settings");
const guitarSoundSettings = document.querySelector("#guitar-sound-settings");
const pianoVolumeInput = document.querySelector("#piano-volume");
const pianoVolumeValue = document.querySelector("#piano-volume-value");
const pianoSustainInput = document.querySelector("#piano-sustain");
const guitarVolumeInput = document.querySelector("#guitar-volume");
const guitarVolumeValue = document.querySelector("#guitar-volume-value");
const guitarResonanceInput = document.querySelector("#guitar-resonance");
const soundSettings = document.querySelector("#sound-settings");
const librarySearchInput = document.querySelector("#library-search");
const libraryClearSearchButton = document.querySelector("#library-clear-search");
const librarySpellingInputs = Array.from(document.querySelectorAll('input[name="library-spelling"]'));
const libraryEmptyClearButton = document.querySelector("#library-empty-clear");
const libraryResultsSummary = document.querySelector("#library-results-summary");
const libraryRootSelector = document.querySelector("#library-root-selector");
const libraryFamilyHeader = document.querySelector("#library-family-header");
const libraryFamilyTitle = document.querySelector("#library-family-title");
const libraryFamilyDescription = document.querySelector("#library-family-description");
const libraryFamilySections = document.querySelector("#library-family-sections");
const libraryEmptyState = document.querySelector("#library-empty-state");
const libraryLayout = document.querySelector("#library-layout");
const libraryDetail = document.querySelector("#library-detail");
const libraryDetailContent = document.querySelector("#library-detail-content");
const chordPickerDialog = document.querySelector("#chord-picker-dialog");
const chordPickerDialogTitle = document.querySelector("#chord-picker-dialog-title");
const closeChordPickerButton = document.querySelector("#close-chord-picker");
const modalChordPicker = document.querySelector("#modal-chord-picker");

const CHORD_FAMILY_DEFINITIONS = [
  { id: "basic", name: "Basic", title: "Basic chords", description: "Core major, minor, diminished, and augmented triads." },
  { id: "suspended", name: "Suspended", title: "Suspended chords", description: "Chords whose third is replaced by a second or fourth." },
  { id: "added", name: "Sixth & added", title: "Sixth and added-tone chords", description: "Triads colored by a sixth or an added tone without requiring a seventh." },
  { id: "seventh", name: "Seventh", title: "Seventh chords", description: "Triads expanded with major, minor, diminished, or suspended sevenths." },
  { id: "extended", name: "Extended", title: "Extended chords", description: "Seventh-based harmonies continued into ninths, elevenths, and thirteenths." },
  { id: "altered", name: "Altered", title: "Altered dominant chords", description: "Dominant chords with a raised or lowered fifth or ninth." }
];

const CHORD_DETAILS = {
  "": { type: "Major", displayName: "Major", category: "basic", subcategory: "triad", complexityRank: 1, intervals: [0, 4, 7], formula: "1 – 3 – 5", intervalLabels: ["Root", "Major third", "Perfect fifth"], aliases: ["major", "maj", "major triad"], symbolAliases: ["major", "maj"], searchableTerms: ["bright", "stable"], requiredGuitarTones: [0, 4], optionalGuitarTones: [7] },
  m: { type: "Minor", displayName: "Minor", category: "basic", subcategory: "triad", complexityRank: 2, intervals: [0, 3, 7], formula: "1 – ♭3 – 5", intervalLabels: ["Root", "Minor third", "Perfect fifth"], aliases: ["minor", "min", "minor triad"], symbolAliases: ["minor", "min"], searchableTerms: ["dark", "minor quality"], requiredGuitarTones: [0, 3], optionalGuitarTones: [7] },
  dim: { type: "Diminished", displayName: "Diminished", category: "basic", subcategory: "triad", complexityRank: 3, intervals: [0, 3, 6], formula: "1 – ♭3 – ♭5", intervalLabels: ["Root", "Minor third", "Diminished fifth"], aliases: ["diminished", "diminished triad"], symbolAliases: [], searchableTerms: ["tense", "symmetrical"], requiredGuitarTones: [0, 3, 6], optionalGuitarTones: [] },
  aug: { type: "Augmented", displayName: "Augmented", category: "basic", subcategory: "triad", complexityRank: 4, intervals: [0, 4, 8], formula: "1 – 3 – ♯5", intervalLabels: ["Root", "Major third", "Augmented fifth"], aliases: ["augmented", "augmented triad", "plus chord"], symbolAliases: ["+"], searchableTerms: ["raised fifth", "symmetrical"], requiredGuitarTones: [0, 4, 8], optionalGuitarTones: [] },
  sus2: { type: "Suspended 2", displayName: "Suspended second", category: "suspended", subcategory: "suspended triad", complexityRank: 1, intervals: [0, 2, 7], formula: "1 – 2 – 5", intervalLabels: ["Root", "Major second", "Perfect fifth"], aliases: ["suspended second", "sus two"], symbolAliases: [], searchableTerms: ["open", "no third"], requiredGuitarTones: [0, 2], optionalGuitarTones: [7] },
  sus4: { type: "Suspended 4", displayName: "Suspended fourth", category: "suspended", subcategory: "suspended triad", complexityRank: 2, intervals: [0, 5, 7], formula: "1 – 4 – 5", intervalLabels: ["Root", "Perfect fourth", "Perfect fifth"], aliases: ["suspended fourth", "sus four", "sus"], symbolAliases: ["sus"], searchableTerms: ["suspension", "no third"], requiredGuitarTones: [0, 5], optionalGuitarTones: [7] },
  6: { type: "Major 6", displayName: "Major sixth", category: "added", subcategory: "sixth", complexityRank: 1, intervals: [0, 4, 7, 9], formula: "1 – 3 – 5 – 6", intervalLabels: ["Root", "Major third", "Perfect fifth", "Major sixth"], aliases: ["major sixth", "sixth"], symbolAliases: [], searchableTerms: ["added sixth"], requiredGuitarTones: [0, 4, 9], optionalGuitarTones: [7] },
  m6: { type: "Minor 6", displayName: "Minor sixth", category: "added", subcategory: "sixth", complexityRank: 2, intervals: [0, 3, 7, 9], formula: "1 – ♭3 – 5 – 6", intervalLabels: ["Root", "Minor third", "Perfect fifth", "Major sixth"], aliases: ["minor sixth"], symbolAliases: [], searchableTerms: ["minor added sixth"], requiredGuitarTones: [0, 3, 9], optionalGuitarTones: [7] },
  add9: { type: "Added 9", displayName: "Major add nine", category: "added", subcategory: "added tone", complexityRank: 3, intervals: [0, 4, 7, 14], formula: "1 – 3 – 5 – 9", intervalLabels: ["Root", "Major third", "Perfect fifth", "Major ninth"], aliases: ["add nine", "added ninth", "major add nine"], symbolAliases: [], searchableTerms: ["added tone", "no seventh"], requiredGuitarTones: [0, 4, 14], optionalGuitarTones: [7] },
  madd9: { type: "Minor Added 9", displayName: "Minor add nine", category: "added", subcategory: "added tone", complexityRank: 4, intervals: [0, 3, 7, 14], formula: "1 – ♭3 – 5 – 9", intervalLabels: ["Root", "Minor third", "Perfect fifth", "Major ninth"], aliases: ["minor add nine", "minor added ninth"], symbolAliases: [], searchableTerms: ["added tone", "no seventh"], requiredGuitarTones: [0, 3, 14], optionalGuitarTones: [7] },
  "6/9": { type: "Major 6/9", displayName: "Major six nine", category: "added", subcategory: "sixth", complexityRank: 5, intervals: [0, 4, 7, 9, 14], formula: "1 – 3 – 5 – 6 – 9", intervalLabels: ["Root", "Major third", "Perfect fifth", "Major sixth", "Major ninth"], aliases: ["six nine", "sixth ninth"], symbolAliases: [], searchableTerms: ["added sixth", "added ninth"], requiredGuitarTones: [0, 4, 9, 14], optionalGuitarTones: [7] },
  add11: { type: "Added 11", displayName: "Major add eleven", category: "added", subcategory: "added tone", complexityRank: 6, intervals: [0, 4, 7, 17], formula: "1 – 3 – 5 – 11", intervalLabels: ["Root", "Major third", "Perfect fifth", "Perfect eleventh"], aliases: ["add eleven", "added eleventh"], symbolAliases: [], searchableTerms: ["added tone", "no seventh"], requiredGuitarTones: [0, 4, 17], optionalGuitarTones: [7] },
  7: { type: "Dominant 7", displayName: "Dominant seventh", category: "seventh", subcategory: "dominant", complexityRank: 1, intervals: [0, 4, 7, 10], formula: "1 – 3 – 5 – ♭7", intervalLabels: ["Root", "Major third", "Perfect fifth", "Minor seventh"], aliases: ["dominant seventh", "dominant seven"], symbolAliases: [], searchableTerms: ["dominant", "seventh"], requiredGuitarTones: [0, 4, 10], optionalGuitarTones: [7] },
  maj7: { type: "Major 7", displayName: "Major seventh", category: "seventh", subcategory: "major seventh", complexityRank: 2, intervals: [0, 4, 7, 11], formula: "1 – 3 – 5 – 7", intervalLabels: ["Root", "Major third", "Perfect fifth", "Major seventh"], aliases: ["major seventh", "major seven"], symbolAliases: ["M7"], searchableTerms: ["seventh", "soft major"], requiredGuitarTones: [0, 4, 11], optionalGuitarTones: [7] },
  m7: { type: "Minor 7", displayName: "Minor seventh", category: "seventh", subcategory: "minor seventh", complexityRank: 3, intervals: [0, 3, 7, 10], formula: "1 – ♭3 – 5 – ♭7", intervalLabels: ["Root", "Minor third", "Perfect fifth", "Minor seventh"], aliases: ["minor seventh", "minor seven"], symbolAliases: ["min7"], searchableTerms: ["seventh", "minor color"], requiredGuitarTones: [0, 3, 10], optionalGuitarTones: [7] },
  m7b5: { type: "Half-diminished 7", displayName: "Half-diminished seventh", category: "seventh", subcategory: "diminished seventh", complexityRank: 4, intervals: [0, 3, 6, 10], formula: "1 – ♭3 – ♭5 – ♭7", intervalLabels: ["Root", "Minor third", "Diminished fifth", "Minor seventh"], aliases: ["half diminished", "half-diminished", "minor seven flat five"], symbolAliases: ["ø7"], searchableTerms: ["seventh", "leading tone"], requiredGuitarTones: [0, 3, 6, 10], optionalGuitarTones: [] },
  dim7: { type: "Diminished 7", displayName: "Diminished seventh", category: "seventh", subcategory: "diminished seventh", complexityRank: 5, intervals: [0, 3, 6, 9], diatonicSteps: [0, 2, 4, 6], formula: "1 – ♭3 – ♭5 – ♭♭7", intervalLabels: ["Root", "Minor third", "Diminished fifth", "Diminished seventh"], aliases: ["diminished seventh", "fully diminished seventh"], symbolAliases: ["°7"], searchableTerms: ["symmetrical", "leading tone"], requiredGuitarTones: [0, 3, 6, 9], optionalGuitarTones: [] },
  "7sus4": { type: "Dominant 7 Sus4", displayName: "Dominant seventh suspended fourth", category: "seventh", subcategory: "suspended seventh", complexityRank: 6, intervals: [0, 5, 7, 10], formula: "1 – 4 – 5 – ♭7", intervalLabels: ["Root", "Perfect fourth", "Perfect fifth", "Minor seventh"], aliases: ["dominant seven sus four", "seventh suspended fourth"], symbolAliases: [], searchableTerms: ["suspended", "dominant"], requiredGuitarTones: [0, 5, 10], optionalGuitarTones: [7] },
  9: { type: "Dominant 9", displayName: "Dominant ninth", category: "extended", subcategory: "ninth", complexityRank: 1, intervals: [0, 4, 7, 10, 14], formula: "1 – 3 – 5 – ♭7 – 9", intervalLabels: ["Root", "Major third", "Perfect fifth", "Minor seventh", "Major ninth"], aliases: ["dominant ninth", "dominant nine"], symbolAliases: [], searchableTerms: ["extended", "seventh based"], requiredGuitarTones: [0, 4, 10, 14], optionalGuitarTones: [7] },
  maj9: { type: "Major 9", displayName: "Major ninth", category: "extended", subcategory: "ninth", complexityRank: 2, intervals: [0, 4, 7, 11, 14], formula: "1 – 3 – 5 – 7 – 9", intervalLabels: ["Root", "Major third", "Perfect fifth", "Major seventh", "Major ninth"], aliases: ["major ninth", "major nine"], symbolAliases: [], searchableTerms: ["extended", "major seventh"], requiredGuitarTones: [0, 4, 11, 14], optionalGuitarTones: [7] },
  m9: { type: "Minor 9", displayName: "Minor ninth", category: "extended", subcategory: "ninth", complexityRank: 3, intervals: [0, 3, 7, 10, 14], formula: "1 – ♭3 – 5 – ♭7 – 9", intervalLabels: ["Root", "Minor third", "Perfect fifth", "Minor seventh", "Major ninth"], aliases: ["minor ninth", "minor nine"], symbolAliases: [], searchableTerms: ["extended", "minor seventh"], requiredGuitarTones: [0, 3, 10, 14], optionalGuitarTones: [7] },
  11: { type: "Dominant 11", displayName: "Dominant eleventh", category: "extended", subcategory: "eleventh", complexityRank: 4, intervals: [0, 4, 7, 10, 14, 17], formula: "1 – 3 – 5 – ♭7 – 9 – 11", intervalLabels: ["Root", "Major third", "Perfect fifth", "Minor seventh", "Major ninth", "Perfect eleventh"], aliases: ["dominant eleventh", "dominant eleven"], symbolAliases: [], searchableTerms: ["extended", "seventh based"], requiredGuitarTones: [0, 10, 17], optionalGuitarTones: [4, 7, 14] },
  m11: { type: "Minor 11", displayName: "Minor eleventh", category: "extended", subcategory: "eleventh", complexityRank: 5, intervals: [0, 3, 7, 10, 14, 17], formula: "1 – ♭3 – 5 – ♭7 – 9 – 11", intervalLabels: ["Root", "Minor third", "Perfect fifth", "Minor seventh", "Major ninth", "Perfect eleventh"], aliases: ["minor eleventh", "minor eleven"], symbolAliases: [], searchableTerms: ["extended", "minor seventh"], requiredGuitarTones: [0, 3, 10, 17], optionalGuitarTones: [7, 14] },
  13: { type: "Dominant 13", displayName: "Dominant thirteenth", category: "extended", subcategory: "thirteenth", complexityRank: 6, intervals: [0, 4, 7, 10, 14, 21], formula: "1 – 3 – 5 – ♭7 – 9 – 13", intervalLabels: ["Root", "Major third", "Perfect fifth", "Minor seventh", "Major ninth", "Major thirteenth"], aliases: ["dominant thirteenth", "dominant thirteen"], symbolAliases: [], searchableTerms: ["extended", "seventh based"], requiredGuitarTones: [0, 4, 10, 21], optionalGuitarTones: [7, 14] },
  "7b5": { type: "Dominant 7 Flat 5", displayName: "Dominant seventh flat five", category: "altered", subcategory: "altered fifth", complexityRank: 1, intervals: [0, 4, 6, 10], formula: "1 – 3 – ♭5 – ♭7", intervalLabels: ["Root", "Major third", "Diminished fifth", "Minor seventh"], aliases: ["dominant flat five", "seventh flat five"], symbolAliases: [], searchableTerms: ["altered", "lowered fifth"], requiredGuitarTones: [0, 4, 6, 10], optionalGuitarTones: [] },
  "7#5": { type: "Dominant 7 Sharp 5", displayName: "Dominant seventh sharp five", category: "altered", subcategory: "altered fifth", complexityRank: 2, intervals: [0, 4, 8, 10], formula: "1 – 3 – ♯5 – ♭7", intervalLabels: ["Root", "Major third", "Augmented fifth", "Minor seventh"], aliases: ["dominant sharp five", "augmented seventh"], symbolAliases: [], searchableTerms: ["altered", "raised fifth"], requiredGuitarTones: [0, 4, 8, 10], optionalGuitarTones: [] },
  "7b9": { type: "Dominant 7 Flat 9", displayName: "Dominant seventh flat nine", category: "altered", subcategory: "altered ninth", complexityRank: 3, intervals: [0, 4, 7, 10, 13], formula: "1 – 3 – 5 – ♭7 – ♭9", intervalLabels: ["Root", "Major third", "Perfect fifth", "Minor seventh", "Minor ninth"], aliases: ["dominant flat nine", "seventh flat nine"], symbolAliases: [], searchableTerms: ["altered", "lowered ninth"], requiredGuitarTones: [0, 4, 10, 13], optionalGuitarTones: [7] },
  "7#9": { type: "Dominant 7 Sharp 9", displayName: "Dominant seventh sharp nine", category: "altered", subcategory: "altered ninth", complexityRank: 4, intervals: [0, 4, 7, 10, 15], formula: "1 – 3 – 5 – ♭7 – ♯9", intervalLabels: ["Root", "Major third", "Perfect fifth", "Minor seventh", "Augmented ninth"], aliases: ["dominant sharp nine", "Hendrix chord"], symbolAliases: [], searchableTerms: ["altered", "raised ninth"], requiredGuitarTones: [0, 4, 10, 15], optionalGuitarTones: [7] }
};

const CHORD_DEFINITIONS = Object.entries(CHORD_DETAILS).map(([suffix, details]) => ({ suffix, ...details }));
const CHORD_FORMULAS = Object.fromEntries(CHORD_DEFINITIONS.map(definition => [definition.suffix, definition.formula]));
const CHORD_INTERVAL_LABELS = Object.fromEntries(CHORD_DEFINITIONS.map(definition => [definition.suffix, definition.intervalLabels]));
const CHORD_PICKER_CATEGORIES = CHORD_FAMILY_DEFINITIONS.map(family => ({
  id: family.id,
  name: family.name,
  suffixes: CHORD_DEFINITIONS
    .filter(definition => definition.category === family.id)
    .sort((left, right) => left.complexityRank - right.complexityRank)
    .map(definition => definition.suffix)
}));
const CHORD_SEARCH_ALIASES = Object.fromEntries(CHORD_DEFINITIONS.map(definition => [
  definition.suffix,
  [definition.displayName, definition.type, ...definition.aliases, ...definition.searchableTerms].join(" ").toLowerCase()
]));
const LIBRARY_QUALITY_NAMES = Object.fromEntries(CHORD_DEFINITIONS.map(definition => [definition.suffix, definition.displayName.toLowerCase()]));
const LIBRARY_FAMILIES = CHORD_FAMILY_DEFINITIONS.map(family => ({
  ...family,
  label: family.name,
  suffixes: CHORD_PICKER_CATEGORIES.find(category => category.id === family.id)?.suffixes ?? []
}));

const LIBRARY_DESCRIPTIONS = {
  "": "A major triad with a clear, stable sound.",
  m: "A minor triad with a darker, more reflective character.",
  7: "A major triad with a minor seventh, creating tension that often resolves to another chord.",
  maj7: "A major triad with a major seventh, often used for a softer, more spacious major sound.",
  m7: "A minor triad with a minor seventh, common in jazz, soul, funk, and pop.",
  m7b5: "A diminished triad with a minor seventh, often used as a leading or predominant harmony.",
  dim7: "A stack of minor thirds that creates a symmetrical, strongly directional seventh chord.",
  sus2: "The third is replaced by the second, producing an open, unresolved sound.",
  sus4: "The third is replaced by the fourth, creating suspension before a possible resolution.",
  "7sus4": "A dominant seventh chord whose third is replaced by the fourth.",
  dim: "Two stacked minor thirds create a tense, symmetrical triad.",
  aug: "A raised fifth gives this major-based triad an unsettled, expanding sound."
};

const LIBRARY_SIMPLIFICATIONS = {
  maj9: "maj7", m9: "m7", 9: "7", 11: "7", m11: "m7", 13: "7",
  m7b5: "dim", dim7: "dim",
  "7b5": "7", "7#5": "7", "7b9": "7", "7#9": "7", "7sus4": "7",
  add9: "", madd9: "m", add11: "", "6/9": "6"
};

const FINGERINGS = {
  right: { 3: [1, 3, 5], 4: [1, 2, 3, 5], 5: [1, 2, 3, 4, 5], 6: [1, 2, 3, 1, 2, 5] },
  left: { 3: [5, 3, 1], 4: [5, 3, 2, 1], 5: [5, 4, 3, 2, 1], 6: [5, 4, 3, 2, 1, 1] }
};

const ARPEGGIO_DELAYS = { slow: 0.5, medium: 0.3, fast: 0.15 };
const GUITAR_STRUM_DELAYS = { slow: 0.08, medium: 0.043, fast: 0.02 };
const GUITAR_OPEN_STRING_MIDI = [40, 45, 50, 55, 59, 64];

const GUITAR_STRING_NAMES = ["E", "A", "D", "G", "B", "E"];
const GUITAR_STRING_LABELS = ["low E", "A", "D", "G", "B", "high E"];
const GUITAR_FINGER_NAMES = { 1: "index", 2: "middle", 3: "ring", 4: "little" };
const FIXED_GUITAR_SHAPES = {
  C: {
    startingFret: 1,
    strings: [
      { state: "muted" }, { state: "fretted", fret: 3, finger: 3 },
      { state: "fretted", fret: 2, finger: 2 }, { state: "open" },
      { state: "fretted", fret: 1, finger: 1 }, { state: "open" }
    ],
    barre: null
  },
  D: {
    startingFret: 1,
    strings: [
      { state: "muted" }, { state: "muted" }, { state: "open" },
      { state: "fretted", fret: 2, finger: 1 }, { state: "fretted", fret: 3, finger: 3 },
      { state: "fretted", fret: 2, finger: 2 }
    ],
    barre: null
  },
  E: {
    startingFret: 1,
    strings: [
      { state: "open" }, { state: "fretted", fret: 2, finger: 2 },
      { state: "fretted", fret: 2, finger: 3 }, { state: "fretted", fret: 1, finger: 1 },
      { state: "open" }, { state: "open" }
    ],
    barre: null
  },
  F: {
    startingFret: 1,
    strings: [
      { state: "fretted", fret: 1, finger: 1 }, { state: "fretted", fret: 3, finger: 3 },
      { state: "fretted", fret: 3, finger: 4 }, { state: "fretted", fret: 2, finger: 2 },
      { state: "fretted", fret: 1, finger: 1 }, { state: "fretted", fret: 1, finger: 1 }
    ],
    barre: { fret: 1, fromString: 0, toString: 5, finger: 1 }
  },
  G: {
    startingFret: 1,
    strings: [
      { state: "fretted", fret: 3, finger: 2 }, { state: "fretted", fret: 2, finger: 1 },
      { state: "open" }, { state: "open" }, { state: "open" },
      { state: "fretted", fret: 3, finger: 3 }
    ],
    barre: null
  },
  A: {
    startingFret: 1,
    strings: [
      { state: "muted" }, { state: "open" }, { state: "fretted", fret: 2, finger: 1 },
      { state: "fretted", fret: 2, finger: 2 }, { state: "fretted", fret: 2, finger: 3 },
      { state: "open" }
    ],
    barre: null
  },
  B: {
    startingFret: 2,
    strings: [
      { state: "muted" }, { state: "fretted", fret: 2, finger: 1 },
      { state: "fretted", fret: 4, finger: 3 }, { state: "fretted", fret: 4, finger: 3 },
      { state: "fretted", fret: 4, finger: 3 }, { state: "fretted", fret: 2, finger: 1 }
    ],
    barre: { fret: 2, fromString: 1, toString: 5, finger: 1 }
  },
  Am: {
    startingFret: 1,
    strings: [
      { state: "muted" }, { state: "open" }, { state: "fretted", fret: 2, finger: 2 },
      { state: "fretted", fret: 2, finger: 3 }, { state: "fretted", fret: 1, finger: 1 },
      { state: "open" }
    ],
    barre: null
  },
  Bm: {
    startingFret: 2,
    strings: [
      { state: "muted" }, { state: "fretted", fret: 2, finger: 1 },
      { state: "fretted", fret: 4, finger: 3 }, { state: "fretted", fret: 4, finger: 4 },
      { state: "fretted", fret: 3, finger: 2 }, { state: "fretted", fret: 2, finger: 1 }
    ],
    barre: { fret: 2, fromString: 1, toString: 5, finger: 1 }
  },
  Dm: {
    startingFret: 1,
    strings: [
      { state: "muted" }, { state: "muted" }, { state: "open" },
      { state: "fretted", fret: 2, finger: 2 }, { state: "fretted", fret: 3, finger: 3 },
      { state: "fretted", fret: 1, finger: 1 }
    ],
    barre: null
  },
  Em: {
    startingFret: 1,
    strings: [
      { state: "open" }, { state: "fretted", fret: 2, finger: 2 },
      { state: "fretted", fret: 2, finger: 3 }, { state: "open" },
      { state: "open" }, { state: "open" }
    ],
    barre: null
  },
  C7: {
    startingFret: 1,
    strings: [
      { state: "muted" }, { state: "fretted", fret: 3, finger: 3 },
      { state: "fretted", fret: 2, finger: 2 }, { state: "fretted", fret: 3, finger: 4 },
      { state: "fretted", fret: 1, finger: 1 }, { state: "open" }
    ],
    barre: null
  },
  D7: {
    startingFret: 1,
    strings: [
      { state: "muted" }, { state: "muted" }, { state: "open" },
      { state: "fretted", fret: 2, finger: 2 }, { state: "fretted", fret: 1, finger: 1 },
      { state: "fretted", fret: 2, finger: 3 }
    ],
    barre: null
  },
  E7: {
    startingFret: 1,
    strings: [
      { state: "open" }, { state: "fretted", fret: 2, finger: 2 },
      { state: "open" }, { state: "fretted", fret: 1, finger: 1 },
      { state: "open" }, { state: "open" }
    ],
    barre: null
  },
  G7: {
    startingFret: 1,
    strings: [
      { state: "fretted", fret: 3, finger: 3 }, { state: "fretted", fret: 2, finger: 2 },
      { state: "open" }, { state: "open" }, { state: "open" },
      { state: "fretted", fret: 1, finger: 1 }
    ],
    barre: null
  },
  A7: {
    startingFret: 1,
    strings: [
      { state: "muted" }, { state: "open" }, { state: "fretted", fret: 2, finger: 2 },
      { state: "open" }, { state: "fretted", fret: 2, finger: 3 }, { state: "open" }
    ],
    barre: null
  },
  B7: {
    startingFret: 1,
    strings: [
      { state: "muted" }, { state: "fretted", fret: 2, finger: 2 },
      { state: "fretted", fret: 1, finger: 1 }, { state: "fretted", fret: 2, finger: 3 },
      { state: "open" }, { state: "fretted", fret: 2, finger: 4 }
    ],
    barre: null
  },
  Cmaj7: {
    startingFret: 1,
    strings: [
      { state: "muted" }, { state: "fretted", fret: 3, finger: 3 },
      { state: "fretted", fret: 2, finger: 2 }, { state: "open" },
      { state: "open" }, { state: "open" }
    ],
    barre: null
  },
  Dmaj7: {
    startingFret: 1,
    strings: [
      { state: "muted" }, { state: "muted" }, { state: "open" },
      { state: "fretted", fret: 2, finger: 1 }, { state: "fretted", fret: 2, finger: 1 },
      { state: "fretted", fret: 2, finger: 1 }
    ],
    barre: { fret: 2, fromString: 3, toString: 5, finger: 1 }
  },
  Bmaj7: {
    startingFret: 2,
    strings: [
      { state: "muted" }, { state: "fretted", fret: 2, finger: 1 },
      { state: "fretted", fret: 4, finger: 3 }, { state: "fretted", fret: 3, finger: 2 },
      { state: "fretted", fret: 4, finger: 4 }, { state: "fretted", fret: 2, finger: 1 }
    ],
    barre: { fret: 2, fromString: 1, toString: 5, finger: 1 }
  },
  Fmaj7: {
    startingFret: 1,
    strings: [
      { state: "muted" }, { state: "muted" }, { state: "fretted", fret: 3, finger: 3 },
      { state: "fretted", fret: 2, finger: 2 }, { state: "fretted", fret: 1, finger: 1 },
      { state: "open" }
    ],
    barre: null
  },
  Gmaj7: {
    startingFret: 1,
    strings: [
      { state: "fretted", fret: 3, finger: 3 }, { state: "fretted", fret: 2, finger: 2 },
      { state: "open" }, { state: "open" }, { state: "open" },
      { state: "fretted", fret: 2, finger: 1 }
    ],
    barre: null
  },
  Am7: {
    startingFret: 1,
    strings: [
      { state: "muted" }, { state: "open" }, { state: "fretted", fret: 2, finger: 2 },
      { state: "open" }, { state: "fretted", fret: 1, finger: 1 }, { state: "open" }
    ],
    barre: null
  },
  Bm7: {
    startingFret: 2,
    strings: [
      { state: "muted" }, { state: "fretted", fret: 2, finger: 1 },
      { state: "fretted", fret: 4, finger: 3 }, { state: "fretted", fret: 2, finger: 1 },
      { state: "fretted", fret: 3, finger: 2 }, { state: "fretted", fret: 2, finger: 1 }
    ],
    barre: { fret: 2, fromString: 1, toString: 5, finger: 1 }
  },
  Dm7: {
    startingFret: 1,
    strings: [
      { state: "muted" }, { state: "muted" }, { state: "open" },
      { state: "fretted", fret: 2, finger: 2 }, { state: "fretted", fret: 1, finger: 1 },
      { state: "fretted", fret: 1, finger: 1 }
    ],
    barre: { fret: 1, fromString: 4, toString: 5, finger: 1 }
  },
  Em7: {
    startingFret: 1,
    strings: [
      { state: "open" }, { state: "fretted", fret: 2, finger: 2 },
      { state: "open" }, { state: "open" }, { state: "open" }, { state: "open" }
    ],
    barre: null
  }
};

const GUITAR_VARIANT_OVERRIDES = {
  D: {
    defaultFingering: "Alternative",
    fingerings: [
      { name: "Standard", fingers: [null, null, null, 1, 3, 2], barre: null },
      { name: "Alternative", fingers: [null, null, null, 1, 2, 3], barre: null }
    ]
  }
};

// Verified shapes remain the first choice; generated shapes fill the rest of the shared chord catalog.
const GUITAR_CHORDS = Object.fromEntries(
  Object.entries(FIXED_GUITAR_SHAPES).map(([chordName, fixedShape]) => {
    const configuredVariants = GUITAR_VARIANT_OVERRIDES[chordName];
    const standardFingering = {
      name: "Standard",
      fingers: fixedShape.strings.map(string => string.finger ?? null),
      barre: fixedShape.barre
    };

    return [chordName, {
      shape: {
        startingFret: fixedShape.startingFret,
        strings: fixedShape.strings.map(string => (
          string.state === "fretted"
            ? { state: string.state, fret: string.fret }
            : { state: string.state }
        ))
      },
      fingerings: configuredVariants?.fingerings ?? [standardFingering],
      defaultFingering: configuredVariants?.defaultFingering ?? standardFingering.name
    }];
  })
);
const generatedGuitarChords = new Map();

function assignGeneratedGuitarFingering(strings) {
  const fingers = Array(6).fill(null);
  const frettedIndices = strings
    .map((string, index) => string.state === "fretted" ? index : -1)
    .filter(index => index !== -1);
  if (!frettedIndices.length) return null;
  const minimumFret = Math.min(...frettedIndices.map(index => strings[index].fret));
  const minimumFretStrings = frettedIndices.filter(index => strings[index].fret === minimumFret);
  let barre = null;
  if (minimumFretStrings.length >= 2) {
    const fromString = minimumFretStrings[0];
    const toString = minimumFretStrings[minimumFretStrings.length - 1];
    const canBarre = strings.slice(fromString, toString + 1).every(string => (
      string.state === "fretted" && string.fret >= minimumFret
    ));
    if (canBarre) {
      barre = { fret: minimumFret, fromString, toString, finger: 1 };
      minimumFretStrings.forEach(index => { fingers[index] = 1; });
    }
  }

  let nextFinger = barre ? 2 : 1;
  const remaining = frettedIndices
    .filter(index => fingers[index] === null)
    .sort((left, right) => strings[left].fret - strings[right].fret || left - right);
  for (const stringIndex of remaining) {
    if (nextFinger > 4) return null;
    fingers[stringIndex] = nextFinger;
    nextFinger += 1;
  }
  return { name: "Generated", fingers, barre };
}

function scoreGeneratedGuitarShape(model, strings, coveredPitchClasses, fingering, positionStart) {
  const sounding = strings.filter(string => string.state !== "muted");
  const fretted = strings.filter(string => string.state === "fretted");
  const frets = fretted.map(string => string.fret);
  const fretSpan = frets.length ? Math.max(...frets) - Math.min(...frets) : 0;
  const lowestStringIndex = strings.findIndex(string => string.state !== "muted");
  const lowest = strings[lowestStringIndex];
  const lowestPitchClass = (GUITAR_OPEN_STRING_MIDI[lowestStringIndex] + (lowest.state === "open" ? 0 : lowest.fret)) % 12;
  let missingPenalty = 0;
  model.pitchClasses.forEach((pitchClass, index) => {
    if (coveredPitchClasses.has(pitchClass)) return;
    const interval = model.intervals[index];
    const weight = interval === 0 ? 90
      : [3, 4, 5].includes(interval) ? 55
        : [10, 11].includes(interval) ? 42
          : interval === 7 ? 12 : 24;
    missingPenalty += weight;
  });
  const openCount = strings.filter(string => string.state === "open").length;
  const mutedInside = strings.slice(lowestStringIndex).filter(string => string.state === "muted").length;
  return missingPenalty
    + fretSpan * 4
    + Math.abs(sounding.length - 4) * 2.5
    + fretted.length * 0.7
    + mutedInside * 8
    + positionStart * 1.15
    + (lowestPitchClass === model.rootPitchClass ? -11 : 4)
    + (fingering.barre ? 2 : 0)
    - openCount * 1.2;
}

function generateGuitarChord(model) {
  if (!model) return null;
  const cacheKey = `${model.rootPitchClass}:${model.suffix}`;
  if (generatedGuitarChords.has(cacheKey)) return generatedGuitarChords.get(cacheKey);
  const targetPitchClasses = new Set(model.pitchClasses);
  let best = null;

  for (let positionStart = 1; positionStart <= 9; positionStart += 1) {
    const choicesByString = GUITAR_OPEN_STRING_MIDI.map((openMidi, stringIndex) => {
      const choices = [{ state: "muted" }];
      if (positionStart === 1 && targetPitchClasses.has(openMidi % 12)) choices.push({ state: "open" });
      const lastFret = positionStart + 4;
      for (let fret = positionStart; fret <= lastFret; fret += 1) {
        if (targetPitchClasses.has((openMidi + fret) % 12)) choices.push({ state: "fretted", fret });
      }
      return choices;
    });

    const strings = Array(6);
    const search = stringIndex => {
      if (stringIndex < 6) {
        choicesByString[stringIndex].forEach(choice => {
          strings[stringIndex] = choice;
          search(stringIndex + 1);
        });
        return;
      }

      const soundingIndices = strings
        .map((string, index) => string.state !== "muted" ? index : -1)
        .filter(index => index !== -1);
      if (soundingIndices.length < 3 || soundingIndices.length > 6) return;
      const frets = soundingIndices
        .map(index => strings[index].state === "fretted" ? strings[index].fret : 0)
        .filter(Boolean);
      if (frets.length && Math.max(...frets) - Math.min(...frets) > 4) return;
      const coveredPitchClasses = new Set(soundingIndices.map(index => (
        (GUITAR_OPEN_STRING_MIDI[index] + (strings[index].state === "open" ? 0 : strings[index].fret)) % 12
      )));
      if (!coveredPitchClasses.has(model.rootPitchClass) || coveredPitchClasses.size < 3) return;
      if (model.pitchClasses.length <= 4 && coveredPitchClasses.size < model.pitchClasses.length) return;
      const fingering = assignGeneratedGuitarFingering(strings);
      if (!fingering) return;
      const score = scoreGeneratedGuitarShape(model, strings, coveredPitchClasses, fingering, positionStart);
      if (!best || score < best.score) {
        const frettedValues = strings.filter(string => string.state === "fretted").map(string => string.fret);
        best = {
          score,
          chord: {
            shape: {
              startingFret: frettedValues.length && Math.min(...frettedValues) > 1 ? Math.min(...frettedValues) : 1,
              strings: strings.map(string => ({ ...string }))
            },
            fingerings: [fingering],
            defaultFingering: fingering.name,
            source: "generated"
          }
        };
      }
    };
    search(0);
  }

  const generated = best?.chord ?? null;
  generatedGuitarChords.set(cacheKey, generated);
  return generated;
}

function normalizeGuitarChordSymbol(chordName) {
  return parseChord(chordName, String(chordName).includes("b"))?.normalizedSymbol ?? null;
}

function getGuitarChordMatch(chordName) {
  const normalizedChord = normalizeGuitarChordSymbol(chordName);
  if (!normalizedChord) return null;
  if (GUITAR_CHORDS[normalizedChord]) {
    return { normalizedChord, lookupChord: normalizedChord, chord: GUITAR_CHORDS[normalizedChord], source: "verified" };
  }

  const model = parseChord(normalizedChord, normalizedChord.includes("b"));
  const generatedChord = generateGuitarChord(model);
  if (generatedChord) {
    return { normalizedChord, lookupChord: normalizedChord, chord: generatedChord, source: "generated" };
  }

  const match = normalizedChord.match(/^([A-G](?:#|b)?)(.*)$/);
  const [, root, suffix] = match;
  const pitch = NOTE_VALUES[root];
  const enharmonicRoots = new Set([SHARPS[pitch], FLATS[pitch]]);
  for (const enharmonicRoot of enharmonicRoots) {
    const lookupChord = `${enharmonicRoot}${suffix}`;
    if (GUITAR_CHORDS[lookupChord]) {
      return { normalizedChord, lookupChord, chord: GUITAR_CHORDS[lookupChord], source: "enharmonic" };
    }
  }
  return null;
}

function getSimplerGuitarChord(chordName) {
  const normalizedChord = normalizeGuitarChordSymbol(chordName);
  if (!normalizedChord) return null;
  const match = normalizedChord.match(/^([A-G](?:#|b)?)(.*)$/);
  const [, root, suffix] = match;
  const simplerSuffixes = {
    sus2: "", sus4: "", "7sus4": "7", m7: "m", maj7: "", 7: "",
    add9: "", madd9: "m", add11: "", 6: "", m6: "m", "6/9": "",
    9: "7", maj9: "maj7", m9: "m7", 11: "7", m11: "m7", 13: "7",
    dim: "m", aug: "", m7b5: "dim", dim7: "dim",
    "7b5": "7", "7#5": "7", "7b9": "7", "7#9": "7"
  };
  if (!(suffix in simplerSuffixes)) return null;
  const candidate = `${root}${simplerSuffixes[suffix]}`;
  return candidate !== normalizedChord && getGuitarChordMatch(candidate) ? candidate : null;
}

let semitones = 0;
let selectedHand = "right";
let currentVoicing = null;
let selectedChordName = "C";
let selectedUseFlats = false;
let activePage = "home";
let activeInstrumentView = "piano";
const selectedGuitarFingerings = new Map();
const chordPickerStates = new WeakMap();
const expandedChordCategories = new Set(["basic", "seventh"]);
let lastChordPickerTrigger = null;
let audioContext = null;
let activePlayback = null;
let resultBreakdownRenderTimer = null;
let progressionTempoRestartTimer = null;
let lastTransposition = null;
let resultCardMode = "sounding";
let explorerCapoContext = null;
const progressionPlaybackState = {
  tempo: 100,
  instrument: "piano",
  pattern: "chords",
  beatsPerChord: 4,
  source: "transposed",
  loop: false
};
const libraryDifficultyCache = new Map();
const libraryState = {
  initialized: false,
  search: "",
  rootPitchClass: 0,
  useFlats: false,
  selectedChord: "C",
  preview: "piano",
  routeSelected: false
};

try {
  const storedFingerings = JSON.parse(window.sessionStorage.getItem("chordshift-guitar-fingerings"));
  if (storedFingerings && typeof storedFingerings === "object") {
    Object.entries(storedFingerings).forEach(([chordName, fingeringName]) => {
      const chord = GUITAR_CHORDS[chordName];
      if (chord?.fingerings.some(fingering => fingering.name === fingeringName)) {
        selectedGuitarFingerings.set(chordName, fingeringName);
      }
    });
  }
} catch { /* use each chord's default fingering */ }

try {
  const storedCategories = JSON.parse(window.sessionStorage.getItem("chordshift-picker-categories"));
  if (Array.isArray(storedCategories)) {
    const knownCategories = new Set(CHORD_PICKER_CATEGORIES.map(category => category.id));
    expandedChordCategories.clear();
    storedCategories.forEach(categoryId => {
      if (knownCategories.has(categoryId)) expandedChordCategories.add(categoryId);
    });
  }
} catch { /* keep Basic and Seventh expanded */ }

function setSemitones(value) {
  if (Number(value) !== semitones) stopPlayback();
  semitones = Math.max(-12, Math.min(12, value));
  semitoneOutput.value = semitones > 0 ? `+${semitones}` : String(semitones);
  directionLabel.textContent = semitones === 0
    ? "No change"
    : `${Math.abs(semitones)} semitone${Math.abs(semitones) === 1 ? "" : "s"} ${semitones > 0 ? "up" : "down"}`;
}

const NOTE_LETTERS = ["C", "D", "E", "F", "G", "A", "B"];
const NATURAL_NOTE_VALUES = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const INTERVAL_DIATONIC_STEPS = {
  0: 0, 2: 1, 3: 2, 4: 2, 5: 3, 6: 4, 7: 4, 8: 4,
  9: 5, 10: 6, 11: 6, 13: 1, 14: 1, 15: 1, 17: 3, 21: 5
};

function spellChordNote(rootName, rootPitchClass, interval, diatonicStep = INTERVAL_DIATONIC_STEPS[interval]) {
  const rootLetterIndex = NOTE_LETTERS.indexOf(rootName[0]);
  if (rootLetterIndex === -1 || diatonicStep === undefined) {
    return SHARPS[(rootPitchClass + interval) % 12];
  }
  const letter = NOTE_LETTERS[(rootLetterIndex + diatonicStep) % NOTE_LETTERS.length];
  const desiredPitchClass = (rootPitchClass + interval) % 12;
  let accidentalDistance = desiredPitchClass - NATURAL_NOTE_VALUES[letter];
  if (accidentalDistance > 6) accidentalDistance -= 12;
  if (accidentalDistance < -6) accidentalDistance += 12;
  const accidental = accidentalDistance > 0
    ? "#".repeat(accidentalDistance)
    : "b".repeat(Math.abs(accidentalDistance));
  return `${letter}${accidental}`;
}

function parseChord(token, useFlats = String(token ?? "").includes("b")) {
  const originalSymbol = String(token ?? "").trim();
  const compact = originalSymbol.replace(/\s+/g, "");
  const match = compact.match(/^([A-Ga-g])([#b]?)(.*)$/);
  if (!match) return null;
  const rootName = match[1].toUpperCase() + match[2];
  if (NOTE_VALUES[rootName] === undefined) return null;
  const rawSuffix = match[3];
  const aliasMatch = Object.entries(CHORD_DETAILS).find(([, definition]) => definition.symbolAliases.includes(rawSuffix));
  const suffix = CHORD_DETAILS[rawSuffix] ? rawSuffix : aliasMatch?.[0];
  if (suffix === undefined || !CHORD_DETAILS[suffix]) return null;

  const details = CHORD_DETAILS[suffix];
  const rootPitchClass = NOTE_VALUES[rootName] % 12;
  const intervals = [...details.intervals];
  const pitchClasses = intervals.map(interval => (rootPitchClass + interval) % 12);
  const pianoPitches = intervals.map(interval => rootPitchClass + interval);
  const noteNames = intervals.map((interval, index) => (
    spellChordNote(rootName, rootPitchClass, interval, details.diatonicSteps?.[index])
  ));
  const normalizedSymbol = `${rootName}${suffix}`;
  return {
    originalSymbol,
    normalizedSymbol,
    root: rootName,
    rootName,
    rootPitchClass,
    suffix,
    displayName: details.displayName,
    category: details.category,
    subcategory: details.subcategory,
    complexityRank: details.complexityRank,
    aliases: [...details.aliases],
    searchableTerms: [...details.searchableTerms],
    requiredGuitarTones: [...details.requiredGuitarTones],
    optionalGuitarTones: [...details.optionalGuitarTones],
    quality: details.type,
    type: details.type,
    intervals,
    formula: CHORD_FORMULAS[suffix],
    intervalLabels: CHORD_INTERVAL_LABELS[suffix],
    pitchClasses,
    noteNames,
    pianoPitches,
    chordPitches: pianoPitches,
    chordNotes: noteNames
  };
}

function transposeChord(chord, amount, useFlats) {
  const index = (NOTE_VALUES[chord.root] + amount + 120) % 12;
  return `${(useFlats ? FLATS : SHARPS)[index]}${chord.suffix}`;
}

function getChordData(chordName, useFlats = chordName.includes("b")) {
  const chord = parseChord(chordName, useFlats);
  return chord ? { ...chord, chord } : null;
}

function getPreferredUseFlats() {
  const preference = getSelectedAudioValue(spellingInputs, "auto");
  if (preference === "flats") return true;
  if (preference === "sharps") return false;
  return selectedUseFlats;
}

function getChordCatalog(useFlats = getPreferredUseFlats()) {
  const roots = useFlats ? FLATS : SHARPS;
  const suffixes = Object.keys(CHORD_DETAILS);
  return roots.flatMap(root => suffixes.map(suffix => `${root}${suffix}`));
}

const PIANO_WHITE_PITCH_CLASSES = new Set([0, 2, 4, 5, 7, 9, 11]);
const PIANO_DISPLAY_MIN_PITCH = -3;
const PIANO_DISPLAY_MAX_PITCH = 35;

function isWhitePianoPitch(pitch) {
  return PIANO_WHITE_PITCH_CLASSES.has(((pitch % 12) + 12) % 12);
}

function getPianoDisplayRange(chordPitches, compact = false) {
  const playablePitches = chordPitches.filter(Number.isFinite);
  const pitches = playablePitches.length ? playablePitches : [0, 4, 7];
  const minPitch = Math.min(...pitches);
  const maxPitch = Math.max(...pitches);
  const chordSpan = maxPitch - minPitch;
  const targetSpan = compact
    ? (chordSpan <= 10 ? 12 : Math.min(23, chordSpan + 2))
    : (chordSpan <= 12 ? 15 : Math.min(24, chordSpan + 4));
  const chordCenter = (minPitch + maxPitch) / 2;
  const candidates = [];

  for (let candidateStart = PIANO_DISPLAY_MIN_PITCH; candidateStart <= minPitch; candidateStart += 1) {
    if (!isWhitePianoPitch(candidateStart)) continue;
    let candidateEnd = Math.max(maxPitch, candidateStart + targetSpan);
    while (candidateEnd <= PIANO_DISPLAY_MAX_PITCH && !isWhitePianoPitch(candidateEnd)) candidateEnd += 1;
    if (candidateEnd > PIANO_DISPLAY_MAX_PITCH) continue;
    const displayCenter = (candidateStart + candidateEnd) / 2;
    const spanPenalty = Math.abs((candidateEnd - candidateStart) - targetSpan) * 0.08;
    candidates.push({
      start: candidateStart,
      end: candidateEnd,
      score: Math.abs(displayCenter - chordCenter) + spanPenalty
    });
  }

  candidates.sort((left, right) => left.score - right.score || left.start - right.start);
  let { start, end } = candidates[0] ?? {
    start: PIANO_DISPLAY_MIN_PITCH,
    end: PIANO_DISPLAY_MAX_PITCH
  };

  const whitePitches = [];
  const blackPitches = [];
  for (let pitch = start; pitch <= end; pitch += 1) {
    (isWhitePianoPitch(pitch) ? whitePitches : blackPitches).push(pitch);
  }
  return { start, end, whitePitches, blackPitches };
}

function updatePianoDisplayRange(chordPitches) {
  const range = getPianoDisplayRange(chordPitches);
  const visibleWhites = new Set(range.whitePitches);
  const visibleBlacks = new Set(range.blackPitches);
  piano.style.setProperty("--white-key-count", String(range.whitePitches.length));
  piano.style.setProperty("--black-key-width", `${62 / range.whitePitches.length}%`);

  pianoKeys.forEach(key => {
    const pitch = Number(key.dataset.pitch);
    const isWhite = key.classList.contains("white-key");
    key.hidden = isWhite ? !visibleWhites.has(pitch) : !visibleBlacks.has(pitch);
    if (!isWhite && !key.hidden) {
      const precedingWhites = range.whitePitches.filter(whitePitch => whitePitch < pitch).length;
      key.style.left = `${(precedingWhites / range.whitePitches.length) * 100}%`;
    }
  });
}

function updatePianoFingering() {
  if (!currentVoicing) return;
  const { chordPitches, chordNotes } = currentVoicing;
  const fingering = FINGERINGS[selectedHand][chordPitches.length];
  updatePianoDisplayRange(chordPitches);

  pianoKeys.forEach(key => {
    const noteIndex = chordPitches.indexOf(Number(key.dataset.pitch));
    const isChordNote = noteIndex !== -1;
    const noteLabel = key.querySelector("span");
    key.classList.toggle("is-highlighted", isChordNote);
    key.classList.toggle("is-root-note", noteIndex === 0);
    if (noteLabel) noteLabel.textContent = isChordNote ? chordNotes[noteIndex] : "";
  });

  const handName = selectedHand === "right" ? "Right" : "Left";
  const suggestion = chordNotes
    .map((note, index) => `${note}(${fingering[index]})`)
    .join(" \u2013 ");
  setFingeringDescription(fingeringText, `${handName} hand:`, suggestion);
  piano.setAttribute("aria-label", `Piano notes. ${handName} hand fingering: ${suggestion}`);
}

function setHand(hand) {
  selectedHand = hand;
  handButtons.forEach(button => {
    const isSelected = button.dataset.hand === hand;
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
  updatePianoFingering();
}

function getSelectedAudioValue(inputs, fallback) {
  return inputs.find(input => input.checked)?.value ?? fallback;
}

function updateMainPlayButton() {
  const mode = getSelectedAudioValue(playbackModeInputs, "chord");
  const isPlaying = Boolean(activePlayback);
  playButtons.forEach(button => {
    const instrument = button.dataset.playInstrument ?? activeInstrumentView;
    const guitarShapeUnavailable = instrument === "guitar" && !getGuitarChordMatch(selectedChordName);
    const idleLabel = mode === "arpeggio"
      ? "\u25b6 Play Arpeggio"
      : instrument === "guitar" ? "\u25b6 Strum Chord" : "\u25b6 Play Chord";
    button.textContent = isPlaying ? "Playing\u2026" : idleLabel;
    button.disabled = isPlaying || guitarShapeUnavailable;
    button.setAttribute("aria-busy", String(isPlaying));
    button.setAttribute(
      "aria-label",
      isPlaying
        ? "Chord playback in progress"
        : guitarShapeUnavailable
          ? "Guitar playback is unavailable because this chord has no displayed guitar shape"
          : mode === "arpeggio"
            ? `Play the ${instrument} notes as an arpeggio`
            : instrument === "guitar"
              ? `Play ${selectedChordName} guitar voicing`
              : `Play ${selectedChordName} piano fingering`
    );
  });
}

function setPlaybackControlVisible(control, visible) {
  control.hidden = !visible;
  control.querySelectorAll("input").forEach(input => { input.disabled = !visible; });
}

function updatePlaybackControls() {
  const mode = getSelectedAudioValue(playbackModeInputs, "chord");
  const isPiano = activeInstrumentView === "piano";
  const isArpeggio = mode === "arpeggio";

  setPlaybackControlVisible(pianoArpeggioSpeedControl, isPiano && isArpeggio);
  setPlaybackControlVisible(guitarDirectionControl, !isPiano);
  setPlaybackControlVisible(guitarStrumSpeedControl, !isPiano && !isArpeggio);
  setPlaybackControlVisible(guitarArpeggioSpeedControl, !isPiano && isArpeggio);
  pianoSoundSettings.hidden = !isPiano;
  guitarSoundSettings.hidden = isPiano;
  pianoSoundSettings.querySelectorAll("input").forEach(input => { input.disabled = !isPiano; });
  guitarSoundSettings.querySelectorAll("input").forEach(input => { input.disabled = isPiano; });

  guitarDirectionLabel.textContent = isArpeggio ? "Picking order" : "Strum direction";
  guitarDirectionDown.textContent = isArpeggio ? "Low to High" : "Down";
  guitarDirectionUp.textContent = isArpeggio ? "High to Low" : "Up";
  updateMainPlayButton();
}

function setInstrumentView(view, { focus = false } = {}) {
  if (!["piano", "guitar"].includes(view)) view = "piano";
  const viewChanged = activeInstrumentView !== view;
  if (viewChanged) stopPlayback();
  activeInstrumentView = view;
  instrumentViewButtons.forEach(button => {
    const isSelected = button.dataset.instrumentView === view;
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-selected", String(isSelected));
    button.tabIndex = isSelected ? 0 : -1;
    if (focus && isSelected) button.focus();
  });
  pianoView.hidden = view !== "piano";
  guitarView.hidden = view !== "guitar";
  try { window.sessionStorage.setItem("chordshift-explorer-view", view); } catch { /* keep view in memory */ }
  updatePlaybackControls();
}

function openChordExplorer(options = activeInstrumentView) {
  const isContextualRequest = options && typeof options === "object";
  const view = isContextualRequest ? options.view ?? activeInstrumentView : options;
  explorerCapoContext = isContextualRequest && Number(options.capo) > 0
    ? {
        capo: Number(options.capo),
        playedShape: options.playedShape,
        soundingChord: options.chord
      }
    : null;
  if (isContextualRequest && options.chord) {
    showChordDetails(options.chord, Boolean(options.useFlats || options.chord.includes("b")));
  }
  setInstrumentView(view);
  navigateToPage("explorer");
}

function pitchToFrequency(pitch) {
  const midiNote = 60 + pitch;
  return midiToFrequency(midiNote);
}

function midiToFrequency(midiNote) {
  return 440 * (2 ** ((midiNote - 69) / 12));
}

function getPianoSustainDuration() {
  return (0.55 + (Number(pianoSustainInput.value) / 100) * 2.7) * 0.95;
}

function getGuitarDecayDuration(stringIndex) {
  const resonance = Number(guitarResonanceInput.value) / 100;
  const tone = getSelectedAudioValue(guitarToneInputs, "acoustic");
  const stringFactor = [1.18, 1.12, 1.04, 1, 0.9, 0.84][stringIndex];
  const toneFactor = tone === "mellow" ? 1.1 : tone === "bright" ? 0.88 : 1;
  return (0.9 + resonance * 3.3) * stringFactor * toneFactor;
}

function ensureAudioContext() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioContext) audioContext = new AudioContextClass();
  if (audioContext.state === "suspended") audioContext.resume();
  return audioContext;
}

function showAudioUnavailable() {
  playButtons.forEach(button => {
    button.textContent = "Audio unavailable";
    button.setAttribute("aria-label", "Audio playback is unavailable");
  });
  window.setTimeout(updateMainPlayButton, 1600);
}

function createPlayback(context, instrument, volume, voiceCount) {
  const masterGain = context.createGain();
  const playback = {
    context,
    instrument,
    masterGain,
    outputNodes: [masterGain],
    oscillators: [],
    sources: [],
    timers: []
  };
  const level = instrument === "piano"
    ? volume * 0.19 / Math.sqrt(Math.max(1, voiceCount))
    : volume * 0.7 / Math.sqrt(Math.max(1, voiceCount));
  masterGain.gain.setValueAtTime(0.0001, context.currentTime);
  masterGain.gain.linearRampToValueAtTime(level, context.currentTime + 0.015);

  if (instrument === "guitar") {
    const compressor = context.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-17, context.currentTime);
    compressor.knee.setValueAtTime(14, context.currentTime);
    compressor.ratio.setValueAtTime(4, context.currentTime);
    compressor.attack.setValueAtTime(0.003, context.currentTime);
    compressor.release.setValueAtTime(0.22, context.currentTime);
    masterGain.connect(compressor);
    compressor.connect(context.destination);
    playback.outputNodes.push(compressor);
  } else {
    masterGain.connect(context.destination);
  }

  activePlayback = playback;
  document.querySelectorAll(".play-chord-button").forEach(button => { button.disabled = true; });
  updateMainPlayButton();
  return playback;
}

function schedulePianoVoice(playback, pitch, startTime, duration) {
  const context = playback.context;
  const frequency = pitchToFrequency(pitch);
  const endTime = startTime + duration;
  const pitchPosition = Math.min(1, Math.max(0, pitch / 23));
  const tone = getSelectedAudioValue(pianoToneInputs, "soft");
  const envelope = context.createGain();
  const filter = context.createBiquadFilter();
  const peakLevel = 1 - pitchPosition * 0.14;
  const decayTime = startTime + Math.min(0.26, duration * 0.24);
  const fadeTime = startTime + duration * 0.67;

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(
    tone === "bright" ? 4700 - pitchPosition * 550 : 3100 - pitchPosition * 500,
    startTime
  );
  filter.Q.setValueAtTime(tone === "bright" ? 0.9 : 0.7, startTime);
  envelope.gain.setValueAtTime(0.0001, startTime);
  envelope.gain.linearRampToValueAtTime(peakLevel, startTime + 0.008);
  envelope.gain.exponentialRampToValueAtTime(peakLevel * 0.43, decayTime);
  envelope.gain.exponentialRampToValueAtTime(peakLevel * 0.14, fadeTime);
  envelope.gain.exponentialRampToValueAtTime(0.0001, endTime);
  envelope.connect(filter);
  filter.connect(playback.masterGain);

  const layers = [
    { type: "sine", multiple: 1, level: 1 - pitchPosition * 0.1 },
    { type: "sine", multiple: 2, level: (tone === "bright" ? 0.25 : 0.15) - pitchPosition * 0.05 },
    { type: "sine", multiple: 3, level: (tone === "bright" ? 0.09 : 0.035) - pitchPosition * 0.02 },
    { type: "triangle", multiple: 1, level: (tone === "bright" ? 0.06 : 0.11) - pitchPosition * 0.035 }
  ];
  let remainingLayers = layers.length;

  layers.forEach(layer => {
    const oscillator = context.createOscillator();
    const layerGain = context.createGain();
    oscillator.type = layer.type;
    oscillator.frequency.setValueAtTime(frequency * layer.multiple, startTime);
    layerGain.gain.setValueAtTime(layer.level, startTime);
    oscillator.connect(layerGain);
    layerGain.connect(envelope);
    oscillator.start(startTime);
    oscillator.stop(endTime + 0.08);
    oscillator.addEventListener("ended", () => {
      oscillator.disconnect();
      layerGain.disconnect();
      remainingLayers -= 1;
      if (remainingLayers === 0) {
        envelope.disconnect();
        filter.disconnect();
      }
    });
    playback.oscillators.push(oscillator);
  });
}

function createKarplusStrongBuffer(context, frequency, duration, stringIndex, tone) {
  const sampleRate = context.sampleRate;
  const sampleCount = Math.ceil((duration + 0.08) * sampleRate);
  const period = sampleRate / frequency;
  const seedLength = Math.ceil(period) + 2;
  const buffer = context.createBuffer(1, sampleCount, sampleRate);
  const data = buffer.getChannelData(0);
  const brightness = tone === "bright" ? 1 : tone === "mellow" ? 0.42 : 0.72;
  const stringBrightness = [0.45, 0.52, 0.66, 0.74, 0.88, 1][stringIndex];
  let previousNoise = 0;

  for (let index = 0; index < Math.min(seedLength, sampleCount); index += 1) {
    const noise = Math.random() * 2 - 1;
    const smoothedNoise = noise * brightness * stringBrightness + previousNoise * (1 - brightness * 0.72);
    data[index] = smoothedNoise * 0.62;
    previousNoise = smoothedNoise;
  }

  const cyclesInDecay = Math.max(1, frequency * duration);
  const cycleDamping = Math.pow(0.001, 1 / cyclesInDecay);
  for (let index = seedLength; index < sampleCount; index += 1) {
    const delayedPosition = index - period;
    const lowerIndex = Math.max(0, Math.floor(delayedPosition));
    const fraction = delayedPosition - lowerIndex;
    const upperIndex = Math.min(index - 1, lowerIndex + 1);
    const delayedSample = data[lowerIndex] * (1 - fraction) + data[upperIndex] * fraction;
    const previousLowerIndex = Math.max(0, lowerIndex - 1);
    const previousUpperIndex = Math.max(0, upperIndex - 1);
    const previousDelayedSample = data[previousLowerIndex] * (1 - fraction) + data[previousUpperIndex] * fraction;
    const smoothing = tone === "bright" ? 0.14 : tone === "mellow" ? 0.42 : 0.27;
    data[index] = (delayedSample * (1 - smoothing) + previousDelayedSample * smoothing) * cycleDamping;
  }
  return buffer;
}

function scheduleGuitarPickTransient(playback, startTime, stringIndex, tone) {
  const context = playback.context;
  const transientDuration = [0.014, 0.013, 0.012, 0.011, 0.009, 0.008][stringIndex];
  const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * transientDuration), context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let index = 0; index < data.length; index += 1) {
    const fade = 1 - index / data.length;
    data[index] = (Math.random() * 2 - 1) * fade;
  }

  const source = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const gain = context.createGain();
  const toneLevel = tone === "bright" ? 0.07 : tone === "mellow" ? 0.025 : 0.045;
  const stringAttack = [0.7, 0.76, 0.88, 0.94, 1.05, 1.12][stringIndex];
  source.buffer = buffer;
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(1500 + stringIndex * 250, startTime);
  filter.Q.setValueAtTime(0.7, startTime);
  gain.gain.setValueAtTime(toneLevel * stringAttack, startTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + transientDuration);
  source.connect(filter);
  filter.connect(gain);
  gain.connect(playback.masterGain);
  source.start(startTime);
  source.stop(startTime + transientDuration + 0.01);
  source.addEventListener("ended", () => {
    source.disconnect();
    filter.disconnect();
    gain.disconnect();
  });
  playback.sources.push(source);
}

function scheduleGuitarString(playback, voice, startTime, duration) {
  const context = playback.context;
  const tone = getSelectedAudioValue(guitarToneInputs, "acoustic");
  const frequency = midiToFrequency(voice.midi);
  const source = context.createBufferSource();
  const envelope = context.createGain();
  const highpass = context.createBiquadFilter();
  const lowMidBody = context.createBiquadFilter();
  const upperMidBody = context.createBiquadFilter();
  const rolloff = context.createBiquadFilter();
  const endTime = startTime + duration;

  source.buffer = createKarplusStrongBuffer(context, frequency, duration, voice.stringIndex, tone);
  envelope.gain.setValueAtTime(0.0001, startTime);
  envelope.gain.linearRampToValueAtTime(0.48, startTime + 0.003);
  envelope.gain.exponentialRampToValueAtTime(0.21, startTime + Math.min(0.18, duration * 0.18));
  envelope.gain.exponentialRampToValueAtTime(0.0001, endTime);
  highpass.type = "highpass";
  highpass.frequency.setValueAtTime(62, startTime);
  highpass.Q.setValueAtTime(0.5, startTime);
  lowMidBody.type = "peaking";
  lowMidBody.frequency.setValueAtTime(190, startTime);
  lowMidBody.Q.setValueAtTime(0.72, startTime);
  lowMidBody.gain.setValueAtTime(tone === "mellow" ? 3.2 : 2.1, startTime);
  upperMidBody.type = "peaking";
  upperMidBody.frequency.setValueAtTime(920, startTime);
  upperMidBody.Q.setValueAtTime(0.85, startTime);
  upperMidBody.gain.setValueAtTime(tone === "bright" ? 2.3 : 1.2, startTime);
  rolloff.type = "lowpass";
  rolloff.frequency.setValueAtTime(
    tone === "bright" ? 6100 : tone === "mellow" ? 3300 : 4600,
    startTime
  );
  rolloff.Q.setValueAtTime(0.55, startTime);

  source.connect(envelope);
  envelope.connect(highpass);
  highpass.connect(lowMidBody);
  lowMidBody.connect(upperMidBody);
  upperMidBody.connect(rolloff);
  rolloff.connect(playback.masterGain);
  source.start(startTime);
  source.stop(endTime + 0.08);
  source.addEventListener("ended", () => {
    source.disconnect();
    envelope.disconnect();
    highpass.disconnect();
    lowMidBody.disconnect();
    upperMidBody.disconnect();
    rolloff.disconnect();
  });
  playback.sources.push(source);
  scheduleGuitarPickTransient(playback, startTime, voice.stringIndex, tone);
}

function stopPlayback(playback = activePlayback) {
  if (progressionTempoRestartTimer !== null) {
    window.clearTimeout(progressionTempoRestartTimer);
    progressionTempoRestartTimer = null;
  }
  if (!playback) return;
  playback.timers.forEach(timer => window.clearTimeout(timer));
  pianoKeys.forEach(key => key.classList.remove("is-playing"));
  guitarDiagram.querySelectorAll(".is-playing").forEach(element => element.classList.remove("is-playing"));
  document.querySelectorAll(".result-voicing-card.is-playing").forEach(card => card.classList.remove("is-playing"));
  document.querySelectorAll(".playable-preview.is-playing, .playable-preview .is-playing, .piano.is-playing, .guitar-diagram.is-playing")
    .forEach(element => element.classList.remove("is-playing"));
  if (playback.isProgression) clearProgressionVisualState({ announce: true });
  const stopTime = playback.context.currentTime + 0.035;
  try {
    playback.masterGain.gain.cancelScheduledValues(playback.context.currentTime);
    playback.masterGain.gain.setTargetAtTime(0.0001, playback.context.currentTime, 0.012);
  } catch { /* playback may already be disconnected */ }

  if (activePlayback === playback) {
    activePlayback = null;
    document.querySelectorAll(".play-chord-button").forEach(button => { button.disabled = false; });
    updateMainPlayButton();
  }
  updateResultPlaybackControls();
  updateLibraryPlaybackControls();

  window.setTimeout(() => {
    playback.oscillators.forEach(oscillator => {
      try { oscillator.stop(stopTime); } catch { /* already stopped */ }
    });
    playback.sources.forEach(source => {
      try { source.stop(stopTime); } catch { /* already stopped */ }
    });
    playback.outputNodes.forEach(node => {
      try { node.disconnect(); } catch { /* already disconnected */ }
    });
  }, 45);
}

function scheduleKeyHighlight(playback, key, delay, duration) {
  if (!key) return;
  const startTimer = window.setTimeout(() => {
    if (activePlayback === playback) key.classList.add("is-playing");
  }, delay * 1000);
  const endTimer = window.setTimeout(() => {
    key.classList.remove("is-playing");
  }, (delay + duration) * 1000);
  playback.timers.push(startTimer, endTimer);
}

function scheduleGuitarHighlight(playback, stringIndex, delay, duration) {
  const selector = `[data-string-index="${stringIndex}"]`;
  const startTimer = window.setTimeout(() => {
    if (activePlayback !== playback) return;
    guitarDiagram.querySelectorAll(selector).forEach(element => element.classList.add("is-playing"));
  }, delay * 1000);
  const endTimer = window.setTimeout(() => {
    guitarDiagram.querySelectorAll(selector).forEach(element => element.classList.remove("is-playing"));
  }, (delay + duration) * 1000);
  playback.timers.push(startTimer, endTimer);
}

function finishPlaybackAfter(playback, totalDuration) {
  const finishTimer = window.setTimeout(() => {
    if (activePlayback === playback) stopPlayback(playback);
  }, totalDuration * 1000);
  playback.timers.push(finishTimer);
}

function markPlaybackTarget(target, playback) {
  if (!target || !playback) return playback;
  target.classList.add("is-playing");
  return playback;
}

function addPointerPlayback(element, play, ignoreSelector = ".is-playable, button, a, input, select, summary") {
  let pointerStart = null;
  let pointerMoved = false;
  element.classList.add("playable-preview");
  element.addEventListener("pointerdown", event => {
    if (!event.isPrimary) return;
    pointerStart = { x: event.clientX, y: event.clientY };
    pointerMoved = false;
  });
  element.addEventListener("pointermove", event => {
    if (!pointerStart) return;
    if (Math.hypot(event.clientX - pointerStart.x, event.clientY - pointerStart.y) > 8) pointerMoved = true;
  });
  element.addEventListener("pointercancel", () => {
    pointerStart = null;
    pointerMoved = true;
  });
  element.addEventListener("click", event => {
    const target = event.target instanceof Element ? event.target : null;
    const ignored = target?.closest(ignoreSelector);
    const shouldIgnore = ignored && ignored !== element;
    pointerStart = null;
    if (pointerMoved || shouldIgnore) {
      pointerMoved = false;
      return;
    }
    markPlaybackTarget(element, play());
  });
}

function playPianoNotes(pitches, keys, mode = "chord") {
  if (!pitches.length) return;
  stopPlayback();

  const context = ensureAudioContext();
  if (!context) {
    showAudioUnavailable();
    return;
  }

  const arpeggioSpeed = getSelectedAudioValue(pianoArpeggioSpeedInputs, "medium");
  const noteDuration = getPianoSustainDuration();
  const noteGap = mode === "arpeggio" && pitches.length > 1
    ? ARPEGGIO_DELAYS[arpeggioSpeed]
    : 0;
  const playback = createPlayback(context, "piano", Number(pianoVolumeInput.value) / 100, pitches.length);

  const audioStart = context.currentTime + 0.04;
  pitches.forEach((pitch, index) => {
    const delay = index * noteGap;
    schedulePianoVoice(playback, pitch, audioStart + delay, noteDuration);
    scheduleKeyHighlight(playback, keys[index], 0.04 + delay, noteDuration);
  });

  const totalDuration = 0.04 + (pitches.length - 1) * noteGap + noteDuration + 0.08;
  finishPlaybackAfter(playback, totalDuration);
  return playback;
}

function getGuitarVoicingForChord(chordName, capo = 0) {
  const chordMatch = getGuitarChordMatch(chordName);
  if (!chordMatch) return [];
  return chordMatch.chord.shape.strings.flatMap((string, stringIndex) => {
    if (string.state === "muted") return [];
    const fret = string.state === "open" ? 0 : string.fret;
    return [{
      stringIndex,
      fret,
      midi: GUITAR_OPEN_STRING_MIDI[stringIndex] + fret + capo
    }];
  });
}

function getCurrentGuitarVoicing() {
  const usesCapoContext = explorerCapoContext?.soundingChord === selectedChordName;
  return getGuitarVoicingForChord(
    usesCapoContext ? explorerCapoContext.playedShape : selectedChordName,
    usesCapoContext ? explorerCapoContext.capo : 0
  );
}

function orderGuitarVoices(voices, direction) {
  return direction === "up" ? [...voices].reverse() : [...voices];
}

function playGuitarVoices(voices, mode = "chord") {
  if (!voices.length) return;
  stopPlayback();
  const context = ensureAudioContext();
  if (!context) {
    showAudioUnavailable();
    return;
  }

  const direction = getSelectedAudioValue(guitarDirectionInputs, "down");
  const orderedVoices = orderGuitarVoices(voices, direction);
  const speed = mode === "arpeggio"
    ? getSelectedAudioValue(guitarArpeggioSpeedInputs, "medium")
    : getSelectedAudioValue(guitarStrumSpeedInputs, "medium");
  const noteGap = orderedVoices.length > 1
    ? mode === "arpeggio" ? ARPEGGIO_DELAYS[speed] : GUITAR_STRUM_DELAYS[speed]
    : 0;
  const playback = createPlayback(context, "guitar", Number(guitarVolumeInput.value) / 100, voices.length);
  const audioStart = context.currentTime + 0.04;
  let latestEnd = 0;

  orderedVoices.forEach((voice, index) => {
    const delay = index * noteGap;
    const duration = getGuitarDecayDuration(voice.stringIndex);
    scheduleGuitarString(playback, voice, audioStart + delay, duration);
    scheduleGuitarHighlight(playback, voice.stringIndex, 0.04 + delay, duration);
    latestEnd = Math.max(latestEnd, delay + duration);
  });
  finishPlaybackAfter(playback, 0.04 + latestEnd + 0.12);
  return playback;
}

function updateResultPlaybackControls() {
  const isPlaying = Boolean(activePlayback);
  document.querySelectorAll(".result-chord-play").forEach(button => {
    const isThisChord = activePlayback?.resultButton === button;
    button.disabled = isPlaying;
    button.textContent = isThisChord
      ? `Playing ${button.dataset.chord}\u2026`
      : `\u25b6 Play ${button.dataset.chord}`;
  });
  updateProgressionPlayerControls();
}

function playResultChordCard({ button, soundingChord, useFlats }) {
  const mode = getSelectedAudioValue(playbackModeInputs, "chord");
  const model = getChordData(soundingChord, useFlats);
  if (!model) return;
  const preview = button.closest(".result-voicing-card")?.querySelector(".mini-piano");
  const keys = model.chordPitches.map(pitch => (
    preview?.querySelector(`[data-pitch="${pitch}"]`)
      ?? Array.from(pianoKeys).find(key => Number(key.dataset.pitch) === pitch)
  ));
  const playback = playPianoNotes(model.chordPitches, keys, mode);
  if (!playback) return;
  markPlaybackTarget(preview, playback);
  playback.resultButton = button;
  playback.resultSymbol = soundingChord;
  updateResultPlaybackControls();
}

function clampProgressionTempo(value) {
  const numericValue = Number.parseInt(value, 10);
  return Math.max(40, Math.min(220, Number.isFinite(numericValue) ? numericValue : 100));
}

function getProgressionSymbols() {
  if (!lastTransposition) return [];
  if (progressionPlaybackState.source === "original") {
    return lastTransposition.originalChords.map(chord => transposeChord(chord, 0, lastTransposition.useFlats));
  }
  return [...lastTransposition.transposedChords];
}

function updateProgressionPatternAvailability() {
  const guitarSelected = progressionPlaybackState.instrument === "guitar";
  document.querySelectorAll('[data-progression-instrument="guitar"]').forEach(label => {
    label.hidden = !guitarSelected;
  });
  if (!guitarSelected && progressionPlaybackState.pattern === "strum") {
    progressionPlaybackState.pattern = "chords";
    progressionPatternInputs.forEach(input => { input.checked = input.value === "chords"; });
  }
}

function renderProgressionSequence() {
  progressionSequence.replaceChildren();
  const symbols = getProgressionSymbols();
  symbols.forEach((symbol, index) => {
    const chip = createResultElement("span", "progression-chord-chip", symbol);
    chip.dataset.progressionIndex = String(index);
    chip.setAttribute("aria-label", `Chord ${index + 1}: ${symbol}`);
    progressionSequence.append(chip);
  });
  updateProgressionPlayerControls();
}

function clearProgressionVisualState({ announce = false } = {}) {
  progressionSequence.querySelectorAll(".is-active").forEach(chip => {
    chip.classList.remove("is-active");
    chip.removeAttribute("aria-current");
  });
  document.querySelectorAll(".result-voicing-card.is-playing").forEach(card => card.classList.remove("is-playing"));
  progressionNowPlaying.textContent = "Ready";
  progressionChordPosition.textContent = "Chord \u2014";
  progressionBeatPosition.textContent = "Beat \u2014";
  progressionMeterFill.style.width = "0%";
  if (announce) progressionAnnouncement.textContent = "Progression playback stopped.";
}

function setProgressionVisual(playback, symbols, chordIndex, beatIndex = 0) {
  if (activePlayback !== playback) return;
  const symbol = symbols[chordIndex];
  progressionSequence.querySelectorAll(".progression-chord-chip").forEach((chip, index) => {
    const active = index === chordIndex;
    chip.classList.toggle("is-active", active);
    if (active) chip.setAttribute("aria-current", "true");
    else chip.removeAttribute("aria-current");
  });
  const cards = Array.from(resultVoicingsGrid.querySelectorAll(".result-voicing-card"));
  cards.forEach((card, index) => card.classList.toggle("is-playing", index === chordIndex));
  progressionNowPlaying.textContent = symbol;
  progressionChordPosition.textContent = `Chord ${chordIndex + 1} of ${symbols.length}`;
  progressionBeatPosition.textContent = `Beat ${beatIndex + 1} of ${progressionPlaybackState.beatsPerChord}`;
  const progress = ((chordIndex + (beatIndex + 1) / progressionPlaybackState.beatsPerChord) / symbols.length) * 100;
  progressionMeterFill.style.width = `${Math.min(100, progress)}%`;
  if (beatIndex === 0) progressionAnnouncement.textContent = `Now playing ${symbol}, chord ${chordIndex + 1} of ${symbols.length}.`;
}

function getPianoVoicingCandidates(chordName, useFlats) {
  const model = getChordData(chordName, useFlats);
  if (!model) return [];
  const base = [...model.chordPitches];
  const candidates = [];
  const seen = new Set();
  for (let inversion = 0; inversion < base.length; inversion += 1) {
    const inverted = base.slice(inversion).concat(base.slice(0, inversion).map(pitch => pitch + 12));
    for (let octaveShift = -24; octaveShift <= 12; octaveShift += 12) {
      const candidate = inverted.map(pitch => pitch + octaveShift);
      if (candidate[0] < -13 || candidate.at(-1) > 27) continue;
      const key = candidate.join(",");
      if (!seen.has(key)) {
        seen.add(key);
        candidates.push(candidate);
      }
    }
  }
  return candidates;
}

function scorePianoVoicing(candidate, previous) {
  const center = candidate.reduce((sum, pitch) => sum + pitch, 0) / candidate.length;
  const registerPenalty = Math.abs(center - 7) * 0.45
    + Math.max(0, -7 - candidate[0]) * 1.4
    + Math.max(0, candidate.at(-1) - 22) * 1.2;
  if (!previous?.length) return registerPenalty + Math.abs(candidate[0]) * 0.18;
  const voiceCount = Math.max(candidate.length, previous.length);
  let movement = 0;
  let maximumLeap = 0;
  for (let index = 0; index < voiceCount; index += 1) {
    const candidateIndex = Math.round(index * (candidate.length - 1) / Math.max(1, voiceCount - 1));
    const previousIndex = Math.round(index * (previous.length - 1) / Math.max(1, voiceCount - 1));
    const leap = Math.abs(candidate[candidateIndex] - previous[previousIndex]);
    movement += leap;
    maximumLeap = Math.max(maximumLeap, leap);
  }
  const bassMovement = Math.abs(candidate[0] - previous[0]);
  return movement + bassMovement * 0.55 + maximumLeap * 0.35 + registerPenalty;
}

function getPianoProgressionVoicings(symbols, useFlats) {
  const voicings = [];
  let previous = null;
  symbols.forEach(symbol => {
    const candidates = getPianoVoicingCandidates(symbol, useFlats);
    candidates.sort((left, right) => scorePianoVoicing(left, previous) - scorePianoVoicing(right, previous)
      || left[0] - right[0]
      || left.join(",").localeCompare(right.join(",")));
    const selected = candidates[0] ?? getChordData(symbol, useFlats)?.chordPitches ?? [];
    voicings.push(selected);
    previous = selected;
  });
  return voicings;
}

function scheduleProgressionVisuals(playback, symbols, cycleStart, chordDuration, beatDuration) {
  symbols.forEach((symbol, chordIndex) => {
    for (let beatIndex = 0; beatIndex < progressionPlaybackState.beatsPerChord; beatIndex += 1) {
      const visualTime = cycleStart + chordIndex * chordDuration + beatIndex * beatDuration;
      const delay = Math.max(0, visualTime - playback.context.currentTime);
      const timer = window.setTimeout(() => {
        setProgressionVisual(playback, symbols, chordIndex, beatIndex);
      }, delay * 1000);
      playback.timers.push(timer);
    }
  });
}

function scheduleProgressionCycle(playback, symbols, cycleStart) {
  const beatDuration = 60 / progressionPlaybackState.tempo;
  const chordDuration = beatDuration * progressionPlaybackState.beatsPerChord;
  const cycleDuration = chordDuration * symbols.length;
  const pianoVoicings = playback.instrument === "piano"
    ? getPianoProgressionVoicings(symbols, lastTransposition.useFlats)
    : [];
  const capoOption = progressionPlaybackState.source === "transposed" && resultCardMode === "capo"
    ? lastTransposition.capoRecommendation?.best
    : null;

  symbols.forEach((symbol, chordIndex) => {
    const chordStart = cycleStart + chordIndex * chordDuration;
    if (playback.instrument === "piano") {
      const voices = pianoVoicings[chordIndex];
      const arpeggio = progressionPlaybackState.pattern === "arpeggio";
      const noteGap = arpeggio && voices.length > 1
        ? Math.min(0.28, chordDuration / (voices.length + 1))
        : 0;
      voices.forEach((pitch, voiceIndex) => {
        const delay = voiceIndex * noteGap;
        const duration = Math.min(getPianoSustainDuration(), Math.max(0.35, chordDuration - delay - 0.04));
        schedulePianoVoice(playback, pitch, chordStart + delay, duration);
      });
      return;
    }

    const shape = capoOption?.shapes[chordIndex] ?? symbol;
    const capo = capoOption?.capo ?? 0;
    const voices = getGuitarVoicingForChord(shape, capo);
    const noteGap = progressionPlaybackState.pattern === "arpeggio"
      ? Math.min(0.3, chordDuration / Math.max(2, voices.length + 1))
      : progressionPlaybackState.pattern === "strum" ? 0.043 : 0.009;
    voices.forEach((voice, voiceIndex) => {
      const delay = voiceIndex * noteGap;
      const duration = Math.min(getGuitarDecayDuration(voice.stringIndex), Math.max(0.35, chordDuration - delay - 0.04));
      scheduleGuitarString(playback, voice, chordStart + delay, duration);
    });
  });

  scheduleProgressionVisuals(playback, symbols, cycleStart, chordDuration, beatDuration);
  const cycleEnd = cycleStart + cycleDuration;
  if (!progressionLoopInput.checked) {
    finishPlaybackAfter(playback, Math.max(0.05, cycleEnd - playback.context.currentTime + Math.min(0.55, chordDuration * 0.2)));
    return;
  }

  const lookAhead = Math.min(cycleDuration * 0.6, 1.5, Math.max(0.65, chordDuration));
  const loopTimer = window.setTimeout(() => {
    if (activePlayback !== playback) return;
    if (progressionLoopInput.checked) scheduleProgressionCycle(playback, symbols, cycleEnd);
    else finishPlaybackAfter(playback, Math.max(0.05, cycleEnd - playback.context.currentTime + 0.2));
  }, Math.max(0, cycleEnd - playback.context.currentTime - lookAhead) * 1000);
  playback.timers.push(loopTimer);
}

function updateProgressionPlayerControls() {
  const hasProgression = Boolean(lastTransposition?.transposedChords.length);
  const progressionActive = Boolean(activePlayback?.isProgression);
  playProgressionButton.disabled = !hasProgression || progressionActive;
  stopProgressionButton.disabled = !progressionActive;
  playProgressionButton.textContent = progressionActive ? "Playing\u2026" : "\u25b6 Play";
  updateProgressionPatternAvailability();
}

function playFullProgression() {
  const symbols = getProgressionSymbols();
  if (!symbols.length) {
    progressionAnnouncement.textContent = "Enter a valid chord progression to enable playback.";
    return;
  }
  stopPlayback();
  const context = ensureAudioContext();
  if (!context) {
    showAudioUnavailable();
    return;
  }

  progressionPlaybackState.tempo = clampProgressionTempo(progressionTempoInput.value);
  progressionPlaybackState.instrument = getSelectedAudioValue(progressionInstrumentInputs, "piano");
  progressionPlaybackState.pattern = getSelectedAudioValue(progressionPatternInputs, "chords");
  progressionPlaybackState.beatsPerChord = Number(getSelectedAudioValue(progressionBeatsInputs, "4"));
  progressionPlaybackState.source = getSelectedAudioValue(progressionSourceInputs, "transposed");
  progressionPlaybackState.loop = progressionLoopInput.checked;
  const maxVoices = progressionPlaybackState.instrument === "piano"
    ? Math.max(...symbols.map(chord => getChordData(chord, lastTransposition.useFlats)?.chordPitches.length ?? 1))
    : 6;
  const volume = progressionPlaybackState.instrument === "piano"
    ? Number(pianoVolumeInput.value) / 100
    : Number(guitarVolumeInput.value) / 100;
  const playback = createPlayback(context, progressionPlaybackState.instrument, volume, maxVoices);
  playback.isProgression = true;
  progressionAnnouncement.textContent = `Progression playback started with ${symbols.length} chords.`;
  updateResultPlaybackControls();
  scheduleProgressionCycle(playback, symbols, context.currentTime + 0.06);
}

function playPianoChord() {
  const keys = currentVoicing.chordPitches.map(pitch => (
    Array.from(pianoKeys).find(key => Number(key.dataset.pitch) === pitch)
  ));
  const mode = getSelectedAudioValue(playbackModeInputs, "chord");
  const playback = playPianoNotes(currentVoicing.chordPitches, keys, mode);
  markPlaybackTarget(piano, playback);
  return playback;
}

function playGuitarChord() {
  const mode = getSelectedAudioValue(playbackModeInputs, "chord");
  const playback = playGuitarVoices(getCurrentGuitarVoicing(), mode);
  markPlaybackTarget(guitarDiagram, playback);
  return playback;
}

function playCurrentChord() {
  if (!currentVoicing) return;
  if (activeInstrumentView === "guitar") return playGuitarChord();
  return playPianoChord();
}

function playPianoKey(key) {
  return playPianoNotes([Number(key.dataset.pitch)], [key]);
}

function playGuitarStringIndex(stringIndex) {
  const voice = getCurrentGuitarVoicing().find(item => item.stringIndex === stringIndex);
  if (voice) return playGuitarVoices([voice]);
}

function createGuitarElement(className, text = "") {
  const element = document.createElement("div");
  element.className = className;
  element.textContent = text;
  return element;
}

function getSelectedGuitarFingering(chordName, chord) {
  const rememberedName = selectedGuitarFingerings.get(chordName);
  return chord.fingerings.find(fingering => fingering.name === rememberedName)
    ?? chord.fingerings.find(fingering => fingering.name === chord.defaultFingering)
    ?? chord.fingerings[0];
}

function applyGuitarFingering(chordName, chord, fingering) {
  selectedGuitarFingerings.set(chordName, fingering.name);
  try {
    window.sessionStorage.setItem(
      "chordshift-guitar-fingerings",
      JSON.stringify(Object.fromEntries(selectedGuitarFingerings))
    );
  } catch { /* keep the selection in memory */ }

  guitarFingeringOptions.querySelectorAll(".guitar-fingering-button").forEach(button => {
    const isSelected = button.dataset.fingering === fingering.name;
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });

  guitarDiagram.querySelectorAll(".fret-note").forEach(note => {
    const stringIndex = Number(note.dataset.stringIndex);
    const finger = fingering.fingers[stringIndex];
    note.textContent = String(finger);
    note.setAttribute(
      "aria-label",
      `${GUITAR_STRING_LABELS[stringIndex]} string, fret ${chord.shape.strings[stringIndex].fret}, finger ${finger}`
    );
  });

  const fretboard = guitarDiagram.querySelector(".fretboard");
  fretboard.querySelector(".guitar-barre")?.remove();
  if (fingering.barre) {
    const barre = createGuitarElement("guitar-barre");
    const barreRow = fingering.barre.fret - chord.shape.startingFret + 0.5;
    barre.style.top = `${barreRow * 20}%`;
    barre.style.left = `${fingering.barre.fromString * 20}%`;
    barre.style.width = `${(fingering.barre.toString - fingering.barre.fromString) * 20}%`;
    barre.setAttribute("aria-label", `Finger ${fingering.barre.finger} barre at fret ${fingering.barre.fret}`);
    fretboard.append(barre);
  }

  guitarFingeringName.textContent = `${fingering.name} fingering`;
  guitarFingeringList.replaceChildren();
  chord.shape.strings.forEach((string, index) => {
    if (string.state !== "fretted") return;
    const finger = fingering.fingers[index];
    const item = document.createElement("li");
    item.textContent = `${GUITAR_STRING_LABELS[index]} string, fret ${string.fret} \u2014 finger ${finger}, ${GUITAR_FINGER_NAMES[finger]}`;
    guitarFingeringList.append(item);
  });

  guitarDiagram.setAttribute(
    "aria-label",
    `${chordName} guitar chord diagram, ${fingering.name} fingering, in low E, A, D, G, B, high E string order`
  );
}

function renderGuitarFingeringSelector(chordName, chord, selectedFingering) {
  guitarFingeringOptions.replaceChildren();
  guitarFingeringControl.hidden = chord.fingerings.length <= 1;

  chord.fingerings.forEach(fingering => {
    const button = document.createElement("button");
    const isSelected = fingering.name === selectedFingering.name;
    button.type = "button";
    button.className = `guitar-fingering-button${isSelected ? " is-selected" : ""}`;
    button.dataset.fingering = fingering.name;
    button.textContent = fingering.name;
    button.setAttribute("aria-pressed", String(isSelected));
    button.addEventListener("click", () => {
      stopPlayback();
      applyGuitarFingering(chordName, chord, fingering);
    });
    guitarFingeringOptions.append(button);
  });
}

function makeGuitarPositionPlayable(element, stringIndex, label) {
  element.classList.add("is-playable");
  element.dataset.stringIndex = String(stringIndex);
  element.tabIndex = 0;
  element.setAttribute("role", "button");
  element.setAttribute("aria-label", label);
  element.addEventListener("click", event => {
    event.stopPropagation();
    playGuitarStringIndex(stringIndex);
  });
  element.addEventListener("keydown", event => {
    if (event.key !== "Enter" && event.code !== "Space") return;
    event.preventDefault();
    event.stopPropagation();
    playGuitarStringIndex(stringIndex);
  });
}

function renderGuitarChord(chordName) {
  const capoContext = explorerCapoContext?.soundingChord === chordName ? explorerCapoContext : null;
  const diagramChordName = capoContext?.playedShape ?? chordName;
  const chordMatch = getGuitarChordMatch(diagramChordName);
  const chord = chordMatch?.chord;
  guitarChordName.textContent = capoContext
    ? `${diagramChordName} shape · Capo ${capoContext.capo} · sounds as ${chordName}`
    : chordName;
  guitarDiagram.replaceChildren();

  if (!chord) {
    const chordData = getChordData(chordName, selectedUseFlats);
    const simplerChord = getSimplerGuitarChord(chordName);
    guitarDiagram.hidden = true;
    guitarUnavailable.hidden = false;
    guitarUnavailableNotes.textContent = chordData?.chordNotes.join(" · ") ?? chordName;
    guitarFingeringControl.hidden = true;
    guitarFingeringOptions.replaceChildren();
    guitarFingeringDescription.hidden = true;
    guitarLegend.hidden = true;
    guitarInformation.hidden = true;
    missingSimplerChordButton.hidden = !simplerChord;
    missingSimplerChordButton.dataset.chord = simplerChord ?? "";
    missingSimplerChordButton.textContent = simplerChord ? `Try ${simplerChord}` : "";
    return;
  }

  const { shape } = chord;
  const selectedFingering = getSelectedGuitarFingering(diagramChordName, chord);
  guitarDiagram.hidden = false;
  guitarUnavailable.hidden = true;
  guitarFingeringDescription.hidden = false;
  guitarLegend.hidden = false;
  guitarInformation.hidden = false;
  missingSimplerChordButton.hidden = true;

  const guitarShape = createGuitarElement("guitar-shape");
  const markers = createGuitarElement("string-markers");
  shape.strings.forEach((string, index) => {
    const marker = createGuitarElement(
      "string-marker",
      string.state === "open" ? "O" : string.state === "muted" ? "X" : ""
    );
    marker.style.left = `${index * 20}%`;
    if (string.state === "open") {
      makeGuitarPositionPlayable(marker, index, `Play open ${GUITAR_STRING_LABELS[index]} string`);
    }
    markers.append(marker);
  });

  const fretboard = createGuitarElement("fretboard");
  if (shape.startingFret === 1) fretboard.classList.add("has-nut");

  GUITAR_STRING_NAMES.forEach((name, index) => {
    const guitarString = createGuitarElement("guitar-string");
    guitarString.style.left = `${index * 20}%`;
    fretboard.append(guitarString);
  });

  for (let fret = 1; fret <= 5; fret += 1) {
    const fretLine = createGuitarElement("fret-line");
    fretLine.style.top = `${fret * 20}%`;
    fretboard.append(fretLine);
  }

  if (shape.startingFret > 1) {
    fretboard.append(createGuitarElement("start-fret", `${shape.startingFret}fr`));
  }

  if (capoContext) {
    const capoBar = createGuitarElement("guitar-capo", `CAPO ${capoContext.capo}`);
    capoBar.setAttribute("aria-label", `Capo across all six strings at fret ${capoContext.capo}`);
    fretboard.append(capoBar);
  }

  shape.strings.forEach((string, index) => {
    if (string.state !== "fretted") return;
    const note = createGuitarElement("fret-note");
    const fretRow = string.fret - shape.startingFret + 0.5;
    note.style.left = `${index * 20}%`;
    note.style.top = `${fretRow * 20}%`;
    makeGuitarPositionPlayable(
      note,
      index,
      `Play ${GUITAR_STRING_LABELS[index]} string at fret ${string.fret}`
    );
    fretboard.append(note);
  });

  const stringNames = createGuitarElement("string-names");
  GUITAR_STRING_NAMES.forEach((name, index) => {
    const label = createGuitarElement("string-name", name);
    label.style.left = `${index * 20}%`;
    stringNames.append(label);
  });

  guitarShape.append(markers, fretboard, stringNames);
  guitarDiagram.append(guitarShape);
  renderGuitarFingeringSelector(diagramChordName, chord, selectedFingering);
  applyGuitarFingering(diagramChordName, chord, selectedFingering);
}

function getPreferredChordName(chordName, useFlats) {
  const chord = parseChord(chordName);
  if (!chord) return "C";
  return `${(useFlats ? FLATS : SHARPS)[NOTE_VALUES[chord.root]]}${chord.suffix}`;
}

function getChordLongName(chordName, useFlats) {
  const chordData = getChordData(chordName, useFlats);
  return chordData ? `${chordData.chord.root} ${chordData.type.toLowerCase()}` : chordName;
}

function rememberExpandedCategories() {
  try {
    window.sessionStorage.setItem(
      "chordshift-picker-categories",
      JSON.stringify(Array.from(expandedChordCategories))
    );
  } catch { /* keep category state in memory */ }
}

function createPickerAction(label, className, action) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.textContent = label;
  button.addEventListener("click", action);
  return button;
}

function createPickerState(selectedChord, useFlats, availableChords) {
  const preferredChord = getPreferredChordName(selectedChord, useFlats);
  const selectedValue = availableChords.includes(preferredChord) ? preferredChord : availableChords[0];
  const parsedChord = parseChord(selectedValue);
  return {
    selectedRoot: parsedChord.root,
    selectedSuffix: parsedChord.suffix,
    selectedChord: selectedValue,
    search: ""
  };
}

function renderPickerSummary(container, state, options) {
  const chordData = getChordData(state.selectedChord, options.useFlats);
  const summary = document.createElement("article");
  const copy = document.createElement("div");
  const eyebrow = document.createElement("p");
  const longName = document.createElement("h3");
  const symbol = document.createElement("strong");
  const notes = document.createElement("p");
  const actions = document.createElement("div");

  summary.className = "picker-summary";
  summary.setAttribute("aria-live", "polite");
  copy.className = "picker-summary-copy";
  eyebrow.className = "detail-label";
  eyebrow.textContent = "SELECTED CHORD";
  longName.textContent = getChordLongName(state.selectedChord, options.useFlats);
  symbol.className = "picker-symbol";
  symbol.textContent = state.selectedChord;
  notes.className = "picker-notes";
  notes.textContent = `Notes: ${chordData.chordNotes.join(" · ")}`;
  actions.className = "picker-summary-actions";

  if (options.context === "modal") {
    actions.append(createPickerAction("Select", "primary picker-select-action", () => {
      options.onSelect(state.selectedChord, options.useFlats);
    }));
  } else {
    actions.append(
      createPickerAction("▶ Play", "play-chord-button ghost", () => {
        showChordDetails(state.selectedChord, options.useFlats);
        playCurrentChord();
      }),
      createPickerAction("Open in Chord Explorer", "secondary", () => {
        showChordDetails(state.selectedChord, options.useFlats);
        openChordExplorer();
      })
    );
  }

  copy.append(eyebrow, longName, symbol, notes);
  summary.append(copy, actions);
  container.append(summary);
}

function getMatchingChords(query, availableChords, useFlats) {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) return [];
  const exactRoot = [...SHARPS, ...FLATS].find(root => root.toLowerCase() === normalizedQuery);
  const minorRootMatch = normalizedQuery.match(/^([a-g])([#b]?)m$/);
  const minorRoot = minorRootMatch
    ? `${minorRootMatch[1].toUpperCase()}${minorRootMatch[2]}`
    : null;
  return availableChords.filter(chordName => {
    const chord = parseChord(chordName);
    const chordData = getChordData(chordName, useFlats);
    if (exactRoot) return NOTE_VALUES[chord.root] === NOTE_VALUES[exactRoot];
    if (minorRoot && NOTE_VALUES[minorRoot] !== undefined) {
      return NOTE_VALUES[chord.root] === NOTE_VALUES[minorRoot]
        && chord.suffix.startsWith("m")
        && !chord.suffix.startsWith("maj");
    }
    const searchableText = [
      chordName,
      chord.root,
      chordData.type,
      CHORD_SEARCH_ALIASES[chord.suffix]
    ].join(" ").toLowerCase();
    return searchableText.includes(normalizedQuery);
  });
}

function buildPickerChordSymbol(selectedRoot, selectedSuffix, availableChords) {
  const resultingChord = `${selectedRoot}${selectedSuffix}`;
  const parsedChord = parseChord(resultingChord);
  if (!parsedChord) return null;
  const normalizedChord = `${parsedChord.root}${parsedChord.suffix}`;
  return availableChords.includes(normalizedChord) ? normalizedChord : null;
}

function selectPickerVariation(container, state, options, selectedSuffix) {
  const resultingChord = buildPickerChordSymbol(
    state.selectedRoot,
    selectedSuffix,
    options.availableChords
  );
  if (!resultingChord) return false;

  const previousSuffix = state.selectedSuffix;
  const previousChord = state.selectedChord;
  state.selectedSuffix = selectedSuffix;
  state.selectedChord = resultingChord;
  if (options.commitOnVariation && options.onSelect(resultingChord, options.useFlats) === false) {
    state.selectedSuffix = previousSuffix;
    state.selectedChord = previousChord;
    return false;
  }
  drawChordPicker(container, state, options);
  return true;
}

function renderPickerSearchResults(container, state, options) {
  const results = getMatchingChords(state.search, options.availableChords, options.useFlats);
  const region = document.createElement("section");
  const heading = document.createElement("h3");
  const grid = document.createElement("div");
  region.className = "picker-search-results";
  heading.textContent = "Search results";
  grid.className = "variation-grid";

  results.forEach(chordName => {
    const chordData = getChordData(chordName, options.useFlats);
    const button = document.createElement("button");
    const symbol = document.createElement("strong");
    const type = document.createElement("span");
    const chord = parseChord(chordName);
    const isSelected = chordName === state.selectedChord;
    button.type = "button";
    button.className = `variation-button${isSelected ? " is-selected" : ""}`;
    button.setAttribute("aria-pressed", String(isSelected));
    symbol.textContent = chordName;
    type.textContent = chordData.type;
    button.append(symbol, type);
    button.addEventListener("click", () => {
      state.selectedRoot = chord.root;
      selectPickerVariation(container, state, options, chord.suffix);
    });
    grid.append(button);
  });

  region.append(heading);
  if (results.length) region.append(grid);
  else {
    const empty = document.createElement("p");
    empty.className = "picker-empty";
    empty.textContent = "No supported chords match that search.";
    region.append(empty);
  }
  container.append(region);
}

function renderPickerHierarchy(container, state, options) {
  const roots = options.useFlats ? FLATS : SHARPS;
  const rootSection = document.createElement("section");
  const rootHeading = document.createElement("h3");
  const rootGrid = document.createElement("div");
  rootSection.className = "picker-root-section";
  rootHeading.textContent = "Choose a root note";
  rootGrid.className = "root-note-grid";

  roots.forEach(root => {
    const button = document.createElement("button");
    const isSelected = NOTE_VALUES[root] === NOTE_VALUES[state.selectedRoot];
    button.type = "button";
    button.className = `root-note-button${isSelected ? " is-selected" : ""}`;
    button.textContent = root;
    button.setAttribute("aria-pressed", String(isSelected));
    button.addEventListener("click", () => {
      state.selectedRoot = root;
      state.selectedChord = buildPickerChordSymbol(
        state.selectedRoot,
        state.selectedSuffix,
        options.availableChords
      ) ?? buildPickerChordSymbol(state.selectedRoot, "", options.availableChords);
      if (state.selectedChord) state.selectedSuffix = parseChord(state.selectedChord).suffix;
      drawChordPicker(container, state, options);
    });
    rootGrid.append(button);
  });
  rootSection.append(rootHeading, rootGrid);
  container.append(rootSection);

  const variationSection = document.createElement("section");
  const variationHeading = document.createElement("h3");
  variationSection.className = "picker-variation-section";
  variationHeading.textContent = "Choose a chord type";
  variationSection.append(variationHeading);

  CHORD_PICKER_CATEGORIES.forEach(category => {
    const supportedSuffixes = category.suffixes.filter(suffix => (
      CHORD_DETAILS[suffix]
        && buildPickerChordSymbol(state.selectedRoot, suffix, options.availableChords)
    ));
    if (!supportedSuffixes.length) return;

    const categoryCard = document.createElement("section");
    const toggle = document.createElement("button");
    const title = document.createElement("span");
    const count = document.createElement("span");
    const grid = document.createElement("div");
    const isExpanded = expandedChordCategories.has(category.id);
    categoryCard.className = "variation-category";
    toggle.type = "button";
    toggle.className = "category-toggle";
    toggle.setAttribute("aria-expanded", String(isExpanded));
    toggle.setAttribute("aria-controls", `${options.context}-${category.id}-variations`);
    title.textContent = `${isExpanded ? "▼" : "▶"} ${category.name}`;
    count.textContent = `${supportedSuffixes.length} chord${supportedSuffixes.length === 1 ? "" : "s"}`;
    grid.className = "variation-grid";
    grid.id = `${options.context}-${category.id}-variations`;
    grid.hidden = !isExpanded;

    toggle.addEventListener("click", () => {
      if (isExpanded) expandedChordCategories.delete(category.id);
      else expandedChordCategories.add(category.id);
      rememberExpandedCategories();
      drawChordPicker(container, state, options);
    });

    supportedSuffixes.forEach(suffix => {
      const chordName = buildPickerChordSymbol(state.selectedRoot, suffix, options.availableChords);
      const button = document.createElement("button");
      const symbol = document.createElement("strong");
      const type = document.createElement("span");
      const isSelected = chordName === state.selectedChord;
      button.type = "button";
      button.className = `variation-button${isSelected ? " is-selected" : ""}`;
      button.setAttribute("aria-pressed", String(isSelected));
      symbol.textContent = chordName;
      type.textContent = CHORD_DETAILS[suffix].type;
      button.dataset.suffix = suffix;
      button.append(symbol, type);
      button.addEventListener("click", () => {
        selectPickerVariation(container, state, options, button.dataset.suffix);
      });
      grid.append(button);
    });

    toggle.append(title, count);
    categoryCard.append(toggle, grid);
    variationSection.append(categoryCard);
  });
  container.append(variationSection);
}

function drawChordPicker(container, state, options, focusSearch = false) {
  container.replaceChildren();
  container.className = `chord-picker chord-picker-${options.context}`;
  renderPickerSummary(container, state, options);

  const searchField = document.createElement("div");
  const searchLabel = document.createElement("label");
  const searchInput = document.createElement("input");
  const searchId = `${options.context}-chord-search`;
  searchField.className = "picker-search";
  searchLabel.htmlFor = searchId;
  searchLabel.textContent = "Search chords";
  searchInput.id = searchId;
  searchInput.type = "search";
  searchInput.placeholder = "Try Am7 or minor seventh";
  searchInput.autocomplete = "off";
  searchInput.value = state.search;
  searchInput.addEventListener("input", () => {
    state.search = searchInput.value;
    drawChordPicker(container, state, options, true);
  });
  searchField.append(searchLabel, searchInput);
  container.append(searchField);

  if (state.search.trim()) renderPickerSearchResults(container, state, options);
  else renderPickerHierarchy(container, state, options);

  if (focusSearch) {
    const refreshedSearch = container.querySelector(`#${searchId}`);
    refreshedSearch.focus();
    refreshedSearch.setSelectionRange(refreshedSearch.value.length, refreshedSearch.value.length);
  }
}

function renderChordPicker(container, options) {
  const availableChords = options.availableChords ?? getChordCatalog(options.useFlats);
  const pickerOptions = { ...options, availableChords };
  const state = options.reset || !chordPickerStates.has(container)
    ? createPickerState(options.selectedChord, options.useFlats, availableChords)
    : chordPickerStates.get(container);
  chordPickerStates.set(container, state);
  drawChordPicker(container, state, pickerOptions);
}

function renderPianoEducation(chordName, chordData) {
  pianoAboutTitle.textContent = `About ${chordName}`;
  pianoAboutList.replaceChildren();
  chordData.intervalLabels.forEach((label, index) => {
    const row = document.createElement("div");
    row.className = "theory-item";
    const term = document.createElement("dt");
    const description = document.createElement("dd");
    term.textContent = label;
    description.textContent = chordData.chordNotes[index];
    row.append(term, description);
    pianoAboutList.append(row);
  });
}

function formatStringList(strings) {
  if (strings.length <= 1) return strings[0] ?? "";
  return `${strings.slice(0, -1).join(", ")} and ${strings.at(-1)}`;
}

function renderGuitarOverview(chordName) {
  const capoContext = explorerCapoContext?.soundingChord === chordName ? explorerCapoContext : null;
  const diagramChordName = capoContext?.playedShape ?? chordName;
  const guitarChord = getGuitarChordMatch(diagramChordName)?.chord;
  if (!guitarChord) {
    guitarShapeText.textContent = "Not available";
    guitarTip.textContent = "Choose another voicing or study the chord notes on Piano.";
    return;
  }

  const shapeText = guitarChord.shape.strings.map(string => (
    string.state === "muted" ? "x" : string.state === "open" ? "0" : String(string.fret)
  )).join("");
  guitarShapeText.textContent = capoContext ? `${shapeText} · capo ${capoContext.capo}` : shapeText;

  const firstStringIndex = guitarChord.shape.strings.findIndex(string => string.state !== "muted");
  const firstString = guitarChord.shape.strings[firstStringIndex];
  const startText = firstString.state === "open"
    ? `Strum from the open ${GUITAR_STRING_LABELS[firstStringIndex]} string.`
    : `Start on the ${GUITAR_STRING_LABELS[firstStringIndex]} string at fret ${firstString.fret}.`;
  const mutedStrings = guitarChord.shape.strings
    .map((string, index) => string.state === "muted" ? GUITAR_STRING_LABELS[index] : null)
    .filter(Boolean);
  const muteText = mutedStrings.length
    ? ` Do not play the ${formatStringList(mutedStrings)} string${mutedStrings.length === 1 ? "" : "s"}.`
    : " Let all open strings in the shape ring clearly.";
  guitarTip.textContent = capoContext
    ? `Place the capo at fret ${capoContext.capo}. Play the ${diagramChordName} shape; it sounds as ${chordName}. ${startText}${muteText}`
    : startText + muteText;
}

function setSharedChordState(chordName, useFlats = chordName.includes("b"), chordData = getChordData(chordName, useFlats)) {
  if (!chordData) return null;
  selectedChordName = chordName;
  selectedUseFlats = Boolean(useFlats || chordName.includes("b"));
  currentVoicing = {
    chordName,
    useFlats: selectedUseFlats,
    chordPitches: chordData.chordPitches,
    chordNotes: chordData.chordNotes
  };

  try {
    window.sessionStorage.setItem("chordshift-selected-chord", JSON.stringify({ chordName, useFlats: selectedUseFlats }));
  } catch { /* keep shared state in memory */ }
  return chordData;
}

function showChordDetails(chordName, useFlats = chordName.includes("b")) {
  stopPlayback();
  const chordData = setSharedChordState(chordName, useFlats);
  if (!chordData) return false;

  explorerDetailName.textContent = chordName;
  explorerSelectorLabel.textContent = getChordLongName(chordName, selectedUseFlats);
  explorerDetailNotes.textContent = chordData.chordNotes.join(" · ");
  pianoDetailNotes.textContent = chordData.chordNotes.join(", ");
  pianoDetailType.textContent = chordData.type;
  pianoFormula.textContent = chordData.formula;
  guitarDetailNotes.textContent = chordData.chordNotes.join(", ");
  guitarDetailType.textContent = chordData.type;

  renderPianoEducation(chordName, chordData);
  updatePianoFingering();
  renderGuitarChord(chordName);
  renderGuitarOverview(chordName);
  updatePlaybackControls();
  return true;
}

function createResultElement(tagName, className, text = "") {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  return element;
}

function setFingeringDescription(element, label, description) {
  const labelElement = createResultElement("span", "fingering-label", `${label} `);
  element.replaceChildren(labelElement, document.createTextNode(description));
  return element;
}

function makePreviewPositionPlayable(element, label, play) {
  element.classList.add("is-playable");
  element.tabIndex = 0;
  element.setAttribute("role", "button");
  element.setAttribute("aria-label", label);
  element.addEventListener("click", event => {
    event.stopPropagation();
    play();
  });
  element.addEventListener("keydown", event => {
    if (event.key !== "Enter" && event.code !== "Space") return;
    event.preventDefault();
    event.stopPropagation();
    play();
  });
}

function createMiniPianoPreview(chordData, { chordName = `${chordData.chord.root}${chordData.chord.suffix}` } = {}) {
  const preview = createResultElement("div", "mini-piano");
  const range = getPianoDisplayRange(chordData.chordPitches, true);
  const keysByPitch = new Map();
  preview.style.setProperty("--white-key-count", String(range.whitePitches.length));
  preview.style.setProperty("--mini-black-key-width", `${Math.min(8, 62 / range.whitePitches.length)}%`);
  preview.setAttribute(
    "aria-label",
    `${chordName} piano notes: ${chordData.chordNotes.join(", ")}`
  );
  preview.title = `Play ${chordName} piano voicing`;

  const configureKey = (key, pitch) => {
    const noteIndex = chordData.chordPitches.indexOf(pitch);
    key.dataset.pitch = String(pitch);
    keysByPitch.set(pitch, key);
    if (noteIndex === -1) return;
    const noteName = chordData.chordNotes[noteIndex];
    key.classList.add("is-chord-note");
    if (noteIndex === 0) key.classList.add("is-root-note");
    key.dataset.note = noteName;
    key.title = noteName;
    makePreviewPositionPlayable(key, `Play ${noteName}`, () => playPianoNotes([pitch], [key]));
  };

  range.whitePitches.forEach(pitch => {
    const key = createResultElement("span", "mini-piano-key mini-piano-white");
    configureKey(key, pitch);
    preview.append(key);
  });

  range.blackPitches.forEach(pitch => {
    const key = createResultElement("span", "mini-piano-key mini-piano-black");
    const precedingWhites = range.whitePitches.filter(whitePitch => whitePitch < pitch).length;
    key.style.left = `${(precedingWhites / range.whitePitches.length) * 100}%`;
    configureKey(key, pitch);
    preview.append(key);
  });

  addPointerPlayback(preview, () => {
    const keys = chordData.chordPitches.map(pitch => keysByPitch.get(pitch));
    return playPianoNotes(chordData.chordPitches, keys, "chord");
  });
  return preview;
}

function createMiniGuitarPreview(chordName, { capo = 0, soundingChord = chordName } = {}) {
  const wrapper = createResultElement("div", "mini-guitar-preview");
  const chordMatch = getGuitarChordMatch(chordName);
  if (!chordMatch) {
    wrapper.classList.add("needs-explorer");
    wrapper.textContent = "Open the Guitar view to inspect this chord.";
    return wrapper;
  }

  const { chord } = chordMatch;
  const { shape } = chord;
  const fingering = getSelectedGuitarFingering(chordName, chord);
  const markers = createResultElement("div", "mini-guitar-markers");
  shape.strings.forEach((string, stringIndex) => {
    const marker = createResultElement(
      "span",
      "mini-guitar-marker",
      string.state === "open" ? "O" : string.state === "muted" ? "X" : ""
    );
    marker.style.left = `${stringIndex * 20}%`;
    marker.dataset.stringIndex = String(stringIndex);
    if (string.state === "open") {
      makePreviewPositionPlayable(marker, `Play open ${GUITAR_STRING_LABELS[stringIndex]} string`, () => {
        const voice = getGuitarVoicingForChord(chordName, capo).find(item => item.stringIndex === stringIndex);
        if (voice) markPlaybackTarget(marker, playGuitarVoices([voice]));
      });
    }
    markers.append(marker);
  });

  const board = createResultElement("div", "mini-guitar-board");
  if (shape.startingFret === 1) board.classList.add("has-nut");
  if (capo > 0) {
    board.classList.add("has-capo");
    const capoBar = createResultElement("span", "mini-guitar-capo", `Capo ${capo}`);
    capoBar.setAttribute("aria-label", `Capo across all strings at fret ${capo}`);
    board.append(capoBar);
  }
  for (let stringIndex = 0; stringIndex < 6; stringIndex += 1) {
    const string = createResultElement("span", "mini-guitar-string");
    string.style.left = `${stringIndex * 20}%`;
    board.append(string);
  }
  for (let fret = 1; fret <= 5; fret += 1) {
    const fretLine = createResultElement("span", "mini-guitar-fret");
    fretLine.style.top = `${fret * 20}%`;
    board.append(fretLine);
  }
  if (shape.startingFret > 1) {
    board.append(createResultElement("span", "mini-guitar-start-fret", `${shape.startingFret}fr`));
  }
  if (fingering.barre) {
    const barre = createResultElement("span", "mini-guitar-barre");
    const barreRow = fingering.barre.fret - shape.startingFret + 0.5;
    barre.style.top = `${barreRow * 20}%`;
    barre.style.left = `${fingering.barre.fromString * 20}%`;
    barre.style.width = `${(fingering.barre.toString - fingering.barre.fromString) * 20}%`;
    board.append(barre);
  }
  shape.strings.forEach((string, stringIndex) => {
    if (string.state !== "fretted") return;
    const note = createResultElement("span", "mini-guitar-note", String(fingering.fingers[stringIndex]));
    const fretRow = string.fret - shape.startingFret + 0.5;
    note.style.left = `${stringIndex * 20}%`;
    note.style.top = `${fretRow * 20}%`;
    note.dataset.stringIndex = String(stringIndex);
    makePreviewPositionPlayable(note, `Play ${GUITAR_STRING_LABELS[stringIndex]} string at fret ${string.fret}`, () => {
      const voice = getGuitarVoicingForChord(chordName, capo).find(item => item.stringIndex === stringIndex);
      if (voice) markPlaybackTarget(note, playGuitarVoices([voice]));
    });
    board.append(note);
  });

  const shapeText = shape.strings.map(string => (
    string.state === "muted" ? "x" : string.state === "open" ? "0" : String(string.fret)
  )).join("");
  wrapper.dataset.voicingSource = chordMatch.source;
  wrapper.setAttribute(
    "aria-label",
    `${chordName} guitar shape ${shapeText}, ${fingering.name} fingering${capo ? `, capo ${capo}, sounds as ${soundingChord}` : ""}`
  );
  wrapper.title = `Play ${soundingChord} guitar voicing`;
  wrapper.append(markers, board, createResultElement("p", "mini-guitar-shape-text", shapeText));
  addPointerPlayback(wrapper, () => playGuitarVoices(getGuitarVoicingForChord(chordName, capo), "chord"));
  return wrapper;
}

function createResultDetailLink({ chordName, useFlats, view, capo = 0, playedShape = chordName }, label) {
  const link = createResultElement("a", "result-detail-link", label);
  link.href = "#explorer";
  link.addEventListener("click", event => {
    event.preventDefault();
    openChordExplorer({ chord: chordName, view, capo, playedShape, useFlats });
  });
  return link;
}

function renderResultVoicings(originalChords, transposedChords, useFlats, capoOption = null) {
  resultVoicingsGrid.replaceChildren();
  transposedChords.forEach((chordName, index) => {
    const chordData = getChordData(chordName, useFlats);
    if (!chordData) return;
    const originalChord = originalChords[index];
    const playedShape = capoOption?.shapes[index] ?? chordName;
    const capo = capoOption?.capo ?? 0;
    const card = createResultElement("article", "result-voicing-card");
    card.dataset.chord = chordName;
    card.dataset.chordIndex = String(index);
    const header = createResultElement("header", "result-voicing-card-heading");
    const titleGroup = createResultElement("div", "result-card-title-group");
    const mapping = createResultElement("div", "result-card-mapping");
    mapping.append(
      createResultElement("span", "", `From ${originalChord.originalSymbol || originalChord.normalizedSymbol}`)
    );
    if (capo > 0) {
      mapping.append(
        createResultElement("span", "is-capo-shape", `Played shape: ${playedShape}`),
        createResultElement("span", "", `Sounds as: ${chordName}`)
      );
    }
    const symbol = createResultElement("strong", "result-card-symbol", chordName);
    const quality = createResultElement("span", "result-card-quality", getChordLongName(chordName, useFlats));
    titleGroup.append(symbol, quality, mapping);
    const play = createResultElement("button", "play-button result-chord-play", `\u25b6 Play ${chordName}`);
    play.type = "button";
    play.dataset.chord = chordName;
    play.setAttribute("aria-label", `Play ${chordName} piano fingering`);
    play.addEventListener("click", () => playResultChordCard({
      button: play,
      soundingChord: chordName,
      playedShape,
      capo,
      useFlats
    }));
    header.append(titleGroup);

    const notes = createResultElement("p", "result-card-notes");
    notes.append(
      createResultElement("span", "", "Notes"),
      document.createTextNode(chordData.chordNotes.join(" · "))
    );

    const previews = createResultElement("div", "result-instrument-previews");
    const pianoPreview = createResultElement("section", "result-instrument-preview");
    const pianoFingeringDetails = createResultElement("details", "result-preview-details");
    const pianoFingeringSummary = createResultElement("summary", "", "Fingering");
    const pianoFingeringText = createResultElement("p", "fingering-text result-fingering-text");
    setFingeringDescription(
      pianoFingeringText,
      "Right hand:",
      chordData.chordNotes.map((note, index) => `${note}(${FINGERINGS.right[chordData.chordPitches.length][index]})`).join(" – ")
    );
    pianoFingeringDetails.append(pianoFingeringSummary, pianoFingeringText);
    pianoPreview.append(
      createResultElement("h4", "", "Piano"),
      createMiniPianoPreview(chordData, { chordName }),
      pianoFingeringDetails
    );
    const guitarPreview = createResultElement("section", "result-instrument-preview");
    const guitarDiagramPreview = createMiniGuitarPreview(playedShape, { capo, soundingChord: chordName });
    guitarPreview.append(
      createResultElement("h4", "", "Guitar"),
      guitarDiagramPreview
    );
    const actions = createResultElement("div", "result-card-actions");
    actions.append(play);
    const details = createResultElement("details", "result-card-details");
    const detailsSummary = createResultElement("summary", "", "Piano and guitar details");
    const detailActions = createResultElement("div", "result-card-detail-actions");
    detailActions.append(
      createResultDetailLink(
        { chordName, useFlats, view: "piano", capo, playedShape },
        "Explore Piano"
      ),
      createResultDetailLink(
        { chordName, useFlats, view: "guitar", capo, playedShape },
        "Explore Guitar"
      )
    );
    previews.append(pianoPreview, guitarPreview);
    details.append(detailsSummary, previews, detailActions);
    card.append(header, notes, actions, details);
    resultVoicingsGrid.append(card);
  });
  updateResultPlaybackControls();
}

function renderChordCards(originalChords, transposedChords, useFlats) {
  const capoOption = resultCardMode === "capo" ? lastTransposition?.capoRecommendation?.best : null;
  renderResultVoicings(originalChords, transposedChords, useFlats, capoOption);
  showChordDetails(transposedChords[0], useFlats);
}

function scheduleResultBreakdown(originalChords, transposedChords, useFlats) {
  if (resultBreakdownRenderTimer !== null) window.clearTimeout(resultBreakdownRenderTimer);
  resultVoicingsGrid.setAttribute("aria-busy", "true");
  resultVoicingsGrid.replaceChildren(createResultElement("p", "result-breakdown-loading", "Preparing piano and guitar fingerings\u2026"));
  resultBreakdownRenderTimer = window.setTimeout(() => {
    resultBreakdownRenderTimer = null;
    if (!lastTransposition || lastTransposition.transposedChords.join("\u0000") !== transposedChords.join("\u0000")) return;
    renderChordCards(originalChords, transposedChords, useFlats);
    resultVoicingsGrid.removeAttribute("aria-busy");
  }, 60);
}

function getLibraryPrimaryFamily(suffix) {
  const category = CHORD_DETAILS[suffix]?.category;
  return LIBRARY_FAMILIES.find(family => family.id === category) ?? LIBRARY_FAMILIES[0];
}

function getLibraryFamilyTags(suffix) {
  const definition = CHORD_DETAILS[suffix];
  return definition ? [definition.category, definition.subcategory] : [];
}

function getSpokenRootName(root) {
  return root.replace("#", " sharp").replace("b", " flat");
}

function normalizeLibrarySearch(value) {
  return String(value ?? "")
    .toLowerCase()
    .replaceAll("♯", "#")
    .replaceAll("♭", "b")
    .replace(/\s+/g, " ")
    .trim();
}

function createLibraryEntry(rootPitchClass, suffix, useFlats) {
  const root = (useFlats ? FLATS : SHARPS)[rootPitchClass];
  const alternateRoot = (useFlats ? SHARPS : FLATS)[rootPitchClass];
  const symbol = `${root}${suffix}`;
  const alternateSymbol = `${alternateRoot}${suffix}`;
  const chordData = getChordData(symbol, useFlats);
  const primaryFamily = getLibraryPrimaryFamily(suffix);
  const familyTags = getLibraryFamilyTags(suffix);
  const qualityLabel = CHORD_DETAILS[suffix].displayName;
  const qualityName = qualityLabel.toLowerCase();
  const fullName = `${root} ${qualityName}`;
  const searchText = normalizeLibrarySearch([
    symbol,
    alternateSymbol,
    root,
    alternateRoot,
    getSpokenRootName(root),
    getSpokenRootName(alternateRoot),
    fullName,
    `${getSpokenRootName(root)} ${qualityName}`,
    `${getSpokenRootName(alternateRoot)} ${qualityName}`,
    chordData.normalizedSymbol,
    chordData.type,
    qualityName,
    suffix,
    CHORD_SEARCH_ALIASES[suffix],
    primaryFamily.id === "dimaug" ? "" : primaryFamily.label,
    familyTags.join(" "),
    chordData.formula,
    chordData.formula.replaceAll("♭", "b").replaceAll("♯", "#").replace(/[^0-9#b]+/g, " "),
    chordData.intervalLabels.join(" ")
  ].join(" "));
  return {
    symbol,
    alternateSymbol: alternateRoot === root ? null : alternateSymbol,
    root,
    rootPitchClass,
    suffix,
    definition: CHORD_DETAILS[suffix],
    chordData,
    qualityLabel,
    qualityName,
    fullName,
    primaryFamily,
    familyTags,
    searchText
  };
}

function getLibraryCatalog(useFlats = libraryState.useFlats) {
  return Array.from({ length: 12 }, (_, rootPitchClass) => rootPitchClass)
    .flatMap(rootPitchClass => CHORD_DEFINITIONS.map(definition => (
      createLibraryEntry(rootPitchClass, definition.suffix, useFlats)
    )));
}

function getLibraryGuitarDifficulty(symbol) {
  const parsed = parseChord(symbol, String(symbol).includes("b"));
  const cacheKey = parsed ? `${parsed.rootPitchClass}:${parsed.suffix}` : symbol;
  if (libraryDifficultyCache.has(cacheKey)) return libraryDifficultyCache.get(cacheKey);
  const match = getGuitarChordMatch(symbol);
  if (!match) {
    const unavailable = { id: "advanced", label: "Advanced", tags: ["advanced"], score: 5 };
    libraryDifficultyCache.set(cacheKey, unavailable);
    return unavailable;
  }
  const { shape } = match.chord;
  const sounding = shape.strings.filter(string => string.state !== "muted");
  const fretted = shape.strings.filter(string => string.state === "fretted");
  const frets = fretted.map(string => string.fret);
  const openCount = shape.strings.filter(string => string.state === "open").length;
  const span = frets.length ? Math.max(...frets) - Math.min(...frets) : 0;
  const hasBarre = match.chord.fingerings.some(fingering => Boolean(fingering.barre));
  const tags = new Set();
  let id = "intermediate";
  let label = "Intermediate";
  let score = 2;

  if (openCount > 0) tags.add("open");
  if (hasBarre) tags.add("barre");
  if (shape.startingFret >= 7 || span >= 4 || (fretted.length >= 4 && openCount === 0 && !hasBarre)) {
    id = "advanced";
    label = "Advanced";
    score = 4;
    tags.add("advanced");
  } else if (hasBarre) {
    id = "barre";
    label = shape.startingFret <= 3 ? "Barre" : "Intermediate barre";
    score = 3;
    tags.add("barre");
    tags.add("intermediate");
  } else if (shape.startingFret === 1 && openCount > 0 && fretted.length <= 3 && span <= 2 && sounding.length >= 4) {
    id = "easy";
    label = "Easy open chord";
    score = 0;
    tags.add("easy");
    tags.add("open");
  } else if (openCount > 0 && shape.startingFret === 1) {
    id = "open";
    label = "Open chord";
    score = 1;
    tags.add("open");
    tags.add("intermediate");
  } else {
    tags.add("intermediate");
  }
  const difficulty = { id, label, tags: [...tags], score, shape, chord: match.chord, source: match.source };
  libraryDifficultyCache.set(cacheKey, difficulty);
  return difficulty;
}

function getExactLibrarySearchTarget(query) {
  const normalizedQuery = normalizeLibrarySearch(query);
  if (!normalizedQuery) return null;
  const compactQuery = normalizedQuery.replace(/\s+/g, "");
  const exactChord = parseChord(compactQuery);
  if (exactChord) return { rootPitchClass: exactChord.rootPitchClass, suffix: exactChord.suffix };

  for (let rootPitchClass = 0; rootPitchClass < 12; rootPitchClass += 1) {
    const rootAliases = new Set([SHARPS[rootPitchClass], FLATS[rootPitchClass]]);
    for (const root of rootAliases) {
      for (const [suffix, definition] of Object.entries(CHORD_DETAILS)) {
        const qualityName = definition.displayName.toLowerCase();
        const candidates = [
          `${root.toLowerCase()} ${qualityName}`,
          `${getSpokenRootName(root).toLowerCase()} ${qualityName}`
        ];
        if (candidates.includes(normalizedQuery)) return { rootPitchClass, suffix };
      }
    }
  }
  return null;
}

function libraryEntryMatchesSearch(entry, query, exactTarget = getExactLibrarySearchTarget(query)) {
  const normalizedQuery = normalizeLibrarySearch(query);
  if (!normalizedQuery) return true;
  const compactQuery = normalizedQuery.replace(/\s+/g, "");
  const rootOnly = compactQuery.match(/^([a-g])([#b]?)$/);
  if (rootOnly) {
    const root = `${rootOnly[1].toUpperCase()}${rootOnly[2]}`;
    return NOTE_VALUES[root] === entry.rootPitchClass;
  }
  if (exactTarget) return exactTarget.rootPitchClass === entry.rootPitchClass && exactTarget.suffix === entry.suffix;
  return entry.searchText.includes(normalizedQuery);
}

function sortLibraryEntries(left, right) {
    const leftFamilyOrder = LIBRARY_FAMILIES.findIndex(family => family.id === left.primaryFamily.id);
    const rightFamilyOrder = LIBRARY_FAMILIES.findIndex(family => family.id === right.primaryFamily.id);
    return left.rootPitchClass - right.rootPitchClass
      || leftFamilyOrder - rightFamilyOrder
      || left.definition.complexityRank - right.definition.complexityRank;
}

function getLibraryRootEntries(rootPitchClass = libraryState.rootPitchClass) {
  return CHORD_DEFINITIONS
    .map(definition => createLibraryEntry(Number(rootPitchClass), definition.suffix, libraryState.useFlats))
    .sort(sortLibraryEntries);
}

function getLibrarySearchEntries() {
  const exactTarget = getExactLibrarySearchTarget(libraryState.search);
  return getLibraryCatalog()
    .filter(entry => libraryEntryMatchesSearch(entry, libraryState.search, exactTarget))
    .sort(sortLibraryEntries);
}

function rememberLibraryRoot() {
  try { window.sessionStorage.setItem("chordshift-library-root", String(libraryState.rootPitchClass)); }
  catch { /* keep the selected root in memory */ }
}

function renderLibraryRootSelector() {
  libraryRootSelector.replaceChildren();
  const roots = libraryState.useFlats ? FLATS : SHARPS;
  roots.forEach((root, pitchClass) => {
    const selected = pitchClass === Number(libraryState.rootPitchClass);
    const button = createResultElement("button", "library-root-button");
    button.type = "button";
    button.dataset.pitchClass = String(pitchClass);
    button.setAttribute("aria-pressed", String(selected));
    button.setAttribute("aria-label", `${root} root${selected ? ", selected" : ""}`);
    button.classList.toggle("is-selected", selected);
    button.append(createResultElement("span", "library-root-name", root));
    if (selected) button.append(createResultElement("span", "library-root-selected-mark", "✓"));
    button.addEventListener("click", () => setLibraryRoot(pitchClass, { focusRoot: true }));
    libraryRootSelector.append(button);
  });
}

function syncLibraryControls() {
  librarySearchInput.value = libraryState.search;
  libraryClearSearchButton.hidden = !libraryState.search;
  librarySpellingInputs.forEach(input => { input.checked = input.value === (libraryState.useFlats ? "flats" : "sharps"); });
  renderLibraryRootSelector();
}

function getLibraryDescription(entry) {
  if (LIBRARY_DESCRIPTIONS[entry.suffix]) return LIBRARY_DESCRIPTIONS[entry.suffix];
  if (entry.definition.category === "added" && entry.definition.subcategory === "added tone") {
    return "An added-tone chord that keeps the basic triad and introduces extra color without a seventh.";
  }
  if (entry.definition.category === "added") {
    return "A triad colored by a sixth, with a ninth added in the six-nine form.";
  }
  if (entry.definition.category === "extended") {
    return "An extended chord that builds beyond the seventh for a richer, more layered harmony.";
  }
  if (entry.definition.category === "altered") {
    return "A dominant-based chord with one altered tone that increases harmonic tension.";
  }
  return "A seventh chord whose added upper tone changes its color and harmonic direction.";
}

function getLibraryRelatedChords(entry) {
  const root = (libraryState.useFlats ? FLATS : SHARPS)[entry.rootPitchClass];
  const makeChord = suffix => `${root}${suffix}`;
  const simplerSuffix = LIBRARY_SIMPLIFICATIONS[entry.suffix];
  const simpler = simplerSuffix !== undefined && simplerSuffix !== entry.suffix
    ? [makeChord(simplerSuffix)]
    : [];
  const sameRoot = ["", "m", "6", "7", "maj7", "m7", "add9", "sus4", "maj9"]
    .filter(suffix => CHORD_DETAILS[suffix])
    .map(makeChord)
    .filter(chord => chord !== entry.symbol && !simpler.includes(chord))
    .slice(0, 7);
  return { simpler, sameRoot };
}

function setLibraryUrlState() {
  if (activePage !== "library") return;
  const query = new URLSearchParams({
    root: (libraryState.useFlats ? FLATS : SHARPS)[Number(libraryState.rootPitchClass)],
    chord: libraryState.selectedChord,
    spelling: libraryState.useFlats ? "flats" : "sharps",
    preview: libraryState.preview
  });
  try { window.history.replaceState(null, "", `#library?${query.toString()}`); }
  catch { /* selection still works without URL replacement */ }
}

function applyLibraryRouteState(queryString) {
  const parameters = new URLSearchParams(queryString);
  const spelling = parameters.get("spelling");
  if (["sharps", "flats"].includes(spelling)) {
    libraryState.useFlats = spelling === "flats";
    spellingInputs.forEach(input => { input.checked = input.value === spelling; });
    try { window.sessionStorage.setItem("chordshift-spelling", spelling); } catch { /* keep route spelling in memory */ }
  }
  const requestedChord = parameters.get("chord");
  const parsed = requestedChord ? parseChord(requestedChord) : null;
  const requestedRoot = parameters.get("root");
  const parsedRoot = requestedRoot ? parseChord(requestedRoot) : null;
  if (parsedRoot) libraryState.rootPitchClass = parsedRoot.rootPitchClass;
  if (parsed) {
    libraryState.rootPitchClass = parsed.rootPitchClass;
    libraryState.selectedChord = `${(libraryState.useFlats ? FLATS : SHARPS)[parsed.rootPitchClass]}${parsed.suffix}`;
    libraryState.routeSelected = true;
  } else if (parsedRoot) {
    const selected = parseChord(libraryState.selectedChord) ?? parseChord("C");
    libraryState.selectedChord = `${(libraryState.useFlats ? FLATS : SHARPS)[parsedRoot.rootPitchClass]}${selected.suffix}`;
    libraryState.routeSelected = true;
  }
  const preview = parameters.get("preview");
  if (["piano", "guitar"].includes(preview)) libraryState.preview = preview;
}

function updateLibraryPlaybackControls() {
  const isPlaying = Boolean(activePlayback);
  document.querySelectorAll(".library-play-button").forEach(button => {
    const isActive = activePlayback?.librarySymbol === button.dataset.chord
      && activePlayback?.libraryMode === button.dataset.playMode
      && activePlayback?.libraryInstrument === button.dataset.instrument;
    button.disabled = isPlaying;
    button.textContent = isActive ? `Playing ${button.dataset.chord}…` : button.dataset.idleLabel;
    button.setAttribute("aria-busy", String(isActive));
  });
}

function playLibraryChord(chordName, mode, instrument, button) {
  const chordData = getChordData(chordName, libraryState.useFlats);
  if (!chordData) return;
  let playback;
  const preview = libraryDetailContent.querySelector(".playable-preview");
  if (instrument === "guitar") {
    playback = playGuitarVoices(getGuitarVoicingForChord(chordName), mode);
  } else {
    const keys = chordData.chordPitches.map(pitch => (
      preview?.querySelector(`[data-pitch="${pitch}"]`)
        ?? Array.from(pianoKeys).find(key => Number(key.dataset.pitch) === pitch)
    ));
    playback = playPianoNotes(chordData.chordPitches, keys, mode);
  }
  if (!playback) return;
  markPlaybackTarget(preview, playback);
  playback.librarySymbol = chordName;
  playback.libraryMode = mode;
  playback.libraryInstrument = instrument;
  playback.libraryButton = button;
  updateLibraryPlaybackControls();
}

function createLibraryPlayButton(chordName, mode, instrument, label, className = "") {
  const button = createResultElement("button", `library-play-button ${className}`.trim(), label);
  button.type = "button";
  button.dataset.chord = chordName;
  button.dataset.playMode = mode;
  button.dataset.instrument = instrument;
  button.dataset.idleLabel = label;
  button.setAttribute("aria-label", `${label} for ${chordName} using ${instrument}`);
  button.addEventListener("click", event => {
    event.stopPropagation();
    playLibraryChord(chordName, mode, instrument, button);
  });
  return button;
}

function rememberLibraryGuitarFingering(chordName, fingeringName) {
  selectedGuitarFingerings.set(chordName, fingeringName);
  try {
    window.sessionStorage.setItem("chordshift-guitar-fingerings", JSON.stringify(Object.fromEntries(selectedGuitarFingerings)));
  } catch { /* keep this fingering in memory */ }
  renderLibraryDetail();
}

function createLibraryDetailPreview(entry) {
  const preview = createResultElement("section", "library-detail-preview");
  preview.id = "library-preview-panel";
  preview.setAttribute("role", "tabpanel");
  preview.setAttribute("aria-labelledby", `library-${libraryState.preview}-preview-tab`);
  preview.setAttribute("aria-label", `${libraryState.preview === "piano" ? "Piano" : "Guitar"} preview for ${entry.symbol}`);

  if (libraryState.preview === "piano") {
    preview.append(createMiniPianoPreview(entry.chordData, { chordName: entry.symbol }));
  } else {
    const difficulty = getLibraryGuitarDifficulty(entry.symbol);
    const guitarPreview = createMiniGuitarPreview(entry.symbol);
    const shapeText = guitarPreview.querySelector(".mini-guitar-shape-text")?.textContent ?? entry.symbol;
    preview.append(
      guitarPreview,
      createResultElement("p", "library-preview-notes", `Shape: ${shapeText}`),
      createResultElement("span", `library-difficulty library-difficulty-${difficulty.id}`, difficulty.label)
    );
    if (difficulty.chord?.fingerings.length > 1) {
      const fingeringSelector = createResultElement("div", "library-voicing-selector");
      fingeringSelector.append(createResultElement("span", "", "Fingering"));
      difficulty.chord.fingerings.forEach(fingering => {
        const button = createResultElement("button", "", fingering.name);
        const selected = getSelectedGuitarFingering(entry.symbol, difficulty.chord).name === fingering.name;
        button.type = "button";
        button.classList.toggle("is-selected", selected);
        button.setAttribute("aria-pressed", String(selected));
        button.addEventListener("click", () => rememberLibraryGuitarFingering(entry.symbol, fingering.name));
        fingeringSelector.append(button);
      });
      preview.append(fingeringSelector);
    }
  }
  return preview;
}

function createLibraryDisclosure(label, content, className = "") {
  const details = createResultElement("details", `library-detail-disclosure ${className}`.trim());
  details.dataset.librarySection = className || label.toLowerCase().replace(/\s+/g, "-");
  const summary = createResultElement("summary", "", label);
  const body = createResultElement("div", "library-detail-disclosure-body");
  body.append(...(Array.isArray(content) ? content : [content]));
  details.append(summary, body);
  return details;
}

function createLibraryFingeringPanel(entry) {
  const panel = createResultElement("div", "library-fingering-stack");
  const pianoFingering = FINGERINGS.right[entry.chordData.chordPitches.length];
  const pianoItem = createResultElement("div", "library-fingering-item");
  pianoItem.append(
    createResultElement("p", "library-fingering-heading", "Right hand"),
    createResultElement(
      "p",
      "library-fingering-notes",
      entry.chordData.chordNotes.map((note, index) => `${note}(${pianoFingering[index]})`).join(" · ")
    )
  );
  panel.append(pianoItem);

  const guitarMatch = getGuitarChordMatch(entry.symbol);
  const guitarItem = createResultElement("div", "library-fingering-item");
  if (!guitarMatch) {
    guitarItem.append(
      createResultElement("p", "library-fingering-heading", "Guitar"),
      createResultElement("p", "library-fingering-notes", "Guitar fingering is not available for this chord yet.")
    );
  } else {
    const selectedFingering = getSelectedGuitarFingering(entry.symbol, guitarMatch.chord);
    const frettedNotes = guitarMatch.chord.shape.strings
      .map((string, index) => {
        if (string.state !== "fretted") return null;
        const finger = selectedFingering.fingers[index];
        return `${GUITAR_STRING_LABELS[index]} ${string.fret}(${finger})`;
      })
      .filter(Boolean);
    guitarItem.append(
      createResultElement("p", "library-fingering-heading", `Guitar · ${selectedFingering.name}`),
      createResultElement("p", "library-fingering-notes", frettedNotes.join(" · "))
    );
  }
  panel.append(guitarItem);
  return panel;
}

function renderLibraryDetail() {
  const parsed = parseChord(libraryState.selectedChord);
  if (!parsed) return;
  const entry = createLibraryEntry(parsed.rootPitchClass, parsed.suffix, libraryState.useFlats);
  libraryState.selectedChord = entry.symbol;
  const previousSymbol = libraryDetailContent.querySelector(".library-detail-heading h2")?.textContent;
  const openSections = previousSymbol === entry.symbol
    ? new Set(Array.from(libraryDetailContent.querySelectorAll(".library-detail-disclosure[open]"), section => section.dataset.librarySection))
    : new Set();
  libraryDetailContent.replaceChildren();

  const header = createResultElement("header", "library-detail-heading");
  const headingCopy = createResultElement("div", "");
  headingCopy.append(
    createResultElement("p", "detail-label", "SELECTED CHORD"),
    createResultElement("h2", "", entry.symbol),
    createResultElement("p", "library-detail-name", entry.fullName),
    createResultElement("p", "library-detail-notes", entry.chordData.chordNotes.join(" · "))
  );
  if (entry.alternateSymbol) {
    headingCopy.append(createResultElement("p", "library-enharmonic", `Also written as ${entry.alternateSymbol}`));
  }
  header.append(headingCopy);

  const facts = createResultElement("dl", "library-detail-facts");
  const addFact = (termText, detailText) => {
    const row = createResultElement("div", "");
    const term = createResultElement("dt", "", termText);
    const detail = createResultElement("dd", "", detailText);
    row.append(term, detail);
    facts.append(row);
  };
  addFact("Root family", entry.root);
  addFact("Category", entry.primaryFamily.name);
  addFact("Formula", entry.chordData.formula.replace(/\s+[–-]\s+/g, " · "));

  const character = createResultElement("p", "library-character", getLibraryDescription(entry));
  const tabs = createResultElement("div", "library-preview-tabs");
  tabs.setAttribute("role", "tablist");
  tabs.setAttribute("aria-label", "Choose chord preview instrument");
  ["piano", "guitar"].forEach(view => {
    const button = createResultElement("button", "", view === "piano" ? "Piano" : "Guitar");
    const selected = libraryState.preview === view;
    button.type = "button";
    button.id = `library-${view}-preview-tab`;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-controls", "library-preview-panel");
    button.setAttribute("aria-selected", String(selected));
    button.tabIndex = selected ? 0 : -1;
    button.classList.toggle("is-selected", selected);
    button.addEventListener("click", () => {
      stopPlayback();
      libraryState.preview = view;
      setLibraryUrlState();
      renderLibraryDetail();
    });
    button.addEventListener("keydown", event => {
      if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      const nextView = view === "piano" ? "guitar" : "piano";
      stopPlayback();
      libraryState.preview = nextView;
      setLibraryUrlState();
      renderLibraryDetail();
      window.requestAnimationFrame(() => document.querySelector(`#library-${nextView}-preview-tab`)?.focus());
    });
    tabs.append(button);
  });

  const instrument = libraryState.preview;
  const playbackActions = createResultElement("div", "library-detail-playback");
  playbackActions.append(
    createLibraryPlayButton(entry.symbol, "chord", instrument, instrument === "guitar" ? "Strum chord" : "Play chord", "play-button"),
    createLibraryPlayButton(entry.symbol, "arpeggio", instrument, "Play arpeggio", "secondary")
  );

  const explorerAction = createResultElement("button", "secondary library-explorer-action", libraryState.preview === "piano" ? "Open full piano view" : "Open all guitar voicings");
  explorerAction.type = "button";
  explorerAction.addEventListener("click", () => openChordExplorer({
    chord: entry.symbol,
    view: libraryState.preview,
    useFlats: libraryState.useFlats
  }));

  const relatedSection = createResultElement("details", "library-related library-detail-disclosure");
  relatedSection.dataset.librarySection = "library-related";
  relatedSection.append(createResultElement("summary", "", "Related chords"));
  const related = getLibraryRelatedChords(entry);
  const addRelatedGroup = (label, chordNames) => {
    if (!chordNames.length) return;
    const group = createResultElement("div", "library-related-group");
    group.append(createResultElement("p", "", label));
    const chips = createResultElement("div", "library-related-chips");
    chordNames.forEach(chordName => {
      const button = createResultElement("button", "", chordName);
      button.type = "button";
      button.addEventListener("click", () => selectLibraryChord(chordName));
      chips.append(button);
    });
    group.append(chips);
    relatedSection.append(group);
  };
  addRelatedGroup("Simpler", related.simpler);
  addRelatedGroup("Same root", related.sameRoot);

  const instrumentDisclosure = createLibraryDisclosure(
    "Piano and Guitar",
    [tabs, createLibraryDetailPreview(entry), explorerAction],
    "library-instrument-disclosure"
  );
  const fingeringDisclosure = createLibraryDisclosure(
    "Fingerings",
    createLibraryFingeringPanel(entry),
    "library-fingering-disclosure"
  );
  const theoryDisclosure = createLibraryDisclosure(
    "Theory",
    [facts, character],
    "library-theory-disclosure"
  );

  [instrumentDisclosure, fingeringDisclosure, theoryDisclosure, relatedSection].forEach(section => {
    section.open = openSections.has(section.dataset.librarySection);
  });

  libraryDetailContent.append(
    header,
    playbackActions,
    instrumentDisclosure,
    fingeringDisclosure,
    theoryDisclosure,
    relatedSection
  );
  updateLibraryPlaybackControls();
}

function createLibraryResultCard(entry) {
  const card = createResultElement("article", "library-result-card");
  const isSelected = entry.symbol === libraryState.selectedChord;
  card.dataset.chord = entry.symbol;
  card.classList.toggle("is-selected", isSelected);

  const selectButton = createResultElement("button", "library-card-select");
  selectButton.type = "button";
  selectButton.setAttribute("aria-label", `Select ${entry.fullName}`);
  if (isSelected) selectButton.setAttribute("aria-current", "true");
  selectButton.append(
    createResultElement("strong", "library-card-symbol", entry.symbol),
    createResultElement("span", "library-card-name", entry.qualityLabel),
    createResultElement("span", "library-card-notes", entry.chordData.chordNotes.join(" · "))
  );
  if (isSelected) selectButton.append(createResultElement("span", "library-selected-badge", "Selected"));
  selectButton.addEventListener("click", () => selectLibraryChord(entry.symbol));

  const actions = createResultElement("div", "library-card-actions");
  const play = createLibraryPlayButton(entry.symbol, "chord", "piano", "Play", "play-button library-quick-play");
  const open = createResultElement("button", "ghost", "Explore");
  open.type = "button";
  open.setAttribute("aria-label", `Open details for ${entry.symbol}`);
  open.addEventListener("click", () => selectLibraryChord(entry.symbol));
  actions.append(play, open);
  card.append(selectButton, actions);
  return card;
}

function placeLibraryDetailPanel(selectedCard = null) {
  const mobile = window.matchMedia?.("(max-width: 900px)").matches;
  if (mobile && selectedCard) {
    const grid = selectedCard.parentElement;
    const cards = Array.from(grid.querySelectorAll(":scope > .library-result-card"));
    const selectedIndex = cards.indexOf(selectedCard);
    const columnCount = getComputedStyle(grid).gridTemplateColumns.split(" ").length;
    const rowEndIndex = Math.min(cards.length - 1, Math.ceil((selectedIndex + 1) / columnCount) * columnCount - 1);
    cards[rowEndIndex].after(libraryDetail);
    return;
  }
  if (mobile) {
    libraryFamilySections.before(libraryDetail);
    return;
  }
  libraryLayout.append(libraryDetail);
}

function updateLibraryFamilyHeader(searching = Boolean(libraryState.search.trim())) {
  const eyebrow = libraryFamilyHeader.querySelector(".eyebrow");
  if (searching) {
    eyebrow.textContent = "SEARCH";
    libraryFamilyTitle.textContent = `Search results for “${libraryState.search.trim()}”`;
    libraryFamilyDescription.textContent = "Matches across every root. Select a chord to open its complete root family.";
    return;
  }
  const root = (libraryState.useFlats ? FLATS : SHARPS)[Number(libraryState.rootPitchClass)];
  eyebrow.textContent = "ROOT FAMILY";
  libraryFamilyTitle.textContent = `${root} Chord Family`;
  libraryFamilyDescription.textContent = `Explore major, minor, seventh, suspended, extended, and altered chords built from ${root}.`;
}

function createLibraryFamilySection(family, entries, { searchResults = false } = {}) {
  const section = createResultElement("section", "library-family-section");
  section.dataset.familyId = searchResults ? "search" : family.id;
  const heading = createResultElement("header", "library-family-section-heading");
  heading.append(
    createResultElement("h3", "", searchResults ? "Matching chords" : family.title),
    createResultElement("p", "", searchResults ? "Results are ordered by root and musical family." : family.description)
  );
  const grid = createResultElement("div", "library-family-grid");
  let selectedCard = null;
  entries.forEach(entry => {
    const card = createLibraryResultCard(entry);
    if (entry.symbol === libraryState.selectedChord) selectedCard = card;
    grid.append(card);
  });
  section.append(heading, grid);
  return { section, selectedCard };
}

function renderLibraryResults() {
  if (libraryDetail.parentElement !== libraryLayout) libraryLayout.append(libraryDetail);
  const searching = Boolean(libraryState.search.trim());
  const entries = searching ? getLibrarySearchEntries() : getLibraryRootEntries();
  const total = CHORD_DEFINITIONS.length * 12;
  updateLibraryFamilyHeader(searching);
  libraryResultsSummary.textContent = searching
    ? `Showing ${entries.length} of ${total} chords`
    : `${entries.length} chords built from ${(libraryState.useFlats ? FLATS : SHARPS)[Number(libraryState.rootPitchClass)]}`;
  libraryFamilySections.replaceChildren();
  libraryEmptyState.hidden = entries.length > 0;
  libraryFamilySections.hidden = entries.length === 0;
  let selectedCard = null;

  if (searching && entries.length) {
    const rendered = createLibraryFamilySection(null, entries, { searchResults: true });
    selectedCard = rendered.selectedCard;
    libraryFamilySections.append(rendered.section);
  } else if (entries.length) {
    LIBRARY_FAMILIES.forEach(family => {
      const familyEntries = entries.filter(entry => entry.definition.category === family.id);
      if (!familyEntries.length) return;
      const rendered = createLibraryFamilySection(family, familyEntries);
      selectedCard ??= rendered.selectedCard;
      libraryFamilySections.append(rendered.section);
    });
  }

  libraryDetail.hidden = searching && !selectedCard;
  placeLibraryDetailPanel(selectedCard);
  updateLibraryPlaybackControls();
}

function selectLibraryChord(chordName, { scrollToDetail = true } = {}) {
  const chord = parseChord(chordName);
  if (!chord) return false;
  const jumpedFromSearch = Boolean(libraryState.search.trim());
  stopPlayback();
  explorerCapoContext = null;
  libraryState.rootPitchClass = chord.rootPitchClass;
  libraryState.search = "";
  libraryState.selectedChord = `${(libraryState.useFlats ? FLATS : SHARPS)[chord.rootPitchClass]}${chord.suffix}`;
  rememberLibraryRoot();
  setSharedChordState(libraryState.selectedChord, libraryState.useFlats);
  setLibraryUrlState();
  syncLibraryControls();
  renderLibraryDetail();
  renderLibraryResults();
  if (scrollToDetail) {
    window.requestAnimationFrame(() => {
      if (window.matchMedia?.("(max-width: 900px)").matches) {
        libraryDetail.scrollIntoView({ behavior: "smooth", block: "nearest" });
      } else if (jumpedFromSearch) {
        document.querySelector(`[data-family-id="${CHORD_DETAILS[chord.suffix].category}"]`)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }
  return true;
}

function setLibraryRoot(rootPitchClass, { focusRoot = false } = {}) {
  const pitchClass = Number(rootPitchClass);
  if (!Number.isInteger(pitchClass) || pitchClass < 0 || pitchClass > 11) return false;
  const selected = parseChord(libraryState.selectedChord) ?? parseChord("C");
  stopPlayback();
  libraryState.rootPitchClass = pitchClass;
  libraryState.search = "";
  libraryState.selectedChord = `${(libraryState.useFlats ? FLATS : SHARPS)[pitchClass]}${selected.suffix}`;
  rememberLibraryRoot();
  explorerCapoContext = null;
  setSharedChordState(libraryState.selectedChord, libraryState.useFlats);
  setLibraryUrlState();
  syncLibraryControls();
  renderLibraryDetail();
  renderLibraryResults();
  if (focusRoot) {
    window.requestAnimationFrame(() => libraryRootSelector
      .querySelector(`[data-pitch-class="${pitchClass}"]`)?.focus());
  }
  return true;
}

function clearLibrarySearch() {
  stopPlayback();
  libraryState.search = "";
  syncLibraryControls();
  renderLibraryResults();
  librarySearchInput.focus();
}

function setLibrarySpelling(useFlats) {
  const selected = parseChord(libraryState.selectedChord) ?? parseChord("C");
  libraryState.useFlats = useFlats;
  libraryState.rootPitchClass = selected.rootPitchClass;
  libraryState.selectedChord = `${(useFlats ? FLATS : SHARPS)[selected.rootPitchClass]}${selected.suffix}`;
  spellingInputs.forEach(input => { input.checked = input.value === (useFlats ? "flats" : "sharps"); });
  try { window.sessionStorage.setItem("chordshift-spelling", useFlats ? "flats" : "sharps"); } catch { /* keep spelling in memory */ }
  explorerCapoContext = null;
  setSharedChordState(libraryState.selectedChord, useFlats);
  setLibraryUrlState();
  syncLibraryControls();
  renderLibraryDetail();
  renderLibraryResults();
}

function renderLibrary(reset = false) {
  if (!libraryState.initialized) {
    libraryState.useFlats = getPreferredUseFlats();
    let storedRoot = null;
    if (!libraryState.routeSelected) {
      try {
        const candidate = Number(window.sessionStorage.getItem("chordshift-library-root"));
        if (Number.isInteger(candidate) && candidate >= 0 && candidate < 12) storedRoot = candidate;
      } catch { /* fall back to the shared selected chord */ }
    }
    const selectionSource = libraryState.routeSelected ? libraryState.selectedChord : selectedChordName;
    const selected = parseChord(selectionSource) ?? parseChord("C");
    libraryState.rootPitchClass = storedRoot ?? selected.rootPitchClass;
    libraryState.selectedChord = `${(libraryState.useFlats ? FLATS : SHARPS)[Number(libraryState.rootPitchClass)]}${selected.suffix}`;
  } else if (reset) {
    const selected = parseChord(libraryState.selectedChord) ?? parseChord("C");
    libraryState.useFlats = getPreferredUseFlats();
    libraryState.rootPitchClass = selected.rootPitchClass;
    libraryState.selectedChord = `${(libraryState.useFlats ? FLATS : SHARPS)[selected.rootPitchClass]}${selected.suffix}`;
  }
  libraryState.routeSelected = false;
  libraryState.initialized = true;
  rememberLibraryRoot();
  syncLibraryControls();
  explorerCapoContext = null;
  if (selectedChordName !== libraryState.selectedChord || selectedUseFlats !== libraryState.useFlats) {
    setSharedChordState(libraryState.selectedChord, libraryState.useFlats);
  }
  renderLibraryDetail();
  renderLibraryResults();
}

function closeChordPicker() {
  if (typeof chordPickerDialog.close === "function" && chordPickerDialog.open) {
    chordPickerDialog.close();
  } else {
    chordPickerDialog.removeAttribute("open");
    lastChordPickerTrigger?.focus();
  }
}

function openChordPicker(trigger) {
  const useFlats = getPreferredUseFlats();
  lastChordPickerTrigger = trigger;
  chordPickerDialogTitle.textContent = "Choose a chord for Chord Explorer";
  renderChordPicker(modalChordPicker, {
    context: "modal",
    selectedChord: selectedChordName,
    useFlats,
    availableChords: getChordCatalog(useFlats),
    commitOnVariation: true,
    reset: true,
    onSelect: chordName => {
      if (!showChordDetails(chordName, useFlats)) return false;
      closeChordPicker();
      return true;
    }
  });

  if (typeof chordPickerDialog.showModal === "function") chordPickerDialog.showModal();
  else chordPickerDialog.setAttribute("open", "");
  window.requestAnimationFrame(() => chordPickerDialogTitle.focus());
}

const VALID_PAGES = ["home", "transposer", "explorer", "library"];

function navigateToPage(page) {
  if (!VALID_PAGES.includes(page)) page = "home";
  if (window.location.hash === `#${page}`) routeFromHash();
  else window.location.hash = page;
}

function routeFromHash() {
  const rawHash = window.location.hash.slice(1);
  const queryStart = rawHash.indexOf("?");
  const queryString = queryStart === -1 ? "" : rawHash.slice(queryStart + 1);
  let requestedPage = (queryStart === -1 ? rawHash : rawHash.slice(0, queryStart)).toLowerCase();
  const legacyView = requestedPage === "piano" || requestedPage === "guitar" ? requestedPage : null;
  if (legacyView) {
    setInstrumentView(legacyView);
    requestedPage = "explorer";
    try { window.history.replaceState(null, "", "#explorer"); }
    catch { window.location.hash = "explorer"; }
  }
  const page = VALID_PAGES.includes(requestedPage) ? requestedPage : "home";
  if (requestedPage !== page) {
    try { window.history.replaceState(null, "", "#home"); }
    catch { window.location.hash = "home"; }
  }

  if (activePage !== page) {
    stopPlayback();
    if (chordPickerDialog.open) closeChordPicker();
  }
  activePage = page;
  appPages.forEach(section => { section.hidden = section.dataset.page !== page; });
  navLinks.forEach(link => {
    if (link.dataset.navPage === page) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  const pageTitles = { home: "ChordShift", transposer: "Transposer | ChordShift", explorer: "Chord Explorer | ChordShift", library: "Chord Library | ChordShift" };
  document.title = pageTitles[page];
  if (page === "library") {
    applyLibraryRouteState(queryString);
    renderLibrary(false);
  }
  window.scrollTo({ top: 0, behavior: "auto" });
}

function showError(message) {
  stopPlayback();
  errorMessage.textContent = message;
  errorMessage.hidden = false;
  progressionInput.setAttribute("aria-invalid", "true");
  resultPanel.hidden = true;
}

function clearError() {
  errorMessage.hidden = true;
  progressionInput.removeAttribute("aria-invalid");
}

function legacyCapoText(chords, useFlats) {
  let best = null;
  for (let capo = 1; capo <= 11; capo += 1) {
    const shapes = chords.map(chord => transposeChord(chord, semitones - capo, useFlats));
    const accidentalCount = shapes.filter(chord => /[#b]/.test(chord)).length;
    const score = accidentalCount * 10 + capo;
    if (!best || score < best.score) best = { capo, shapes, score, accidentalCount };
  }
  const outputAccidentals = chords
    .map(chord => transposeChord(chord, semitones, useFlats))
    .filter(chord => /[#b]/.test(chord)).length;
  if (best.accidentalCount > outputAccidentals) return "The open-position chords are already a simple option—no capo needed.";
  return `Capo ${best.capo}: play ${best.shapes.join(" ")}`;
}

function legacyUpdateCapoSuggestion(chords, useFlats) {
  capoSuggestion.hidden = !capoToggle.checked;
  if (capoToggle.checked) capoSuggestion.textContent = legacyCapoText(chords, useFlats);
}

function scoreCapoOption(shapes, capo) {
  const voicings = shapes.map(shape => getGuitarChordMatch(shape));
  const accidentalCount = shapes.filter(shape => /[#b]/.test(shape)).length;
  const generatedCount = voicings.filter(match => match?.source === "generated").length;
  const averageStart = voicings.reduce((sum, match) => (
    sum + (match?.chord.shape.startingFret ?? 10)
  ), 0) / Math.max(1, voicings.length);
  return {
    accidentalCount,
    generatedCount,
    score: accidentalCount * 4 + generatedCount * 1.5 + averageStart * 0.35 + capo * 0.08
  };
}

function getCapoRecommendations(chords, useFlats) {
  const soundingChords = chords.map(chord => transposeChord(chord, semitones, useFlats));
  const openScore = scoreCapoOption(soundingChords, 0);
  const options = [];
  for (let capo = 1; capo <= 11; capo += 1) {
    const shapes = chords.map(chord => transposeChord(chord, semitones - capo, useFlats));
    options.push({ capo, shapes, ...scoreCapoOption(shapes, capo) });
  }
  options.sort((left, right) => left.score - right.score || left.capo - right.capo);
  const best = options[0]?.score + 0.15 < openScore.score ? options[0] : null;
  return {
    best,
    alternatives: best ? options.filter(option => option.capo !== best.capo).slice(0, 4) : [],
    soundingChords,
    openScore
  };
}

function createCapoFretIndicator(capo) {
  const indicator = createResultElement("div", "capo-fret-indicator");
  indicator.setAttribute("aria-label", `Capo is placed at fret ${capo}`);
  const lastFret = Math.max(5, capo + 1);
  for (let fret = 0; fret <= lastFret; fret += 1) {
    const marker = createResultElement("span", fret === capo ? "is-selected" : "", fret === 0 ? "Nut" : String(fret));
    if (fret === capo) marker.setAttribute("aria-current", "true");
    indicator.append(marker);
  }
  return indicator;
}

function setResultCardMode(mode) {
  stopPlayback();
  resultCardMode = mode === "capo" && lastTransposition?.capoRecommendation?.best ? "capo" : "sounding";
  if (!lastTransposition) return;
  renderChordCards(
    lastTransposition.originalChords,
    lastTransposition.transposedChords,
    lastTransposition.useFlats
  );
  capoSuggestion.querySelectorAll("[data-capo-card-mode]").forEach(button => {
    const selected = button.dataset.capoCardMode === resultCardMode;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

function renderCapoOptionSummary(option, soundingChords) {
  const block = createResultElement("div", "capo-option capo-option-compact");
  block.append(
    createResultElement("strong", "", `Capo ${option.capo}`),
    createResultElement("span", "", `Play ${option.shapes.join(" · ")}`),
    createResultElement("span", "", `Sounds as ${soundingChords.join(" · ")}`)
  );
  return block;
}

function updateCapoSuggestion(chords, useFlats) {
  capoSuggestion.replaceChildren();
  capoSuggestion.hidden = !capoToggle.checked;
  if (!capoToggle.checked) {
    resultCardMode = "sounding";
    if (lastTransposition) lastTransposition.capoRecommendation = null;
    return null;
  }

  const recommendation = getCapoRecommendations(chords, useFlats);
  if (lastTransposition) lastTransposition.capoRecommendation = recommendation;

  if (!recommendation.best) {
    resultCardMode = "sounding";
    capoSuggestion.className = "capo-recommendation is-neutral";
    capoSuggestion.append(
      createResultElement("h2", "", "No capo needed"),
      createResultElement("p", "", "The current shapes are already practical to play.")
    );
    return recommendation;
  }

  const best = recommendation.best;
  capoSuggestion.className = "capo-recommendation";
  const heading = createResultElement("div", "capo-heading");
  const headingCopy = createResultElement("div", "");
  headingCopy.append(
    createResultElement("p", "detail-label", "CAPO RECOMMENDATION"),
    createResultElement("h2", "", `CAPO ${best.capo}`),
    createResultElement("p", "capo-explanation", "Use these easier shapes while preserving the transposed harmony.")
  );
  const illustration = createResultElement("div", "capo-illustration");
  illustration.setAttribute("aria-hidden", "true");
  illustration.append(createResultElement("span", "capo-illustration-clamp", String(best.capo)));
  heading.append(headingCopy, illustration);

  const comparison = createResultElement("div", "capo-comparison");
  const shapes = createResultElement("div", "");
  shapes.append(createResultElement("span", "", "Play these shapes"), createResultElement("strong", "", best.shapes.join(" · ")));
  const sounds = createResultElement("div", "");
  sounds.append(createResultElement("span", "", "They will sound as"), createResultElement("strong", "", recommendation.soundingChords.join(" · ")));
  comparison.append(shapes, sounds);

  const actions = createResultElement("div", "capo-actions");
  const capoButton = createResultElement("button", "secondary", "View capo version");
  const soundingButton = createResultElement("button", "ghost", "Compare without capo");
  [capoButton, soundingButton].forEach(button => { button.type = "button"; });
  capoButton.dataset.capoCardMode = "capo";
  soundingButton.dataset.capoCardMode = "sounding";
  capoButton.addEventListener("click", () => setResultCardMode("capo"));
  soundingButton.addEventListener("click", () => setResultCardMode("sounding"));
  actions.append(capoButton, soundingButton);

  capoSuggestion.append(heading, createCapoFretIndicator(best.capo), comparison, actions);
  if (recommendation.alternatives.length) {
    const details = createResultElement("details", "capo-alternatives");
    details.append(createResultElement("summary", "", "Other capo options"));
    recommendation.alternatives.forEach(option => {
      details.append(renderCapoOptionSummary(option, recommendation.soundingChords));
    });
    capoSuggestion.append(details);
  }
  capoSuggestion.querySelectorAll("[data-capo-card-mode]").forEach(button => {
    const selected = button.dataset.capoCardMode === resultCardMode;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  return recommendation;
}

document.querySelector("#minus").addEventListener("click", () => setSemitones(semitones - 1));
document.querySelector("#plus").addEventListener("click", () => setSemitones(semitones + 1));
capoToggle.addEventListener("change", () => {
  stopPlayback();
  if (resultPanel.hidden) return;
  if (!lastTransposition) return;
  updateCapoSuggestion(lastTransposition.originalChords, lastTransposition.useFlats);
  renderChordCards(
    lastTransposition.originalChords,
    lastTransposition.transposedChords,
    lastTransposition.useFlats
  );
  renderProgressionSequence();
});
handButtons.forEach(button => button.addEventListener("click", () => setHand(button.dataset.hand)));
document.querySelectorAll(".play-chord-button").forEach(button => button.addEventListener("click", playCurrentChord));
playProgressionButton.addEventListener("click", playFullProgression);
stopProgressionButton.addEventListener("click", () => stopPlayback());
explorerChangeChordButton.addEventListener("click", () => openChordPicker(explorerChangeChordButton));
instrumentViewButtons.forEach((button, index) => {
  button.addEventListener("click", () => setInstrumentView(button.dataset.instrumentView));
  button.addEventListener("keydown", event => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const nextIndex = event.key === "Home" ? 0
      : event.key === "End" ? instrumentViewButtons.length - 1
        : (index + (event.key === "ArrowRight" ? 1 : -1) + instrumentViewButtons.length) % instrumentViewButtons.length;
    setInstrumentView(instrumentViewButtons[nextIndex].dataset.instrumentView, { focus: true });
  });
});
missingViewPianoButton.addEventListener("click", () => setInstrumentView("piano", { focus: true }));
missingChooseChordButton.addEventListener("click", () => openChordPicker(missingChooseChordButton));
missingSimplerChordButton.addEventListener("click", () => {
  const chordName = missingSimplerChordButton.dataset.chord;
  if (chordName) showChordDetails(chordName, chordName.includes("b"));
});
closeChordPickerButton.addEventListener("click", closeChordPicker);
chordPickerDialog.addEventListener("close", () => {
  lastChordPickerTrigger?.focus();
});
chordPickerDialog.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  event.preventDefault();
  closeChordPicker();
});
chordPickerDialog.addEventListener("cancel", event => {
  event.preventDefault();
  closeChordPicker();
});

try {
  const storedSpelling = window.sessionStorage.getItem("chordshift-spelling");
  if (["auto", "sharps", "flats"].includes(storedSpelling)) {
    spellingInputs.forEach(input => { input.checked = input.value === storedSpelling; });
  }
} catch { /* keep Auto when storage is unavailable */ }

try {
  const storedView = window.sessionStorage.getItem("chordshift-explorer-view");
  if (["piano", "guitar"].includes(storedView)) activeInstrumentView = storedView;
} catch { /* keep Piano selected */ }
setInstrumentView(activeInstrumentView);

spellingInputs.forEach(input => input.addEventListener("change", () => {
  if (!input.checked) return;
  stopPlayback();
  try { window.sessionStorage.setItem("chordshift-spelling", input.value); } catch { /* keep current selection */ }
  if (libraryState.initialized) renderLibrary(true);
}));

librarySearchInput.addEventListener("input", () => {
  libraryState.search = librarySearchInput.value;
  libraryClearSearchButton.hidden = !libraryState.search;
  renderLibraryResults();
});

libraryClearSearchButton.addEventListener("click", () => {
  clearLibrarySearch();
});

librarySpellingInputs.forEach(input => input.addEventListener("change", () => {
  if (input.checked) setLibrarySpelling(input.value === "flats");
}));

libraryEmptyClearButton.addEventListener("click", clearLibrarySearch);
window.addEventListener("resize", () => {
  if (!libraryState.initialized || activePage !== "library") return;
  placeLibraryDetailPanel(libraryFamilySections.querySelector(".library-result-card.is-selected"));
});

function restoreRadioSelection(inputs, storageKey, allowedValues) {
  try {
    const storedValue = window.sessionStorage.getItem(storageKey);
    if (allowedValues.includes(storedValue)) {
      inputs.forEach(input => { input.checked = input.value === storedValue; });
    }
  } catch { /* use the checked HTML default */ }
}

function rememberRadioSelection(inputs, storageKey) {
  inputs.forEach(input => input.addEventListener("change", () => {
    if (!input.checked) return;
    stopPlayback();
    try { window.sessionStorage.setItem(storageKey, input.value); } catch { /* keep the DOM selection */ }
  }));
}

function storeProgressionSetting(key, value) {
  try { window.sessionStorage.setItem(key, String(value)); }
  catch { /* retain the current in-memory setting */ }
}

function queueProgressionRestart(wasPlaying) {
  if (!wasPlaying) return;
  if (progressionTempoRestartTimer !== null) window.clearTimeout(progressionTempoRestartTimer);
  progressionTempoRestartTimer = window.setTimeout(() => {
    progressionTempoRestartTimer = null;
    if (lastTransposition?.transposedChords.length) playFullProgression();
  }, 120);
}

function setProgressionTempo(value, { restart = false } = {}) {
  const wasPlaying = Boolean(activePlayback?.isProgression);
  const restartPending = progressionTempoRestartTimer !== null;
  if (wasPlaying) stopPlayback();
  const tempo = clampProgressionTempo(value);
  progressionPlaybackState.tempo = tempo;
  progressionTempoInput.value = String(tempo);
  progressionTempoRange.value = String(tempo);
  storeProgressionSetting("chordshift-progression-tempo-bpm", tempo);
  if (restart) queueProgressionRestart(wasPlaying || restartPending);
}

function handleProgressionChoice(inputs, stateKey, storageKey, transform = value => value, { renderSequence = false } = {}) {
  inputs.forEach(input => input.addEventListener("change", () => {
    if (!input.checked) return;
    const wasPlaying = Boolean(activePlayback?.isProgression);
    if (wasPlaying) stopPlayback();
    progressionPlaybackState[stateKey] = transform(input.value);
    storeProgressionSetting(storageKey, input.value);
    updateProgressionPatternAvailability();
    if (renderSequence) renderProgressionSequence();
    else updateProgressionPlayerControls();
    queueProgressionRestart(wasPlaying);
  }));
}

restoreRadioSelection(playbackModeInputs, "chordshift-playback-mode", ["chord", "arpeggio"]);
restoreRadioSelection(pianoToneInputs, "chordshift-piano-tone", ["soft", "bright"]);
restoreRadioSelection(guitarToneInputs, "chordshift-guitar-tone", ["acoustic", "mellow", "bright"]);
restoreRadioSelection(pianoArpeggioSpeedInputs, "chordshift-piano-arpeggio-speed", ["slow", "medium", "fast"]);
restoreRadioSelection(guitarArpeggioSpeedInputs, "chordshift-guitar-arpeggio-speed", ["slow", "medium", "fast"]);
restoreRadioSelection(guitarStrumSpeedInputs, "chordshift-guitar-strum-speed", ["slow", "medium", "fast"]);
restoreRadioSelection(guitarDirectionInputs, "chordshift-guitar-direction", ["down", "up"]);
restoreRadioSelection(progressionInstrumentInputs, "chordshift-progression-instrument", ["piano", "guitar"]);
restoreRadioSelection(progressionPatternInputs, "chordshift-progression-pattern", ["chords", "arpeggio", "strum"]);
restoreRadioSelection(progressionBeatsInputs, "chordshift-progression-beats", ["1", "2", "4"]);
restoreRadioSelection(progressionSourceInputs, "chordshift-progression-source", ["transposed", "original"]);
try {
  setProgressionTempo(window.sessionStorage.getItem("chordshift-progression-tempo-bpm") ?? 100);
  progressionLoopInput.checked = window.sessionStorage.getItem("chordshift-progression-loop") === "true";
} catch { setProgressionTempo(100); }
progressionPlaybackState.instrument = getSelectedAudioValue(progressionInstrumentInputs, "piano");
progressionPlaybackState.pattern = getSelectedAudioValue(progressionPatternInputs, "chords");
progressionPlaybackState.beatsPerChord = Number(getSelectedAudioValue(progressionBeatsInputs, "4"));
progressionPlaybackState.source = getSelectedAudioValue(progressionSourceInputs, "transposed");
progressionPlaybackState.loop = progressionLoopInput.checked;
updateProgressionPatternAvailability();
rememberRadioSelection(pianoToneInputs, "chordshift-piano-tone");
rememberRadioSelection(guitarToneInputs, "chordshift-guitar-tone");
rememberRadioSelection(pianoArpeggioSpeedInputs, "chordshift-piano-arpeggio-speed");
rememberRadioSelection(guitarArpeggioSpeedInputs, "chordshift-guitar-arpeggio-speed");
rememberRadioSelection(guitarStrumSpeedInputs, "chordshift-guitar-strum-speed");
rememberRadioSelection(guitarDirectionInputs, "chordshift-guitar-direction");
handleProgressionChoice(progressionInstrumentInputs, "instrument", "chordshift-progression-instrument");
handleProgressionChoice(progressionPatternInputs, "pattern", "chordshift-progression-pattern");
handleProgressionChoice(progressionBeatsInputs, "beatsPerChord", "chordshift-progression-beats", Number);
handleProgressionChoice(progressionSourceInputs, "source", "chordshift-progression-source", value => value, { renderSequence: true });
progressionTempoMinus.addEventListener("click", () => setProgressionTempo(progressionPlaybackState.tempo - 5, { restart: true }));
progressionTempoPlus.addEventListener("click", () => setProgressionTempo(progressionPlaybackState.tempo + 5, { restart: true }));
progressionTempoInput.addEventListener("change", () => setProgressionTempo(progressionTempoInput.value, { restart: true }));
progressionTempoRange.addEventListener("input", () => setProgressionTempo(progressionTempoRange.value, { restart: true }));
progressionLoopInput.addEventListener("change", () => {
  progressionPlaybackState.loop = progressionLoopInput.checked;
  storeProgressionSetting("chordshift-progression-loop", progressionPlaybackState.loop);
});

try {
  soundSettings.open = window.sessionStorage.getItem("chordshift-sound-settings-open") === "true";
} catch { /* keep Sound settings collapsed */ }

soundSettings.addEventListener("toggle", () => {
  try {
    window.sessionStorage.setItem("chordshift-sound-settings-open", String(soundSettings.open));
  } catch { /* keep the current disclosure state in the DOM */ }
});

playbackModeInputs.forEach(input => input.addEventListener("change", () => {
  stopPlayback();
  if (input.checked) {
    try { window.sessionStorage.setItem("chordshift-playback-mode", input.value); } catch { /* keep the DOM selection */ }
  }
  updatePlaybackControls();
}));
updatePlaybackControls();

pianoKeys.forEach(key => {
  const pitch = Number(key.dataset.pitch);
  const noteName = SHARPS[((pitch % 12) + 12) % 12];
  const octave = 4 + Math.floor(pitch / 12);
  key.tabIndex = 0;
  key.setAttribute("role", "button");
  key.setAttribute("aria-label", `Play ${noteName}${octave}`);
  key.addEventListener("click", () => playPianoKey(key));
  key.addEventListener("keydown", event => {
    if (event.key !== "Enter" && event.code !== "Space") return;
    event.preventDefault();
    event.stopPropagation();
    playPianoKey(key);
  });
});

piano.classList.add("is-chord-playable");
piano.title = "Click a highlighted key for one note, or the keyboard surround for the full chord";
addPointerPlayback(piano, playPianoChord, ".piano-key, button, a, input, select, summary");
guitarDiagram.classList.add("is-chord-playable");
guitarDiagram.title = "Click a note marker for one string, or the diagram surround for the full voicing";
addPointerPlayback(guitarDiagram, playGuitarChord, ".is-playable, button, a, input, select, summary");

function getPlaybackStorage(storageType) {
  return storageType === "local" ? window.localStorage : window.sessionStorage;
}

function restoreRangeValue(input, storageType, storageKey) {
  try {
    const storage = getPlaybackStorage(storageType);
    const storedValue = storage.getItem(storageKey);
    if (storedValue !== null && Number(storedValue) >= 0 && Number(storedValue) <= 100) {
      input.value = storedValue;
    }
  } catch { /* use the HTML default */ }
}

function rememberRangeValue(input, storageType, storageKey, output = null) {
  const update = () => {
    if (output) output.value = `${input.value}%`;
    try { getPlaybackStorage(storageType).setItem(storageKey, input.value); } catch { /* keep the DOM value */ }
  };
  input.addEventListener("input", update);
  input.addEventListener("change", () => stopPlayback());
  if (output) output.value = `${input.value}%`;
}

restoreRangeValue(pianoVolumeInput, "local", "chordshift-piano-volume");
restoreRangeValue(guitarVolumeInput, "local", "chordshift-guitar-volume");
restoreRangeValue(pianoSustainInput, "session", "chordshift-piano-sustain");
restoreRangeValue(guitarResonanceInput, "session", "chordshift-guitar-resonance");
rememberRangeValue(pianoVolumeInput, "local", "chordshift-piano-volume", pianoVolumeValue);
rememberRangeValue(guitarVolumeInput, "local", "chordshift-guitar-volume", guitarVolumeValue);
rememberRangeValue(pianoSustainInput, "session", "chordshift-piano-sustain");
rememberRangeValue(guitarResonanceInput, "session", "chordshift-guitar-resonance");

document.addEventListener("keydown", event => {
  if (event.code !== "Space" || event.repeat || !currentVoicing || activePage === "home") return;
  if (activePage === "transposer" && resultPanel.hidden) return;
  if (event.target.closest?.("input, textarea, select, button, [contenteditable='true']")) return;
  event.preventDefault();
  playCurrentChord();
});

progressionInput.addEventListener("input", () => {
  stopPlayback();
  clearError();
});

form.addEventListener("submit", event => {
  event.preventDefault();
  stopPlayback();
  if (resultBreakdownRenderTimer !== null) {
    window.clearTimeout(resultBreakdownRenderTimer);
    resultBreakdownRenderTimer = null;
  }
  clearError();
  const text = progressionInput.value.trim();
  if (!text) {
    showError("Enter a chord progression first—for example, C Am F G.");
    progressionInput.focus();
    return;
  }

  const tokens = text.split(/\s+/);
  const chords = tokens.map(token => parseChord(token));
  const invalidIndex = chords.findIndex(chord => chord === null);
  if (invalidIndex !== -1) {
    showError(`“${tokens[invalidIndex]}” isn’t a supported chord. Try forms like C, F#, Bb, Am, C7, Cmaj7, or F#m7.`);
    progressionInput.focus();
    return;
  }

  const spellingPreference = getSelectedAudioValue(spellingInputs, "auto");
  const useFlats = spellingPreference === "flats"
    || (spellingPreference === "auto" && chords.some(chord => chord.root.includes("b")));
  const transposedChords = chords.map(chord => transposeChord(chord, semitones, useFlats));
  resultCardMode = "sounding";
  lastTransposition = {
    originalChords: chords,
    transposedChords,
    useFlats,
    semitones,
    capoRecommendation: null
  };
  originalResult.textContent = chords.map(chord => chord.originalSymbol || chord.normalizedSymbol).join(" ");
  result.textContent = transposedChords.join(" ");
  shiftBadge.textContent = semitones === 0 ? "NO CHANGE" : `${semitones > 0 ? "+" : ""}${semitones} SEMITONES`;
  renderProgressionSequence();
  updateCapoSuggestion(chords, useFlats);
  resultPanel.hidden = false;
  updateProgressionPlayerControls();
  scheduleResultBreakdown(chords, transposedChords, useFlats);
  resultPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

document.querySelector("#copy").addEventListener("click", async event => {
  const button = event.currentTarget;
  try {
    await navigator.clipboard.writeText(result.textContent);
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(result);
    selection.removeAllRanges();
    selection.addRange(range);
    document.execCommand("copy");
    selection.removeAllRanges();
  }
  button.textContent = "Copied!";
  window.setTimeout(() => { button.textContent = "Copy Result"; }, 1400);
});

document.querySelector("#reset").addEventListener("click", () => {
  stopPlayback();
  if (resultBreakdownRenderTimer !== null) {
    window.clearTimeout(resultBreakdownRenderTimer);
    resultBreakdownRenderTimer = null;
  }
  form.reset();
  setSemitones(0);
  setHand("right");
  clearError();
  lastTransposition = null;
  originalResult.textContent = "";
  resultCardMode = "sounding";
  explorerCapoContext = null;
  resultVoicingsGrid.replaceChildren();
  capoSuggestion.replaceChildren();
  resultPanel.hidden = true;
  renderProgressionSequence();
  clearProgressionVisualState();
  try { window.sessionStorage.setItem("chordshift-spelling", "auto"); } catch { /* keep reset state */ }
  showChordDetails("C", false);
  if (libraryState.initialized) renderLibrary(true);
  progressionInput.focus();
});

setSemitones(0);

try {
  const storedChord = JSON.parse(window.sessionStorage.getItem("chordshift-selected-chord"));
  if (storedChord && parseChord(storedChord.chordName)) {
    selectedChordName = storedChord.chordName;
    selectedUseFlats = Boolean(storedChord.useFlats);
  }
} catch { /* use C major */ }

showChordDetails(selectedChordName, selectedUseFlats);
window.addEventListener("hashchange", routeFromHash);
routeFromHash();
