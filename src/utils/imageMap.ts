import trackGames from "../assets/images/track-games.png";
import changeSettings from "../assets/images/change-settings.png";
import achievements from "../assets/images/achievements.png";
import gameSelection from "../assets/images/game-selection.png";
import eldenRing from "../assets/images/elden-ring.png";
import fallout3 from "../assets/images/fallout3.png";
import fallout4 from "../assets/images/fallout4.png";
import redDeadRedemption from "../assets/images/red-dead-redemption.png";
import skyrim from "../assets/images/skyrim.png";
import witcher3 from "../assets/images/witcher3.png";
import wikiLongPress from "../assets/videos/wiki-long-press.mp4";

export type imageMapKey = "track-games" | "change-settings" | "achievements" | "game-selection";

export type gameMapKey =
  | "elden-ring"
  | "fallout3"
  | "fallout4"
  | "red-dead-redemption"
  | "skyrim"
  | "witcher3";

const imageUrl = "/src/assets/images";

export const imageMap = {
  "track-games": trackGames,
  "change-settings": changeSettings,
  achievements: achievements,
  "game-selection": gameSelection,
};

export type videoMapKey = "wiki-long-press";

export const videoMap: Record<videoMapKey, string> = {
  "wiki-long-press": wikiLongPress,
};

export const gameImageMap: Record<gameMapKey, string> = {
  "elden-ring": eldenRing,
  fallout3: fallout3,
  fallout4: fallout4,
  "red-dead-redemption": redDeadRedemption,
  skyrim: skyrim,
  witcher3: witcher3,
};
