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

	React.useLayoutEffect(() => {
		const video = frameRef.current?.querySelector("video");
		if (!video) return;

		// WebKit only allows autoplay when muted is a real attribute, set before play().
		video.defaultMuted = true;
		video.muted = true;
		video.loop = true;
		video.playsInline = true;
		video.controls = false;
		video.setAttribute("muted", "");
		video.setAttribute("playsinline", "");
		video.setAttribute("webkit-playsinline", "true");
		video.setAttribute("loop", "");

		let disposed = false;
		let visible = false;
		let blocked = false;
		let playRequest: Promise<void> | undefined;

		const visibleFraction = () => {
			const rect = video.getBoundingClientRect();
			if (rect.height <= 0) return 0;
			const visibleHeight = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
			return Math.max(0, visibleHeight) / rect.height;
		};

		const enoughVisible = () => visibleFraction() >= 0.1;

		const resume = () => {
			if (disposed || blocked || playRequest || document.hidden || !visible) return;
			video.defaultMuted = true;
			video.muted = true;
			const atEnd =
				video.ended ||
				(video.paused &&
					Number.isFinite(video.duration) &&
					video.duration > 0 &&
					video.currentTime >= video.duration - 0.05);
			if (atEnd) video.currentTime = 0;
			if (!video.paused) return;

			const pending = video.play();
			if (!pending) return;
			playRequest = pending;
			const finish = () => {
				if (playRequest === pending) playRequest = undefined;
			};
			pending.then(finish).catch((error: DOMException) => {
				finish();
				if (disposed) return;
				// Keep retrying while the clip is only partly on screen. Latch once
				// most of it is visible and the browser still refuses without a gesture.
				if (error.name === "NotAllowedError" && visibleFraction() >= 0.5) blocked = true;
			});
		};

		const onReady = () => {
			blocked = false;
			resume();
		};

		const onPauseOrEnd = () => {
			if (video.ended) video.currentTime = 0;
			resume();
		};

		const onGesture = () => {
			blocked = false;
			visible = enoughVisible();
			resume();
		};

		const observer = new IntersectionObserver(
			(entries) => {
				const entry = entries[entries.length - 1];
				visible = entry.isIntersecting && entry.intersectionRatio >= 0.1;
				if (visible) {
					blocked = false;
					resume();
				}
			},
			{ threshold: [0, 0.1, 0.5] }
		);
		observer.observe(video);

		visible = enoughVisible();
		resume();

		video.addEventListener("loadedmetadata", onReady);
		video.addEventListener("canplay", onReady);
		video.addEventListener("pause", onPauseOrEnd);
		video.addEventListener("ended", onPauseOrEnd);
		document.addEventListener("visibilitychange", resume);
		window.addEventListener("pageshow", onGesture);
		window.addEventListener("pointerdown", onGesture, true);
		window.addEventListener("keydown", onGesture, true);

		const watchdog = window.setInterval(() => {
			visible = enoughVisible();
			resume();
		}, 500);

		return () => {
			disposed = true;
			window.clearInterval(watchdog);
			observer.disconnect();
			video.removeEventListener("loadedmetadata", onReady);
			video.removeEventListener("canplay", onReady);
			video.removeEventListener("pause", onPauseOrEnd);
			video.removeEventListener("ended", onPauseOrEnd);
			document.removeEventListener("visibilitychange", resume);
			window.removeEventListener("pageshow", onGesture);
			window.removeEventListener("pointerdown", onGesture, true);
			window.removeEventListener("keydown", onGesture, true);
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
