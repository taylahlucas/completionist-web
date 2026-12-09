import * as React from "react";
import { Link, HeadFC, PageProps } from "gatsby";
import "../assets/global.css";
import appIcon from "../assets/images/app-icon.png";

const NotFoundPage: React.FC<PageProps> = () => {
	return (
		<main className="not-found">
			<div className="not-found-card">
				<span className="wordmark" style={{ justifyContent: "center" }}>
					<img className="logo-mark" src={appIcon} alt="" width={32} height={32} />
					<span>
						Completionist<span className="dot">.</span>
					</span>
				</span>
				<h1>Page not found</h1>
				<p>That page isn’t part of the journey.</p>
				<Link className="text-link" to="/">
					Back to Completionist
				</Link>
			</div>
		</main>
	);
};

export default NotFoundPage;

export const Head: HeadFC = () => (
	<>
		<title>Page not found · Completionist</title>
		<link rel="icon" href="/favicon.png" type="image/png" />
		<link rel="preconnect" href="https://fonts.googleapis.com" />
		<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
		<link
			href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap"
			rel="stylesheet"
		/>
	</>
);
