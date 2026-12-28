"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, Pause, Play, RotateCcw, RotateCw } from "lucide-react";

/** The parts of YouTube's player that this page uses. */
type YTPlayer = {
  playVideo(): void;
  pauseVideo(): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  getCurrentTime(): number;
  getDuration(): number;
  destroy(): void;
};

declare global {
  interface Window {
    YT?: { Player: new (el: HTMLElement, options: object) => YTPlayer };
    onYouTubeIframeAPIReady?: () => void;
  }
}

let api: Promise<void> | null = null;

function loadApi() {
  api ??= new Promise<void>((resolve, reject) => {
    if (window.YT?.Player) return resolve();
    window.onYouTubeIframeAPIReady = () => resolve();
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.onerror = () => {
      api = null; // let a later visit try again
      script.remove();
      reject();
    };
    document.head.appendChild(script);
  });
  return api;
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** Plays the sound of a YouTube recording: the video itself stays out of sight. */
export default function AudioPlayer({ videoId, name, reciter }: { videoId: string; name: string; reciter?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const player = useRef<YTPlayer | null>(null);
  /** Play was pressed before the player was ready. */
  const wanted = useRef(false);
  const track = useRef<HTMLDivElement>(null);
  /** The listener is holding the dot: how far from its centre they took hold, and where it is now. */
  const drag = useRef<{ offset: number; at: number } | null>(null);
  /** A jump that YouTube has not caught up with yet; its old clock must not pull the dot back. */
  const jump = useRef<{ to: number; until: number } | null>(null);
  /** Where to begin, when the listener moved the dot before the recording ever played. */
  const startAt = useRef<number | null>(null);
  const started = useRef(false);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [failed, setFailed] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Nothing is fetched from YouTube until the reader scrolls close to the player
  useEffect(() => {
    // Keeps the hidden player out of the Tab order (set here: React 18 and 19 spell the prop differently)
    host.current?.setAttribute("inert", "");
    const seen = new IntersectionObserver(
      (entries) => entries.some((e) => e.isIntersecting) && setNear(true),
      { rootMargin: "600px" }
    );
    seen.observe(box.current!);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!near) return;
    let gone = false;
    loadApi().then(
      () => {
        if (gone || !host.current) return;
        // YouTube swaps this element for its iframe, so React must not be the one that made it
        const target = host.current.appendChild(document.createElement("div"));
        player.current = new window.YT!.Player(target, {
          videoId,
          width: 200,
          height: 200,
          host: "https://www.youtube-nocookie.com",
          playerVars: { playsinline: 1, controls: 0, disablekb: 1, rel: 0 },
          events: {
            onReady: () => {
              setReady(true);
              setDuration(player.current!.getDuration());
              if (wanted.current) player.current!.playVideo();
            },
            onStateChange: ({ data }: { data: number }) => {
              // 1 playing, 2 paused, 3 buffering, 0 ended
              setPlaying(data === 1);
              setWaiting(data === 3);
              if (data === 1) {
                started.current = true;
                wanted.current = false;
                setDuration(player.current!.getDuration());
              }
              if (data === 0) {
                started.current = false;
                setTime(0);
              }
            },
            onError: () => setFailed(true),
          },
        });
      },
      () => !gone && setFailed(true)
    );
    return () => {
      gone = true;
      player.current?.destroy();
      player.current = null;
    };
  }, [near, videoId]);

  useEffect(() => {
    if (!playing) return;
    const tick = setInterval(() => {
      if (drag.current || !player.current) return;
      const now = player.current.getCurrentTime();
      if (jump.current) {
        if (Math.abs(now - jump.current.to) > 1.5 && Date.now() < jump.current.until) return;
        jump.current = null;
      }
      setTime(now);
    }, 200);
    return () => clearInterval(tick);
  }, [playing]);

  const toggle = () => {
    if (!ready) {
      wanted.current = true;
      setNear(true);
      setWaiting(true);
    } else if (playing) {
      player.current!.pauseVideo();
    } else {
      if (startAt.current !== null) player.current!.seekTo(startAt.current, true);
      startAt.current = null;
      setWaiting(true);
      player.current!.playVideo();
    }
  };

  const seek = (seconds: number) => {
    const to = Math.min(Math.max(seconds, 0), duration);
    setTime(to);
    // Asking YouTube to jump before the first play would start the sound by itself
    if (!started.current) {
      startAt.current = to;
      return;
    }
    jump.current = { to, until: Date.now() + 3000 };
    player.current?.seekTo(to, true);
  };

  const skip = (by: number) => seek((jump.current?.to ?? time) + by);

  // Only the dot can be taken hold of: a tap elsewhere on the bar does nothing
  const grab = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!duration || e.button !== 0) return;
    const dot = e.currentTarget.getBoundingClientRect();
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.focus();
    drag.current = { offset: e.clientX - (dot.left + dot.width / 2), at: time };
  };

  const move = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const bar = track.current!.getBoundingClientRect();
    const share = (e.clientX - drag.current.offset - bar.left) / bar.width;
    drag.current.at = Math.min(Math.max(share, 0), 1) * duration;
    setTime(drag.current.at);
  };

  const drop = () => {
    if (!drag.current) return;
    const { at } = drag.current;
    drag.current = null;
    seek(at);
  };

  const keys = (e: React.KeyboardEvent) => {
    const to = { ArrowLeft: time - 5, ArrowDown: time - 5, ArrowRight: time + 5, ArrowUp: time + 5, Home: 0, End: duration }[e.key];
    if (to === undefined || !duration) return;
    e.preventDefault();
    seek(to);
  };

  const done = duration ? Math.min(time / duration, 1) * 100 : 0;
  const skipStyle =
    "inline-flex items-center gap-1.5 h-10 px-4 rounded-full border border-[var(--card-border)] text-xs font-semibold tabular-nums hover:border-[var(--gold)] hover:text-[var(--gold)] disabled:opacity-40";

  return (
    <section ref={box} aria-label={`Listen to ${name}`} className="n-card p-4 sm:p-5">
      <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--crimson)]">Listen now</h2>
      {reciter && <p className="-mt-1.5 mb-3 text-sm text-[var(--muted)]">Recited by {reciter}</p>}

      {failed ? (
        <p className="text-sm text-[var(--muted)]">
          The recording could not be played here.{" "}
          <a href={`https://www.youtube.com/watch?v=${videoId}`} target="_blank" rel="noopener noreferrer" className="underline hover:text-[var(--gold)]">
            Hear it on YouTube
          </a>
        </p>
      ) : (
        <>
          <div className="px-2.5">
            <div ref={track} className="relative h-11 select-none">
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-[var(--card-border)]">
                <div className="h-full rounded-full bg-[var(--crimson)]" style={{ width: `${done}%` }} />
              </div>
              <div
                role="slider"
                tabIndex={duration ? 0 : -1}
                aria-label="Position"
                aria-valuemin={0}
                aria-valuemax={Math.floor(duration)}
                aria-valuenow={Math.floor(time)}
                aria-valuetext={`${clock(time)} of ${clock(duration)}`}
                aria-disabled={!duration}
                onPointerDown={grab}
                onPointerMove={move}
                onPointerUp={drop}
                onPointerCancel={drop}
                onLostPointerCapture={drop}
                onKeyDown={keys}
                style={{ left: `${done}%` }}
                className="group absolute top-0 w-11 h-11 -translate-x-1/2 flex items-center justify-center touch-none cursor-grab active:cursor-grabbing outline-none"
              >
                <span className="w-5 h-5 rounded-full bg-[var(--crimson)] ring-4 ring-red-600/25 group-active:scale-125 group-focus-visible:ring-[var(--gold)] transition-transform" />
              </div>
            </div>
          </div>
          <div className="flex justify-between text-xs tabular-nums text-[var(--muted)]">
            <span>{clock(time)}</span>
            <span>{duration ? clock(duration) : "–:––"}</span>
          </div>

          <p aria-live="polite" className="h-5 text-center text-xs text-[var(--muted)]">
            {waiting ? "Loading the audio, please wait…" : ""}
          </p>

          <div className="mt-1 flex items-center justify-center gap-4">
            <button type="button" onClick={() => skip(-5)} disabled={!duration} aria-label="Back 5 seconds" className={skipStyle}>
              <RotateCcw className="w-4 h-4" /> 5s
            </button>
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? "Pause" : "Play"}
              className="shrink-0 w-14 h-14 rounded-full inline-flex items-center justify-center bg-[var(--crimson)] hover:opacity-90 text-white"
            >
              {waiting ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : playing ? (
                <Pause className="w-6 h-6 fill-current" />
              ) : (
                <Play className="w-6 h-6 fill-current ml-0.5" />
              )}
            </button>
            <button type="button" onClick={() => skip(5)} disabled={!duration} aria-label="Forward 5 seconds" className={skipStyle}>
              5s <RotateCw className="w-4 h-4" />
            </button>
          </div>
        </>
      )}

      {/* The YouTube player: present so it can play, but out of sight and out of reach */}
      <div ref={host} aria-hidden className="absolute w-px h-px overflow-hidden opacity-0 pointer-events-none" />
    </section>
  );
}
