"use client";

import React from "react";

import "./walk-in.css";

interface WalkInModalProps {
  open: boolean;
  onComplete: () => void;
}

const DURATION_SECONDS = 4.4;

function easeSmoothstep(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return clamped * clamped * (3 - 2 * clamped);
}

export const WalkInModal: React.FC<WalkInModalProps> = ({
  open,
  onComplete,
}) => {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const timelineRef = React.useRef<HTMLSpanElement>(null);
  const labelRef = React.useRef<HTMLSpanElement>(null);
  const skipButtonRef = React.useRef<HTMLButtonElement>(null);
  const [leaving, setLeaving] = React.useState(false);
  const finishRef = React.useRef<() => void>(() => {});

  const onCompleteRef = React.useRef(onComplete);
  React.useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  React.useEffect(() => {
    if (!open) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    if (prefersReduced.matches) {
      try {
        sessionStorage.setItem("fwh-entered", "1");
      } catch {
        // Ignore storage restrictions
      }
      onCompleteRef.current();
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) {
      onCompleteRef.current();
      return;
    }
    ctx.imageSmoothingEnabled = false;

    const room = document.createElement("canvas");
    room.width = 320;
    room.height = 180;
    const rc = room.getContext("2d");
    if (!rc) {
      onCompleteRef.current();
      return;
    }
    rc.imageSmoothingEnabled = false;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    skipButtonRef.current?.focus();

    let closed = false;
    let rafId = 0;
    let leaveTimer: number | undefined;
    let currentSceneText = "";

    const finish = () => {
      if (closed) return;
      closed = true;
      cancelAnimationFrame(rafId);
      try {
        sessionStorage.setItem("fwh-entered", "1");
      } catch {
        // Ignore storage restrictions
      }
      setLeaving(true);
      leaveTimer = window.setTimeout(() => {
        onCompleteRef.current();
      }, 320);
    };
    finishRef.current = finish;

    const box = (
      c: CanvasRenderingContext2D,
      x: number,
      y: number,
      w: number,
      h: number,
      color: string
    ) => {
      c.fillStyle = color;
      c.fillRect(Math.round(x), Math.round(y), Math.ceil(w), Math.ceil(h));
    };

    const label = (
      c: CanvasRenderingContext2D,
      text: string,
      x: number,
      y: number,
      size: number,
      color = "#d4f46a"
    ) => {
      c.fillStyle = color;
      c.font = `bold ${size}px monospace`;
      c.textAlign = "center";
      c.fillText(text, x, y);
    };

    const line = (
      c: CanvasRenderingContext2D,
      x: number,
      y: number,
      xx: number,
      yy: number,
      color: string,
      width = 1
    ) => {
      c.strokeStyle = color;
      c.lineWidth = width;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(xx, yy);
      c.stroke();
    };

    const drawWatch = (
      c: CanvasRenderingContext2D,
      x: number,
      y: number,
      color: string,
      digital = false
    ) => {
      box(c, x + 3, y, 4, 20, "#676451");
      box(c, x, y + 5, 10, 10, color);
      box(c, x + 2, y + 7, 6, 6, "#e9e1be");
      if (digital) {
        label(c, "10", x + 5, y + 12, 4, "#344132");
      } else {
        line(c, x + 5, y + 10, x + 3, y + 8, "#344132");
        line(c, x + 5, y + 10, x + 7, y + 8, "#344132");
      }
      box(c, x + 10, y + 8, 1, 3, color);
    };

    const drawShowroom = (seconds: number) => {
      box(rc, 0, 0, 320, 180, "#c8bfa4");
      box(rc, 0, 0, 320, 23, "#283528");
      box(rc, 0, 130, 320, 50, "#84775d");
      label(rc, "FAZLI WATCH HOUSE", 160, 16, 9);

      for (let y = 133; y < 180; y += 12) line(rc, 0, y, 320, y, "#a29576");
      for (let x = -200; x < 600; x += 45) {
        line(rc, 160 + (x - 160) * 0.2, 130, x, 180, "#6b604a");
      }

      for (const x of [18, 224]) {
        box(rc, x - 3, 35, 82, 96, "#6d624c");
        box(rc, x, 37, 76, 87, "#2c3b2b");
        for (let row = 0; row < 3; row += 1) {
          box(rc, x + 3, 43 + row * 28, 70, 2, "#e5c680");
          box(rc, x + 3, 66 + row * 28, 70, 3, "#ab9971");
          for (let col = 0; col < 4; col += 1) {
            drawWatch(
              rc,
              x + 7 + col * 17,
              46 + row * 28,
              ["#b9bdac", "#c9a75d", "#759d84"][row],
              row === 2
            );
          }
        }
      }

      box(rc, 114, 93, 92, 37, "#35452f");
      box(rc, 108, 87, 104, 8, "#eee3bd");
      box(rc, 113, 97, 94, 15, "#889577");
      for (const x of [126, 151, 176]) drawWatch(rc, x, 93, "#d7ba74");
      box(rc, 116, 117, 88, 2, "#bba16d");
      label(rc, "GOOD TIMES AHEAD", 160, 128, 5, "#d9e5c1");

      for (const x of [57, 160, 264]) {
        line(rc, x, 23, x, 31, "#424e38");
        box(rc, x - 7, 31, 15, 4, "#d4f46a");
        box(rc, x - 10, 35, 21, 3, "#ffe6a5");
        box(rc, x - 13, 38, 27, 1, "#ffedba77");
      }

      box(rc, 141, 45, 38, 32, "#9d8963");
      box(rc, 143, 47, 34, 28, "#e5e3c3");
      for (const [x, y] of [
        [160, 49],
        [160, 71],
        [145, 60],
        [175, 60],
      ]) {
        box(rc, x, y, 2, 2, "#42543a");
      }
      line(rc, 160, 60, 153, 54, "#34432c", 2);
      line(rc, 160, 60, 168, 54, "#34432c", 2);
      const angle = seconds * 0.5 - 1.57;
      line(
        rc,
        160,
        60,
        160 + Math.cos(angle) * 10,
        60 + Math.sin(angle) * 10,
        "#a4753e"
      );

      box(rc, 103, 132, 115, 4, "#564e3e33");
      box(rc, 130, 139, 60, 20, "#3a4834");
      label(rc, "MAKE TIME.", 160, 151, 6, "#b3c59a");
    };

    const drawPlant = (x: number, y: number) => {
      box(ctx, x + 3, y + 8, 9, 13, "#a17c51");
      box(ctx, x + 5, y, 4, 11, "#405d37");
      box(ctx, x - 1, y + 2, 16, 5, "#66834b");
      box(ctx, x + 3, y - 4, 9, 7, "#799650");
    };

    const drawStorefront = (door: number) => {
      box(ctx, 0, 0, 320, 180, "#bbc6b5");
      box(ctx, 0, 0, 320, 40, "#d7decb");
      box(ctx, 0, 45, 60, 89, "#78806c");
      box(ctx, 264, 30, 56, 104, "#8e9581");

      for (let x = 8; x < 58; x += 18) {
        for (let y = 55; y < 126; y += 23) {
          box(ctx, x, y, 10, 13, "#bdc1a4");
          box(ctx, x + 4, y, 1, 13, "#68735e");
        }
      }
      for (let x = 273; x < 320; x += 20) {
        for (let y = 41; y < 125; y += 24) {
          box(ctx, x, y, 11, 13, "#c7cbb2");
        }
      }

      box(ctx, 0, 134, 320, 46, "#8a8c78");
      box(ctx, 0, 136, 320, 3, "#d1d1b8");
      for (let y = 143; y < 180; y += 12) box(ctx, 0, y, 320, 1, "#b3b39a");
      for (let x = -80; x < 400; x += 40) {
        line(ctx, 160 + (x - 160) * 0.5, 138, x, 180, "#747963");
      }

      box(ctx, 62, 20, 196, 115, "#706c53");
      box(ctx, 65, 18, 190, 115, "#dbd2b3");
      box(ctx, 69, 24, 182, 19, "#263627");
      label(ctx, "FAZLI WATCH HOUSE", 160, 36, 10);
      box(ctx, 66, 45, 188, 6, "#c9d69a");
      for (let x = 67; x < 250; x += 16) box(ctx, x, 45, 8, 6, "#8ca269");
      box(ctx, 69, 51, 182, 2, "#726f5055");

      for (const x of [71, 206]) {
        box(ctx, x, 54, 43, 71, "#2b3c2a");
        box(ctx, x + 2, 56, 39, 2, "#f4dfa2");
        for (let row = 0; row < 2; row += 1) {
          box(ctx, x + 3, 86 + row * 28, 37, 2, "#c6b281");
          for (let col = 0; col < 2; col += 1) {
            drawWatch(
              ctx,
              x + 7 + col * 19,
              62 + row * 28,
              ["#c0a574", "#d4f46a"][row]
            );
          }
        }
        box(ctx, x + 2, 57, 2, 64, "#d6e4bd30");
        line(ctx, x + 6, 59, x + 36, 109, "#e5efdb22", 2);
        box(ctx, x, 125, 43, 6, "#7e8060");
      }

      // Showroom visible behind the glass doors throughout the walk-in approach.
      ctx.save();
      ctx.beginPath();
      ctx.rect(124, 54, 72, 80);
      ctx.clip();
      ctx.drawImage(room, 88.889, 54, 142.222, 80);
      ctx.restore();

      const doorWidth = 35 * (1 - door);
      for (const x of [124, 196 - doorWidth]) {
        box(ctx, x, 54, doorWidth, 79, "#6a907952");
        if (doorWidth > 1) {
          box(ctx, x, 54, doorWidth, 2, "#364a33");
          box(ctx, x, 54, 2, 79, "#364a33");
          box(ctx, x + doorWidth - 2, 54, 2, 79, "#364a33");
          box(ctx, x, 131, doorWidth, 2, "#364a33");
          box(ctx, x + doorWidth / 2, 59, 2, 49, "#e7eed43a");
          box(ctx, x + doorWidth / 2 + 4, 92, 2, 12, "#edd99e");
        }
      }

      box(ctx, 120, 52, 4, 82, "#384833");
      box(ctx, 196, 52, 4, 82, "#384833");
      box(ctx, 120, 52, 80, 3, "#3d4d36");
      box(ctx, 121, 133, 78, 3, "#b5b695");
      box(ctx, 116, 136, 88, 3, "#646e4f");
      drawPlant(51, 111);
      drawPlant(256, 111);
      label(ctx, "OPEN", 160, 49, 3, "#34432d");
    };

    const start = performance.now();
    const animate = (now: number) => {
      if (closed) return;
      const seconds = (now - start) / 1000;
      const progress = Math.min(1, seconds / DURATION_SECONDS);

      drawShowroom(seconds);
      ctx.save();
      ctx.clearRect(0, 0, 320, 180);

      if (seconds < 3) {
        const zoom = 1 + 3.6 * Math.pow(easeSmoothstep(seconds / 3), 1.45);
        const bob =
          Math.sin(seconds * 9) * 0.55 * Math.sin((Math.PI * seconds) / 3);
        ctx.translate(160, 90 + bob);
        ctx.scale(zoom, zoom);
        ctx.translate(-160, -94);
        drawStorefront(easeSmoothstep((seconds - 0.85) / 1.1));
      } else {
        const zoom =
          2.045 - (2.045 - 1.03) * easeSmoothstep((seconds - 3) / 1.25);
        ctx.translate(160, 90);
        ctx.scale(zoom, zoom);
        ctx.translate(-160, -90);
        ctx.drawImage(room, 0, 0);
      }
      ctx.restore();

      if (timelineRef.current) {
        timelineRef.current.style.transform = `scaleX(${progress})`;
      }

      const nextSceneText =
        seconds < 0.9
          ? "A LITTLE RETRO SOUL. COME ON IN."
          : seconds < 2.3
            ? "THE DOORS ARE OPEN. YOUR TIME AWAITS."
            : seconds < 3.3
              ? "A FEW STEPS TO YOUR NEXT FAVOURITE."
              : "YOUR NEXT WATCH IS JUST INSIDE.";

      if (labelRef.current && nextSceneText !== currentSceneText) {
        currentSceneText = nextSceneText;
        labelRef.current.textContent = nextSceneText;
      }

      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      } else {
        finish();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        finish();
      } else if (event.key === "Tab") {
        event.preventDefault();
        skipButtonRef.current?.focus();
      }
    };

    const handleMotionChange = () => {
      if (prefersReduced.matches) finish();
    };

    window.addEventListener("keydown", handleKeyDown);
    prefersReduced.addEventListener("change", handleMotionChange);
    rafId = requestAnimationFrame(animate);

    return () => {
      closed = true;
      cancelAnimationFrame(rafId);
      if (leaveTimer !== undefined) window.clearTimeout(leaveTimer);
      window.removeEventListener("keydown", handleKeyDown);
      prefersReduced.removeEventListener("change", handleMotionChange);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className={`entrance-overlay${leaving ? " leaving" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Walking into Fazli Watch House"
    >
      <div className="entrance-window">
        <div className="entrance-chrome">
          <span className="window-pixels" aria-hidden="true">
            ■ ■ ■
          </span>
          <span>FAZLI / THE WALK IN</span>
          <span className="chrome-right">EST. GOOD TIMES</span>
        </div>

        <canvas ref={canvasRef} width={320} height={180} aria-hidden="true" />

        <div className="entrance-timeline" aria-hidden="true">
          <span ref={timelineRef} />
        </div>

        <div className="entrance-footer">
          <div className="entrance-caption">
            YOUR NEXT CHAPTER STARTS HERE
            <span ref={labelRef} className="entrance-scene-label">
              A LITTLE RETRO SOUL. COME ON IN.
            </span>
          </div>
          <button
            ref={skipButtonRef}
            type="button"
            onClick={() => finishRef.current()}
            className="entrance-skip"
          >
            Skip to all watches ↗
          </button>
        </div>
      </div>
    </div>
  );
};

export default WalkInModal;
