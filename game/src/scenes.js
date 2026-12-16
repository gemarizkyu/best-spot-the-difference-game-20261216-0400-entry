// scenes.js — the six Twinlight rooms, easiest first.
import { sceneClock } from './scene-clock.js';
import { sceneBookshop } from './scene-bookshop.js';
import { sceneBalloon } from './scene-balloon.js';
import { sceneGreenhouse } from './scene-greenhouse.js';
import { sceneMarket } from './scene-market.js';
import { sceneRink } from './scene-rink.js';

export const SCENES = [
  sceneClock,
  sceneBookshop,
  sceneBalloon,
  sceneGreenhouse,
  sceneMarket,
  sceneRink,
];

export const TOTAL_DIFFS = SCENES.reduce((sum, s) => sum + s.diffs.length, 0);
export const DIFFS_PER_ROOM = 7;
