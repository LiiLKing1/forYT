import { customTheme } from "./customTheme.js";
import { dinoWorldTheme } from "./dinoWorldTheme.js";
import { horrorRoomTheme } from "./horrorRoomTheme.js";
import { jungleTheme } from "./jungleTheme.js";
import { prisonTheme } from "./prisonTheme.js";
import { streetTheme } from "./streetTheme.js";
import { survivalArenaTheme } from "./survivalArenaTheme.js";

export const themePacks = {
  street: streetTheme,
  prison: prisonTheme,
  "survival-arena": survivalArenaTheme,
  "horror-room": horrorRoomTheme,
  jungle: jungleTheme,
  "dino-world": dinoWorldTheme,
  custom: customTheme,
};

export function getThemePack(themeId) {
  return themePacks[themeId] || customTheme;
}

