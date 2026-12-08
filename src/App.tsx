import { useCallback, useEffect, useRef, useState } from "react";
import { playSlideTone, setSoundEnabled } from "./audio";
import { slides, type Actions } from "./slides";
import { DURATION_MS, slideTone, themes } from "./theme";
import "./styles.css";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function LightField() {
  return (
    <>
      <div className="blobs" aria-hidden="true">
        <i className="blob blob-a" />
        <i className="blob blob-b" />
        <i className="blob blob-c" />
        <i className="blob blob-d" />
      </div>
      <div className="ripples ripples-top" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <i key={i} style={{ top: `${i * 26}px`, width: `${100 - i * 6}%`, opacity: 0.9 - i * 0.12 }} />
        ))}
      </div>
      <div className="ripples ripples-bottom" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <i key={i} style={{ bottom: `${i * 26}px`, width: `${100 - i * 6}%`, opacity: 0.9 - i * 0.12 }} />
        ))}
      </div>
    </>
  );
}

function IconPlay() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M8 5.2v13.6L19.2 12 8 5.2z" fill="currentColor" />
    </svg>
  );
}

function IconPause() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M6.5 5h3.5v14H6.5zM14 5h3.5v14H14z" fill="currentColor" />
    </svg>
  );
}

function IconSound({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M4 9.5h3.8L13 5.2v13.6l-5.2-4.3H4v-5z" fill="currentColor" />
      {on ? (
        <path
          d="M16.2 8.2a5.2 5.2 0 0 1 0 7.6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M16.5 9.5l4.5 5M21 9.5l-4.5 5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

export function App() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(false);
  const indexRef = useRef(0);
  const soundRef = useRef(false);
  indexRef.current = index;
  soundRef.current = sound;

  const go = useCallback((n: number) => {
    const count = slides.length;
    setIndex(((n % count) + count) % count);
  }, []);

  const next = useCallback(() => {
    go(indexRef.current + 1);
  }, [go]);

  const prev = useCallback(() => {
    go(indexRef.current - 1);
  }, [go]);

  const start = useCallback(() => {
    setIndex(1);
    setPlaying(true);
  }, []);

  const replay = useCallback(() => {
    setPlaying(false);
    setIndex(0);
  }, []);

  const toggleSound = useCallback(() => {
    const nextOn = !soundRef.current;
    soundRef.current = nextOn;
    setSound(nextOn);
    setSoundEnabled(nextOn);
    if (nextOn) playSlideTone(indexRef.current);
  }, []);

  useEffect(() => {
    if (soundRef.current) playSlideTone(index);
  }, [index]);

  useEffect(() => {
    if (!playing) return;
    if (index === slides.length - 1) {
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, DURATION_MS);
    return () => window.clearTimeout(id);
  }, [playing, index]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target;
      const onControl = target instanceof HTMLElement && Boolean(target.closest("a, button"));
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        next();
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        prev();
      } else if (event.key === "Home") {
        event.preventDefault();
        go(0);
      } else if (event.key === "End") {
        event.preventDefault();
        go(slides.length - 1);
      } else if (event.key === " " && !onControl) {
        event.preventDefault();
        setPlaying((on) => !on);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, next, prev]);

  useEffect(() => {
    let startX = 0;
    let startY = 0;
    let tracking = false;

    const down = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      tracking = true;
      startX = event.clientX;
      startY = event.clientY;
    };

    const up = (event: PointerEvent) => {
      if (!tracking) return;
      tracking = false;
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest("a, button")) return;
      const dx = event.clientX - startX;
      const dy = event.clientY - startY;
      const touchLike = event.pointerType === "touch" || event.pointerType === "pen";
      if (touchLike && Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.15) {
        if (dx < 0) next();
        else prev();
        return;
      }
      if (Math.abs(dx) < 14 && Math.abs(dy) < 14) {
        const width = window.innerWidth;
        if (event.clientX < width * 0.26) prev();
        else if (event.clientX > width * 0.74) next();
      }
    };

    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, [next, prev]);

  const slide = slides[index];
  const theme = themes[slide.theme];
  const tone = slideTone[slide.id] ?? theme.ink;
  const actions: Actions = { onPlay: start, onReplay: replay };

  return (
    <div
      className="app"
      data-theme={slide.theme}
      data-playing={playing ? "true" : "false"}
      style={{
        ["--ink" as string]: tone,
        ["--muted" as string]: tone,
        ["--solid" as string]: theme.solid,
        ["--accent" as string]: tone,
        ["--track" as string]: theme.track,
        ["--field" as string]: theme.field,
        ["--dur" as string]: `${DURATION_MS}ms`,
      }}
    >
      <div className="field" />
      <LightField />
      <div className="grain" aria-hidden="true" />
      <nav className="progress" aria-label="Story progress">
        <ol>
          {slides.map((item, i) => (
            <li key={item.id}>
              <button
                type="button"
                aria-current={i === index ? "true" : undefined}
                aria-label={`Slide ${i + 1}: ${item.label}`}
                onClick={() => go(i)}
              >
                <span className="bar" />
              </button>
            </li>
          ))}
        </ol>
      </nav>
      <main aria-roledescription="carousel" aria-label="Ananyaa Wrapped">
        <article
          className="slide"
          data-slide={slide.id}
          aria-roledescription="slide"
          aria-label={`${index + 1} of ${slides.length}: ${slide.label}`}
        >
          <header className="toprow">
            <p className="kicker">{slide.kicker}</p>
            <p className="count">
              {pad(index + 1)} / {pad(slides.length)}
            </p>
          </header>
          <div className="body" key={slide.id}>
            {slide.render(actions)}
          </div>
        </article>
      </main>
      <div className="dock">
        <button
          type="button"
          className="iconbtn"
          aria-pressed={playing}
          aria-label={playing ? "Pause autoplay" : "Play autoplay"}
          onClick={() => setPlaying((on) => !on)}
        >
          {playing ? <IconPause /> : <IconPlay />}
        </button>
        <button
          type="button"
          className="iconbtn"
          aria-pressed={sound}
          aria-label={sound ? "Mute sound" : "Unmute sound"}
          onClick={toggleSound}
        >
          <IconSound on={sound} />
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        Slide {index + 1} of {slides.length}. {slide.label}.
      </p>
      <p className="sr-only">
        Use the arrow keys to change slides. Space plays or pauses when focus is not on a control.
        Sound is off until you unmute.
      </p>
    </div>
  );
}
