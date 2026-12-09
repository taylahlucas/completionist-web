import { gameMapKey } from "./imageMap";
import { Feature } from "./types";

export enum gameNames {
	"elden-ring" = "Elden Ring",
	fallout3 = "Fallout 3",
	fallout4 = "Fallout 4",
	"red-dead-redemption" = "Red Dead Redemption",
	skyrim = "Skyrim",
	witcher3 = "Witcher 3",
}

export const availableGames: gameMapKey[] = (
	Object.keys(gameNames) as gameMapKey[]
).sort((a, b) => gameNames[a].localeCompare(gameNames[b]));

export const features: Feature[] = [
	{
		id: 'game-selection',
		title: 'Game Selection',
		description: 'Search your library, keep the games you are playing active, and add new ones when you want to track them.'
	},
	{
		id: 'track-games',
		title: 'In-Game Progress Tracking',
		description: 'Track quests, collectables, locations and miscellaneous items from your favourite games.'
	},
	{
		id: 'achievements',
		title: 'Achievements',
		description: 'View overall progress and link your steam account to view your steam achievements!'
	},
	{
		id: 'wiki-long-press',
		title: 'Item Wiki',
		description: 'Long-press an item to show the wiki for that item.'
	},
	{
		id: 'change-settings',
		title: 'Customizable Tracking',
		description: 'Customize what counts towards your Completionist goal!'
	}
]