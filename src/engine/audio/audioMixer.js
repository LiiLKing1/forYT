import { createProceduralMusic } from "./musicGenerator.js";
import { createSfxKit } from "./sfxGenerator.js";

export async function startAudioMix({ config, themeId }) {
  const cleanups = [];
  let sfx = null;

  if (config.generateMusic) {
    const stopMusic = await createProceduralMusic(themeId);
    cleanups.push(stopMusic);
  }

  if (config.generateSfx) {
    sfx = await createSfxKit();
    cleanups.push(() => sfx.dispose());
  }

  return {
    playSfx(name) {
      sfx?.play(name);
    },
    stop() {
      cleanups.forEach((cleanup) => cleanup());
    },
  };
}

