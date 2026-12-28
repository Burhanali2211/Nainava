"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, Pause, Play } from "lucide-react";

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
export default function AudioPlayer({ videoId, name }: { videoId: string; name: string }) {
  const box = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const player = useRef<YTPlayer | null>(null);
  /** Play was pressed before the player was ready. */
  const wanted = useRef(false);
  /** Where the listener is dragging the bar to; the clock must not pull it back meanwhile. */
  const dragging = useRef(false);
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
                wanted.current = false;
                setDuration(player.current!.getDuration());
              }
              if (data === 0) setTime(0);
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
      if (!dragging.current) setTime(player.current?.getCurrentTime() ?? 0);
    }, 250);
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
      player.current!.playVideo();
    }
  };

  const seek = (seconds: number) => {
    setTime(seconds);
    player.current?.seekTo(seconds, !dragging.current);
  };

  const drop = () => {
    if (!dragging.current) return;
    dragging.current = false;
    player.current?.seekTo(time, true);
  };

  return (
    <section ref={box} aria-label={`Listen to ${name}`} className="n-card p-4 sm:p-5">
      <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--gold)]">Listen now</h2>

      {failed ? (
        <p className="text-sm text-[var(--muted)]">
          The recording could not be played here.{" "}
          <a href={`https://www.youtube.com/watch?v=${videoId}`} target="_blank" rel="noopener noreferrer" className="underline hover:text-[var(--gold)]">
            Hear it on YouTube
          </a>
        </p>
      ) : (
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause" : "Play"}
            className="shrink-0 w-12 h-12 rounded-full inline-flex items-center justify-center bg-[var(--crimson)] hover:opacity-90 text-white"
          >
            {waiting ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : playing ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current ml-0.5" />
            )}
          </button>
          <div className="min-w-0 flex-1">
            <input
              type="range"
              min={0}
              max={duration || 1}
              step={1}
              value={Math.min(time, duration || 1)}
              disabled={!duration}
              aria-label="Position"
              aria-valuetext={`${clock(time)} of ${clock(duration)}`}
              onPointerDown={() => (dragging.current = true)}
              onPointerUp={drop}
              onPointerCancel={drop}
              onChange={(e) => seek(Number(e.target.value))}
              className="block w-full h-6 cursor-pointer accent-[var(--crimson)] dark:[color-scheme:dark] disabled:cursor-default"
            />
            <div className="flex justify-between text-xs tabular-nums text-[var(--muted)]">
              <span>{clock(time)}</span>
              <span>{duration ? clock(duration) : "–:––"}</span>
            </div>
          </div>
        </div>
      )}

      {/* The YouTube player: present so it can play, but out of sight and out of reach */}
      <div ref={host} aria-hidden className="absolute w-px h-px overflow-hidden opacity-0 pointer-events-none" />
    </section>
  );
}
