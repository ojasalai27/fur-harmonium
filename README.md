# 🎹 Harmonium — Für Elise

A browser-based harmonium that plays **Für Elise** by Ludwig van Beethoven, built with vanilla HTML, CSS, and the Web Audio API.

## Demo

Open `index.html` in any modern browser — no build step, no dependencies.

## Features

- **Auto-play** the full Für Elise main theme with bass accompaniment
- **Click any key** to play individual notes manually
- **Computer keyboard** support (see layout below)
- **Tempo slider** — range from 40 to 160 BPM
- Authentic reed-organ timbre via sawtooth oscillator + envelope shaping

## Keyboard Map

| Key | Note | Key | Note |
|-----|------|-----|------|
| A   | C4   | W   | C#4  |
| S   | D4   | E   | D#4  |
| D   | E4   | T   | F#4  |
| F   | F4   | Y   | G#4  |
| G   | G4   | U   | A#4  |
| H   | A4   | O   | C#5  |
| J   | B4   | P   | D#5  |
| K   | C5   |     |      |
| L   | D5   |     |      |
| ;   | E5   |     |      |

## Files

```
harmonium-fur-elise/
├── index.html      # Main page
├── style.css       # Styling & instrument design
├── harmonium.js    # Audio engine & score data
└── README.md
```

## How it works

The audio engine uses the **Web Audio API**:
- `OscillatorNode` with `sawtooth` type for the reedy harmonium tone
- `GainNode` with ADSR-style envelope (attack + release ramps)
- Notes are scheduled ahead of time using `AudioContext.currentTime` for precise timing

The score is encoded as arrays of `[note, beat, duration]` tuples, played back against a BPM-derived beat duration.

## License

MIT — free to use, modify, and share.
