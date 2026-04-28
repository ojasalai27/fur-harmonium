// ─── Grille decoration ───────────────────────────────────────────────────────
const grille = document.getElementById('grille');
for (let i = 0; i < 44; i++) {
  const s = document.createElement('span');
  grille.appendChild(s);
}

// ─── Web Audio ───────────────────────────────────────────────────────────────
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let ctx = null;
function getCtx() {
  if (!ctx) ctx = new AudioCtx();
  return ctx;
}

function playNote(freq, startTime, duration, vol = 0.18) {
  const ac = getCtx();
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(freq, startTime);
  gain.gain.setValueAtTime(0, startTime);
  gain.gain.linearRampToValueAtTime(vol, startTime + 0.02);
  gain.gain.setValueAtTime(vol, startTime + duration - 0.04);
  gain.gain.linearRampToValueAtTime(0, startTime + duration);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.05);
}

// ─── Note frequency table ─────────────────────────────────────────────────────
const noteFreq = {
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196, A3: 220, B3: 246.94,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392, A4: 440, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880, B5: 987.77,
  Cs4: 277.18, Ds4: 311.13, Fs4: 369.99, Gs4: 415.3, As4: 466.16,
  Cs3: 138.59, Ds3: 155.56, Fs3: 184.99, Gs3: 207.65, As3: 233.08,
  Cs5: 554.37, Ds5: 622.25, Fs5: 739.99, Gs5: 830.61, As5: 932.33,
};

// ─── Für Elise score [note, beat, duration_beats] ────────────────────────────
const furElise = [
  ['E5', 0, 0.5], ['Ds5', 0.5, 0.5], ['E5', 1, 0.5], ['Ds5', 1.5, 0.5],
  ['E5', 2, 0.5], ['B4', 2.5, 0.5], ['D5', 3, 0.5], ['C5', 3.5, 0.5],
  ['A4', 4, 1.5], ['C4', 5.5, 0.5], ['E4', 6, 0.5], ['A4', 6.5, 0.5],
  ['B4', 7, 1.5], ['E4', 8.5, 0.5], ['Gs4', 9, 0.5], ['B4', 9.5, 0.5],
  ['C5', 10, 1.5], ['E4', 11.5, 0.5], ['E5', 12, 0.5], ['Ds5', 12.5, 0.5],
  ['E5', 13, 0.5], ['Ds5', 13.5, 0.5], ['E5', 14, 0.5], ['B4', 14.5, 0.5],
  ['D5', 15, 0.5], ['C5', 15.5, 0.5],
  ['A4', 16, 1.5], ['C4', 17.5, 0.5], ['E4', 18, 0.5], ['A4', 18.5, 0.5],
  ['B4', 19, 1.5], ['E4', 20.5, 0.5], ['C5', 21, 0.5], ['B4', 21.5, 0.5],
  ['A4', 22, 3],
];

const furEliseBass = [
  ['A3', 4, 1], ['E3', 4, 1], ['A3', 5, 0.5], ['C4', 5, 0.5],
  ['E4', 6, 0.5], ['A3', 6, 0.5], ['A3', 6.5, 0.5],
  ['E3', 7, 1], ['B3', 7, 1], ['E3', 8, 0.5],
  ['E4', 9, 0.5], ['Gs3', 9, 0.5], ['E4', 9.5, 0.5],
  ['A3', 10, 1], ['E3', 10, 1], ['A3', 11, 0.5],
  ['E5', 12, 0.5],
  ['A3', 16, 1], ['E3', 16, 1], ['A3', 17, 0.5], ['C4', 17, 0.5],
  ['E4', 18, 0.5], ['A3', 18, 0.5],
  ['E3', 19, 1], ['B3', 19, 1], ['E3', 20, 0.5],
  ['A3', 22, 2], ['E3', 22, 2],
];

// ─── Keyboard layout ──────────────────────────────────────────────────────────
const whiteNotes = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'F5'];
const blackNotes = { 1: 'Cs4', 2: 'Ds4', 4: 'Fs4', 5: 'Gs4', 6: 'As4', 8: 'Cs5', 9: 'Ds5' };
const blackOffsets = { 1: 24, 2: 62, 4: 138, 5: 176, 6: 214, 8: 290, 9: 328 };

function buildKeyboard() {
  const wrap = document.getElementById('keyboard-wrap');
  const row = document.createElement('div');
  row.className = 'keys-row';

  whiteNotes.forEach((note, i) => {
    const k = document.createElement('div');
    k.className = 'white-key';
    k.dataset.note = note;
    k.textContent = note.replace(/\d/, '');
    k.addEventListener('mousedown', () => triggerKey(note));
    row.appendChild(k);
  });

  Object.entries(blackOffsets).forEach(([i, left]) => {
    const note = blackNotes[i];
    const k = document.createElement('div');
    k.className = 'black-key';
    k.dataset.note = note;
    k.style.left = left + 'px';
    k.addEventListener('mousedown', () => triggerKey(note));
    row.appendChild(k);
  });

  wrap.appendChild(row);
}
buildKeyboard();

// ─── Keyboard interaction ─────────────────────────────────────────────────────
function triggerKey(note) {
  if (!noteFreq[note]) return;
  const ac = getCtx();
  playNote(noteFreq[note], ac.currentTime, 0.5, 0.2);
  flashKey(note, 300);
}

function flashKey(note, ms) {
  const el = document.querySelector(`[data-note="${note}"]`);
  if (el) {
    el.classList.add('playing');
    setTimeout(() => el.classList.remove('playing'), ms);
  }
}

// ─── Playback ─────────────────────────────────────────────────────────────────
let allTimeouts = [];
let isPlaying = false;
let bpm = 76;

function updateTempo(v) {
  bpm = parseInt(v);
  document.getElementById('tempoVal').textContent = v + ' BPM';
}

function playFurElise() {
  stopMusic();
  isPlaying = true;
  document.getElementById('status').textContent = 'Playing…';

  const ac = getCtx();
  const beatDur = 60 / bpm;
  const startT = ac.currentTime + 0.1;
  const allNotes = [...furElise, ...furEliseBass];
  const maxBeat = Math.max(...allNotes.map(n => n[1] + n[2]));
  const melodySet = new Set(furElise.map(n => n[0] + '_' + n[1]));

  allNotes.forEach(([note, beat, dur]) => {
    if (!noteFreq[note]) return;
    const t = startT + beat * beatDur;
    const isMelody = melodySet.has(note + '_' + beat);
    playNote(noteFreq[note], t, dur * beatDur * 0.9, isMelody ? 0.15 : 0.09);
    const delay = beat * beatDur * 1000;
    const to = setTimeout(() => {
      if (isPlaying) flashKey(note, dur * beatDur * 900);
    }, delay + 100);
    allTimeouts.push(to);
  });

  const totalMs = (maxBeat * beatDur + 0.5) * 1000;
  const endTo = setTimeout(() => {
    if (isPlaying) {
      isPlaying = false;
      document.getElementById('status').textContent = 'Finished ✓';
    }
  }, totalMs + 200);
  allTimeouts.push(endTo);
}

function stopMusic() {
  isPlaying = false;
  allTimeouts.forEach(t => clearTimeout(t));
  allTimeouts = [];
  if (ctx) { try { ctx.close(); } catch (e) {} ctx = null; }
  document.getElementById('status').textContent = 'Stopped';
  document.querySelectorAll('.playing').forEach(el => el.classList.remove('playing'));
}

// ─── Computer keyboard support ────────────────────────────────────────────────
const keyMap = {
  'a': 'C4', 'w': 'Cs4', 's': 'D4', 'e': 'Ds4', 'd': 'E4',
  'f': 'F4', 't': 'Fs4', 'g': 'G4', 'y': 'Gs4', 'h': 'A4',
  'u': 'As4', 'j': 'B4', 'k': 'C5', 'o': 'Cs5', 'l': 'D5',
  'p': 'Ds5', ';': 'E5',
};
document.addEventListener('keydown', e => {
  if (e.repeat) return;
  const note = keyMap[e.key];
  if (note) triggerKey(note);
});
