import * as Tone from "tone";

export async function createSfxKit() {
  await Tone.start();

  const whoosh = new Tone.NoiseSynth({
    noise: { type: "white" },
    envelope: { attack: 0.01, decay: 0.14, sustain: 0, release: 0.08 },
  }).toDestination();

  const ping = new Tone.Synth({
    oscillator: { type: "triangle" },
    envelope: { attack: 0.005, decay: 0.09, sustain: 0.05, release: 0.08 },
  }).toDestination();

  const footstep = new Tone.MembraneSynth({
    pitchDecay: 0.02,
    octaves: 2,
    envelope: { attack: 0.001, decay: 0.09, sustain: 0, release: 0.05 },
  }).toDestination();

  const play = (name) => {
    const time = Tone.now();
    if (name === "jump") whoosh.triggerAttackRelease("16n", time, 0.18);
    if (name === "duck") whoosh.triggerAttackRelease("32n", time, 0.12);
    if (name === "warning") ping.triggerAttackRelease("C5", "16n", time, 0.18);
    if (name === "level") ping.triggerAttackRelease("G4", "8n", time, 0.22);
    if (name === "mission") ping.triggerAttackRelease("E4", "8n", time, 0.18);
    if (name === "pass") ping.triggerAttackRelease("A4", "32n", time, 0.12);
    if (name === "footstep") footstep.triggerAttackRelease("C2", "32n", time, 0.1);
  };

  return {
    play,
    dispose() {
      whoosh.dispose();
      ping.dispose();
      footstep.dispose();
    },
  };
}

