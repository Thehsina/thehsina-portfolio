"use client";

import { VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// Soft felt-piano melody loop in C major (clear on mobile speakers while staying warm)
const SOFT_MELODY: readonly number[] = [
  329.63, // E4
  392.0,  // G4
  493.88, // B4
  587.33, // D5
  293.66, // D4
  349.23, // F4
  440.0,  // A4
  523.25, // C5
  261.63, // C4
  329.63, // E4
  440.0,  // A4
  392.0,  // G4
  293.66, // D4
  392.0,  // G4
  493.88, // B4
  523.25, // C5
];

const NOTE_STEP_MS = 850;
const TARGET_GAIN = 0.1;

interface SynthRefs {
  ctx: AudioContext;
  master: GainNode;
  noteTimer: number | null;
}

export function AmbientAudioToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const synthRef = useRef<SynthRefs | null>(null);

  const stopSynth = () => {
    const synth = synthRef.current;
    if (!synth) return;
    synthRef.current = null;

    if (synth.noteTimer !== null) {
      window.clearInterval(synth.noteTimer);
    }

    const now = synth.ctx.currentTime;
    synth.master.gain.cancelScheduledValues(now);
    synth.master.gain.setValueAtTime(synth.master.gain.value, now);
    synth.master.gain.linearRampToValueAtTime(0.0001, now + 0.55);

    window.setTimeout(() => {
      void synth.ctx.close().catch(() => {});
    }, 600);
  };

  useEffect(() => {
    return () => {
      stopSynth();
    };
  }, []);

  const playSoftNote = (
    ctx: AudioContext,
    destination: AudioNode,
    freq: number,
  ) => {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.36, now + 0.12);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

    osc.connect(env);
    env.connect(destination);
    osc.start(now);
    osc.stop(now + 2.5);
  };

  const startSynth = () => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return false;

    // On iOS Safari 17+, opt into playback audio session so ring/silent switch does not mute Web Audio
    const navWithAudioSession = navigator as Navigator & {
      audioSession?: { type: string };
    };
    if (navWithAudioSession.audioSession) {
      try {
        navWithAudioSession.audioSession.type = "playback";
      } catch {
        // Ignore unsupported audioSession assignment.
      }
    }

    // Create and resume AudioContext synchronously within the tap gesture for mobile Safari/Chrome
    const ctx = new AudioCtx();
    if (ctx.state === "suspended") {
      void ctx.resume().catch(() => {});
    }

    // Play a silent 1-sample buffer immediately to unlock iOS Web Audio output
    const unlockBuffer = ctx.createBuffer(1, 1, 22050);
    const unlockSource = ctx.createBufferSource();
    unlockSource.buffer = unlockBuffer;
    unlockSource.connect(ctx.destination);
    unlockSource.start(0);

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.linearRampToValueAtTime(TARGET_GAIN, ctx.currentTime + 0.45);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1050, ctx.currentTime);
    filter.Q.setValueAtTime(0.4, ctx.currentTime);

    const delay = ctx.createDelay(1.0);
    delay.delayTime.setValueAtTime(0.42, ctx.currentTime);

    const feedback = ctx.createGain();
    feedback.gain.setValueAtTime(0.26, ctx.currentTime);

    filter.connect(master);
    filter.connect(delay);
    delay.connect(feedback);
    feedback.connect(delay);
    delay.connect(master);

    master.connect(ctx.destination);

    let step = 0;
    playSoftNote(ctx, filter, SOFT_MELODY[step]);

    const noteTimer = window.setInterval(() => {
      if (ctx.state === "suspended") {
        void ctx.resume().catch(() => {});
      }
      step = (step + 1) % SOFT_MELODY.length;
      playSoftNote(ctx, filter, SOFT_MELODY[step]);
    }, NOTE_STEP_MS);

    synthRef.current = {
      ctx,
      master,
      noteTimer,
    };

    return true;
  };

  const handleToggle = () => {
    if (isPlaying) {
      stopSynth();
      setIsPlaying(false);
      return;
    }

    try {
      const started = startSynth();
      setIsPlaying(started);
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <div className="fixed bottom-4 left-4 z-[var(--z-floating)] sm:bottom-6 sm:left-6">
      <button
        type="button"
        onClick={() => void handleToggle()}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? "Mute ambient music" : "Play ambient music"}
        title={isPlaying ? "Mute ambient music" : "Play ambient music"}
        className={`group relative flex h-12 w-12 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 ${
          isPlaying
            ? "border-border-accent bg-surface/95 text-accent shadow-[0_0_24px_rgba(234,88,12,0.22)]"
            : "border-border-default bg-surface/90 text-ink-secondary hover:scale-105 hover:border-border-accent hover:text-ink"
        }`}
        style={!isPlaying ? { boxShadow: "var(--shadow-dock)" } : undefined}
      >
        {isPlaying ? (
          <span
            aria-hidden="true"
            className="flex h-4 items-end justify-center gap-[3px]"
          >
            <span
              className="animate-eq-bar h-4 w-[2.5px] rounded-full bg-gradient-to-t from-accent to-accent-hover"
              style={{ animationDelay: "0ms" }}
            />
            <span
              className="animate-eq-bar h-4 w-[2.5px] rounded-full bg-gradient-to-t from-accent to-accent-hover"
              style={{ animationDelay: "220ms" }}
            />
            <span
              className="animate-eq-bar h-4 w-[2.5px] rounded-full bg-gradient-to-t from-accent to-accent-hover"
              style={{ animationDelay: "120ms" }}
            />
            <span
              className="animate-eq-bar h-4 w-[2.5px] rounded-full bg-gradient-to-t from-accent to-accent-hover"
              style={{ animationDelay: "340ms" }}
            />
          </span>
        ) : (
          <VolumeX className="h-4 w-4 transition-transform group-hover:scale-110" aria-hidden="true" />
        )}

        {/* Hover Label Pill */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-14 hidden whitespace-nowrap rounded-full border border-border-default bg-surface/95 px-3 py-1 font-mono text-[11px] text-ink opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100 sm:inline-block"
        >
          {isPlaying ? "Sound on" : "Play music"}
        </span>
      </button>
    </div>
  );
}
