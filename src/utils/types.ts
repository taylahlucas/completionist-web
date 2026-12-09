import { gameMapKey, imageMapKey, videoMapKey } from "./imageMap";

export interface Feature {
	id: imageMapKey | videoMapKey;
	title: string;
	description: string;
}

export interface PageViewProps {
	heading: string;
	title: string;
	subtitle: string;
	availableGames: gameMapKey[];
	features: Feature[];
}
