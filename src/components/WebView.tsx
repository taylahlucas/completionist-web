import * as React from "react";
import "../assets/global.css";
import ImageDescription from "../components/ImageDescription";
import { gameImageMap, gameMapKey } from "../utils/imageMap";
import { gameNames } from "../utils/constants";
import Button from "../components/Button";
import appIcon from "../assets/images/app-icon.png";
import appStoreFilled from "../assets/images/app-store-filled.png";
import googlePlayFilled from "../assets/images/google-play-filled.png";
import trackGames from "../assets/images/track-games.png";
import { PageViewProps } from "../utils/types";

const achievementCategories = [
  {
    label: "Quests",
    done: 63,
    total: 512,
    pct: 13,
    color: "var(--accent-light-violet)",
    icon: "trophy",
  },
  {
    label: "Collectables",
    done: 34,
    total: 247,
    pct: 14,
    color: "var(--accent-red)",
    icon: "controller",
  },
  {
    label: "Locations",
    done: 20,
    total: 438,
    pct: 5,
    color: "var(--accent-green)",
    icon: "pin",
  },
  {
    label: "Miscellaneous",
    done: 20,
    total: 833,
    pct: 3,
    color: "var(--accent-gold)",
    icon: "star",
  },
] as const;

const AchievementIcon = ({
  name,
}: {
  name: (typeof achievementCategories)[number]["icon"];
}) => {
  if (name === "trophy") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8 4h8v3a4 4 0 0 1-8 0V4Z" />
        <path d="M8 6H5.5A2.5 2.5 0 0 0 8 10.5M16 6h2.5A2.5 2.5 0 0 1 16 10.5" />
        <path d="M12 11v2.5M9 20h6M10 17.5h4l-.6-4h-2.8l-.6 4Z" />
      </svg>
    );
  }
  if (name === "controller") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 9h10a4 4 0 0 1 3.8 5.2l-.8 2.3A3 3 0 0 1 14.3 18l-1.1-1.6h-2.4L9.7 18a3 3 0 0 1-5.7-1.5l-.8-2.3A4 4 0 0 1 7 9Z" />
        <path d="M8 13H6m1-1v2M16.5 12.5h.01M18.5 14.5h.01" />
      </svg>
    );
  }
  if (name === "pin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" />
        <circle cx="12" cy="11" r="2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m12 3 2.4 5.2L20 9.1l-4 3.9.9 5.6L12 16.2 7.1 18.6 8 13 4 9.1l5.6-.9L12 3Z" />
    </svg>
  );
};

const Wordmark = ({ linked = false }: { linked?: boolean }) => {
  const content = (
    <>
      <img className="logo-mark" src={appIcon} alt="" width={32} height={32} />
      <span>
        Completionist<span className="dot">.</span>
      </span>
    </>
  );

  if (linked) {
    return (
      <a className="wordmark" href="#top">
        {content}
      </a>
    );
  }

  return <span className="wordmark">{content}</span>;
};

const contactEmail = "admin@completionist.co";
const contactReasons = ["Request a game", "Report a problem"] as const;

const ContactForm = () => {
  const [reason, setReason] =
    React.useState<(typeof contactReasons)[number]>("Request a game");
  const [description, setDescription] = React.useState("");

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const href = `mailto:${contactEmail}?subject=${encodeURIComponent(reason)}&body=${encodeURIComponent(description.trim())}`;
    window.location.href = href;
  };

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <label>
        Reason
        <select
          value={reason}
          onChange={(event) =>
            setReason(event.target.value as (typeof contactReasons)[number])
          }
        >
          {contactReasons.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
      <label>
        Description
        <textarea
          required
          rows={5}
          value={description}
          placeholder="Tell us the game title, or describe the problem."
          onChange={(event) => setDescription(event.target.value)}
        />
      </label>
      <button className="btn btn--primary" type="submit">
        Send
      </button>
    </form>
  );
};

const StoreButtons = ({ compact = false }: { compact?: boolean }) => (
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

const GameScroller = ({ games }: { games: gameMapKey[] }) => {
  const gridRef = React.useRef<HTMLDivElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [thumb, setThumb] = React.useState({ width: 100, left: 0 });

  const syncThumb = React.useCallback(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const { clientWidth, scrollWidth, scrollLeft } = grid;
    if (scrollWidth <= clientWidth) {
      setThumb({ width: 100, left: 0 });
      return;
    }
    const width = (clientWidth / scrollWidth) * 100;
    const maxScroll = scrollWidth - clientWidth;
    const left = (scrollLeft / maxScroll) * (100 - width);
    setThumb({ width, left });
  }, []);

  React.useEffect(() => {
    syncThumb();
    window.addEventListener("resize", syncThumb);
    return () => window.removeEventListener("resize", syncThumb);
  }, [syncThumb, games]);

  const scrollFromPointer = (clientX: number) => {
    const grid = gridRef.current;
    const track = trackRef.current;
    if (!grid || !track) return;
    const rect = track.getBoundingClientRect();
    const maxScroll = grid.scrollWidth - grid.clientWidth;
    const thumbWidth = rect.width * (grid.clientWidth / grid.scrollWidth);
    const travel = rect.width - thumbWidth;
    const ratio =
      travel <= 0 ? 0 : (clientX - rect.left - thumbWidth / 2) / travel;
    grid.scrollLeft = Math.min(1, Math.max(0, ratio)) * maxScroll;
  };

  return (
    <>
      <div
        className="game-grid"
        ref={gridRef}
        tabIndex={0}
        aria-label="Available games"
        onScroll={syncThumb}
      >
        {games.map((game) => (
          <article className="game-tile" key={game}>
            <img
              className={game === "fallout3" ? "bleed-corners" : undefined}
              src={gameImageMap[game]}
              alt=""
            />
            <span>{gameNames[game]}</span>
          </article>
        ))}
      </div>
      {thumb.width < 100 && (
        <div
          className="game-scrollbar"
          ref={trackRef}
          onPointerDown={(event) => {
            event.preventDefault();
            scrollFromPointer(event.clientX);
            const move = (pointerEvent: PointerEvent) =>
              scrollFromPointer(pointerEvent.clientX);
            const stop = () => {
              window.removeEventListener("pointermove", move);
              window.removeEventListener("pointerup", stop);
            };
            window.addEventListener("pointermove", move);
            window.addEventListener("pointerup", stop);
          }}
        >
          <div
            className="game-scrollbar-thumb"
            style={{ width: `${thumb.width}%`, left: `${thumb.left}%` }}
          />
        </div>
      )}
    </>
  );
};

const WebView = ({
  heading,
  title,
  subtitle,
  availableGames,
  features,
}: PageViewProps) => (
  <main className="page" id="top">
    <header className="nav">
      <Wordmark linked />
      <nav className="nav-links" aria-label="Page">
        <a href="#games">Games</a>
        <a href="#features">Features</a>
        <a href="#contact">Contact</a>
      </nav>
      <div className="nav-actions">
        <StoreButtons compact />
      </div>
    </header>

    <section className="hero">
      <div>
        <p className="kicker">In-game progress tracking</p>
        <p className="eyebrow">{heading}</p>
        <h1>
          {title.replace(".", "")}
          <span className="dot">.</span>
        </h1>
        <p className="lede">{subtitle}</p>
        <div className="cta-row">
          <StoreButtons />
        </div>
      </div>

      <div className="hero-stage">
        <div className="device">
          <img src={trackGames} alt="Quest list inside the Completionist app" />
        </div>
        <aside className="float-card" aria-label="Achievements progress">
          <div className="achieve-ring">
            <svg viewBox="0 0 72 72" aria-hidden="true">
              <circle className="ring-track" cx="36" cy="36" r="26" />
              <circle className="ring-value" cx="36" cy="36" r="26" />
            </svg>
            <strong>7%</strong>
          </div>
          <p className="achieve-count">137 / 2,030</p>
          <div className="achieve-list">
            {achievementCategories.map((item, index) => (
              <div
                className="achieve-item"
                key={item.label}
                style={{ animationDelay: `${0.35 + index * 0.12}s` }}
              >
                <div className="achieve-top">
                  <span className="achieve-icon" style={{ color: item.color }}>
                    <AchievementIcon name={item.icon} />
                  </span>
                  <span className="achieve-copy">
                    <span className="achieve-label">{item.label}</span>
                    <span className="achieve-fraction">
                      {item.done} / {item.total}
                    </span>
                  </span>
                  <span className="achieve-pct">{item.pct}%</span>
                </div>
                <div className="track">
                  <span
                    className="fill"
                    style={{
                      width: `${item.pct}%`,
                      background: item.color,
                      animationDelay: `${0.55 + index * 0.12}s`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>

    <section className="section" id="games">
      <div className="section-head">
        <h2>Available Games</h2>
      </div>
      <GameScroller games={availableGames} />
      <p className="request-game">
        Don't see your game?{" "}
        <a className="text-link" href="#contact">
          Request one here
        </a>
      </p>
    </section>

    <section className="section" id="features">
      <div className="section-head">
        <h2>Features</h2>
      </div>
      <div className="features">
        {features.map((feature, index) => (
          <ImageDescription
            key={feature.id}
            id={feature.id}
            title={feature.title}
            description={feature.description}
            index={index}
          />
        ))}
      </div>
    </section>

    <section className="section" id="contact">
      <div className="section-head">
        <h2>Contact</h2>
      </div>
      <div className="contact-card">
        <h3>Request a game</h3>
        <p>
          Send a game title or report a problem. This opens an email to{" "}
          {contactEmail}.
        </p>
        <ContactForm />
      </div>
    </section>

    <section className="closing">
      <h2>
        Your game tracking journey starts here<span className="dot">.</span>
      </h2>
      <p className="lede">{subtitle}</p>
      <div className="cta-row">
        <StoreButtons />
      </div>
    </section>

    <footer className="footer">
      <div className="footer-brand">
        <Wordmark />
        <p>Track quests, collectables, locations, and more.</p>
      </div>
      <p className="footer-legal">
        © 2025{" "}
        <a href="https://www.ttechdesignsltd.co/">TTech Designs Ltd.</a> All
        rights reserved.
      </p>
    </footer>
  </main>
);

export default WebView;
