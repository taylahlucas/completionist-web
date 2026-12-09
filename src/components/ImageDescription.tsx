import * as React from "react";
import { imageMap, imageMapKey, videoMap, videoMapKey } from "../utils/imageMap";

interface ImageDescriptionProps {
	id: imageMapKey | videoMapKey;
	title: string;
	description: string;
	index: number;
}

const isVideo = (id: imageMapKey | videoMapKey): id is videoMapKey => id in videoMap;

const accents = ["violet", "gold", "green"] as const;

const escapeAttr = (value: string) =>
	value
		.replace(/&/g, "&amp;")
		.replace(/"/g, "&quot;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;");

const FeatureVideo = ({ src, label }: { src: string; label: string }) => {
	const frameRef = React.useRef<HTMLDivElement>(null);

	React.useEffect(() => {
		const video = frameRef.current?.querySelector("video");
		if (!video) return;

		let stopped = false;
		const play = () => {
			if (stopped) return;
			video.muted = true;
			video.defaultMuted = true;
			const pending = video.play();
			if (pending) pending.catch(() => undefined);
		};

		play();
		video.addEventListener("loadeddata", play);
		video.addEventListener("canplay", play);
		const observer = new IntersectionObserver((entries) => {
			if (entries.some((entry) => entry.isIntersecting)) play();
		});
		observer.observe(video);

		return () => {
			stopped = true;
			observer.disconnect();
			video.removeEventListener("loadeddata", play);
			video.removeEventListener("canplay", play);
		};
	}, [src]);

	const markup = `<video autoplay muted loop playsinline webkit-playsinline preload="auto" disablepictureinpicture aria-label="${escapeAttr(label)}" src="${escapeAttr(src)}"></video>`;

	return <div ref={frameRef} className="feature-frame" dangerouslySetInnerHTML={{ __html: markup }} />;
};

const ImageDescription = ({ id, title, description, index }: ImageDescriptionProps) => (
	<article className={`feature feature--${accents[index % accents.length]}`}>
		<div className="feature-copy">
			<span className="feature-index">0{index + 1}</span>
			<h3>{title}</h3>
			<p>{description}</p>
		</div>
		{isVideo(id) ? (
			<FeatureVideo src={videoMap[id]} label={title} />
		) : (
			<div className="feature-frame">
				<img src={imageMap[id]} alt={title} />
			</div>
		)}
	</article>
);

export default ImageDescription;
