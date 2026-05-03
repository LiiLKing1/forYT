import * as Tone from "tone";

const MOOD_PRESETS = {
  street: {
    scale: ["C3", "G3", "A3", "E4"],
    bpm: 116,
    synth: "pluck",
  },
  prison: {
    scale: ["D2", "A2", "C3", "F3"],
    bpm: 96,
    synth: "pulse",
  },
  "survival-arena": {
    scale: ["E2", "B2", "D3", "G3"],
    bpm: 122,
    synth: "pulse",
  },
  "horror-room": {
    scale: ["F2", "C3", "Db3", "Ab3"],
    bpm: 72,
    synth: "drone",
  },
  jungle: {
    scale: ["G2", "D3", "E3", "B3"],
    bpm: 104,
    synth: "pluck",
  },
  "dino-world": {
    scale: ["C2", "G2", "Bb2", "Eb3"],
    bpm: 88,
    synth: "pulse",
  },
  custom: {
    scale: ["C3", "Eb3", "G3", "Bb3"],
    bpm: 100,
    synth: "pluck",
  },
};

function createSynth(type) {
  if (type === "drone") {
    return new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: "sine" },
      envelope: { attack: 1.2, decay: 0.2, sustain: 0.45, release: 1.8 },
    });
  }

  if (type === "pulse") {
    return new Tone.MembraneSynth({
      pitchDecay: 0.04,
      octaves: 4,
      envelope: { attack: 0.001, decay: 0.24, sustain: 0.02, release: 0.4 },
    });
  }

  return new Tone.PluckSynth({
    attackNoise: 0.8,
    dampening: 3800,
    resonance: 0.7,
  });
}

export async function createProceduralMusic(themeId) {
  await Tone.start();
  const preset = MOOD_PRESETS[themeId] || MOOD_PRESETS.custom;
  const reverb = new Tone.Reverb({ decay: 2.2, wet: 0.18 }).toDestination();
  const delay = new Tone.FeedbackDelay("8n", 0.18).connect(reverb);
  const synth = createSynth(preset.synth).connect(delay);
  const lowPulse = new Tone.MembraneSynth({
    pitchDecay: 0.06,
    envelope: { attack: 0.001, decay: 0.28, sustain: 0.01, release: 0.2 },
  }).toDestination();

  Tone.Transport.bpm.value = preset.bpm;

  let step = 0;
  const melody = new Tone.Loop((time) => {
    const note = preset.scale[step % preset.scale.length];
    if (preset.synth === "pulse") {
      synth.triggerAttackRelease(note, "16n", time, 0.42);
    } else if (preset.synth === "drone") {
      synth.triggerAttackRelease([preset.scale[0], preset.scale[2]], "2n", time, 0.22);
    } else {
      synth.triggerAttackRelease(note, "8n", time, 0.38);
    }
    step += 1;
  }, "4n");

  const rhythm = new Tone.Loop((time) => {
    lowPulse.triggerAttackRelease(preset.scale[0], "16n", time, 0.28);
  }, "2n");

  melody.start(0);
  rhythm.start(0);
  Tone.Transport.start();

  return () => {
    melody.dispose();
    rhythm.dispose();
    synth.dispose();
    lowPulse.dispose();
    delay.dispose();
    reverb.dispose();
    Tone.Transport.stop();
    Tone.Transport.cancel();
  };
}

