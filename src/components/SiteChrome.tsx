import * as React from "react";
import { Link } from "gatsby";
import Button from "./Button";
import appIcon from "../assets/images/app-icon.png";
import appStoreFilled from "../assets/images/app-store-filled.png";
import googlePlayFilled from "../assets/images/google-play-filled.png";

const Wordmark = () => (
	<a className="wordmark" href="/#top">
		<img className="logo-mark" src={appIcon} alt="" width={32} height={32} />
		<span>
			Completionist<span className="dot">.</span>
		</span>
	</a>
);

export const StoreButtons = ({ compact = false }: { compact?: boolean }) => (
	<>
		<Button
			title="App Store"
			icon={appStoreFilled}
			variant="primary"
			compact={compact}
			disabled
			note="Coming soon"
		/>
		<Button
			title="Google Play"
			icon={googlePlayFilled}
			variant="secondary"
			compact={compact}
			disabled
			note="Coming soon"
		/>
	</>
);

const navLinks = [
	{ href: "/#games", label: "Games" },
	{ href: "/#features", label: "Features" },
	{ href: "/#contact", label: "Contact" },
	{ href: "/privacy", label: "Privacy" },
] as const;

const SiteHeader = ({ current }: { current?: "privacy" }) => (
	<header className="nav">
		<Wordmark />
		<nav className="nav-links" aria-label="Page">
			{navLinks.map((link) =>
				link.href === "/privacy" ? (
					<Link
						key={link.href}
						to={link.href}
						aria-current={current === "privacy" ? "page" : undefined}
					>
						{link.label}
					</Link>
				) : (
					<a key={link.href} href={link.href}>
						{link.label}
					</a>
				),
			)}
		</nav>
		<div className="nav-actions">
			<StoreButtons compact />
		</div>
	</header>
);

const SiteFooter = () => (
	<footer className="footer">
		<div className="footer-brand">
			<Wordmark />
			<p>Track quests, collectables, locations, and more.</p>
		</div>
		<p className="footer-legal">
			© 2025 <a href="https://www.ttechdesignsltd.co/">TTech Designs Ltd.</a> All
			rights reserved. · <Link to="/privacy">Privacy</Link>
		</p>
	</footer>
);

export { SiteHeader, SiteFooter };
