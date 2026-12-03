"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Web port of crgimenes/neko (https://github.com/crgimenes/neko)
 * Uses the BSD-2-Clause licensed 256x128 sprite sheet at /neko/neko.png
 * and replicates the original 8-direction chase + idle state machine.
 */

const SPRITE_SIZE = 32;
const SPEED = 2.2; // px per 60Hz tick (~132 px/s)
const TICK_MS = 1000 / 60;
const DIRECTION_SECTOR_ANGLE = 45;
const DIRECTION_HALF_SECTOR = DIRECTION_SECTOR_ANGLE / 2;
const DIRECTION_HYSTERESIS = 3;

const STATE_MOVING = 0;
const STATE_AWAKE_START = 1;
const STATE_SCRATCH = 4;
const STATE_WASH = 7;
const STATE_YAWN = 10;
const STATE_SLEEP = 13;

const DIRECTIONS = [
  "right",
  "downright",
  "down",
  "downleft",
  "left",
  "upleft",
  "up",
  "upright",
];

// [col, row] inside the 8x4 (256x128) sprite sheet
const SPRITE_MAP = {
  up1: [1, 2],
  up2: [1, 3],
  upright1: [0, 2],
  upright2: [0, 3],
  right1: [3, 0],
  right2: [3, 1],
  downright1: [5, 1],
  downright2: [5, 2],
  down1: [6, 3],
  down2: [7, 2],
  downleft1: [5, 3],
  downleft2: [6, 1],
  left1: [4, 2],
  left2: [4, 3],
  upleft1: [1, 0],
  upleft2: [1, 1],
  awake: [7, 3],
  sleep1: [2, 0],
  sleep2: [2, 1],
  yawn1: [3, 2],
  yawn2: [3, 3],
  scratch1: [5, 0],
  scratch2: [6, 0],
  wash: [7, 0],
};

function angularDistance(a, b) {
  const dist = Math.abs(a - b);
  return Math.min(dist, 360 - dist);
}

function getSpriteDirection(angle, previous) {
  const prevIdx = DIRECTIONS.indexOf(previous);
  if (prevIdx !== -1) {
    const center = prevIdx * DIRECTION_SECTOR_ANGLE;
    if (angularDistance(angle, center) <= DIRECTION_HALF_SECTOR + DIRECTION_HYSTERESIS) {
      return previous;
    }
  }
  const index =
    (Math.ceil((angle - DIRECTION_HALF_SECTOR) / DIRECTION_SECTOR_ANGLE) +
      DIRECTIONS.length) %
    DIRECTIONS.length;
  return DIRECTIONS[index];
}

export default function NekoPet() {
  const [enabled, setEnabled] = useState(false);
  const elRef = useRef(null);

  const stateRef = useRef({
    x: 0,
    y: 0,
    mouseX: 0,
    mouseY: 0,
    hasMoved: false,
    waiting: false,
    count: 0,
    min: 8,
    max: 16,
    state: STATE_SLEEP,
    sprite: "sleep",
    lastFrame: "",
  });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateEnabled = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };
    updateEnabled();

    finePointer.addEventListener("change", updateEnabled);
    reducedMotion.addEventListener("change", updateEnabled);
    return () => {
      finePointer.removeEventListener("change", updateEnabled);
      reducedMotion.removeEventListener("change", updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const s = stateRef.current;
    // Start resting in the bottom-right corner until the visitor moves the cursor
    s.x = Math.max(24, window.innerWidth - 72);
    s.y = Math.max(24, window.innerHeight - 72);
    s.mouseX = s.x + SPRITE_SIZE / 2;
    s.mouseY = s.y + SPRITE_SIZE / 2;

    const onMouseMove = (e) => {
      s.mouseX = e.clientX;
      s.mouseY = e.clientY;
      s.hasMoved = true;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();
    let accumulator = 0;

    const applyTransformAndSprite = (frameName) => {
      const el = elRef.current;
      if (!el) return;

      el.style.transform = `translate3d(${Math.round(s.x)}px, ${Math.round(s.y)}px, 0)`;

      if (s.lastFrame !== frameName) {
        s.lastFrame = frameName;
        const [col, row] = SPRITE_MAP[frameName] || SPRITE_MAP.awake;
        el.style.backgroundPosition = `${-col * SPRITE_SIZE}px ${-row * SPRITE_SIZE}px`;
      }
    };

    const tick = () => {
      s.count++;

      const dx = s.mouseX - SPRITE_SIZE / 2 - s.x;
      const dy = s.mouseY - SPRITE_SIZE / 2 - s.y;
      const distance = Math.abs(dx) + Math.abs(dy);

      if (!s.hasMoved || distance < SPRITE_SIZE || s.waiting) {
        if (s.state < STATE_SCRATCH) {
          if (s.state === STATE_MOVING) {
            s.state = STATE_AWAKE_START;
          }
          s.sprite = "awake";
        } else if (s.state < STATE_WASH) {
          s.sprite = "scratch";
        } else if (s.state < STATE_YAWN) {
          s.sprite = "wash";
        } else if (s.state < STATE_SLEEP) {
          s.min = 32;
          s.max = 64;
          s.sprite = "yawn";
        } else {
          s.sprite = "sleep";
        }
      } else {
        s.state = STATE_MOVING;
        s.min = 8;
        s.max = 16;

        const angle = ((Math.atan2(dy, dx) / Math.PI) * 180 + 360) % 360;
        s.sprite = getSpriteDirection(angle, s.sprite);

        const hypot = Math.hypot(dx, dy);
        if (hypot > 0) {
          const step = Math.min(SPEED, hypot);
          s.x += (dx / hypot) * step;
          s.y += (dy / hypot) * step;
        }
      }

      let frameName;
      if (s.sprite === "awake" || s.sprite === "wash") {
        frameName = s.sprite;
      } else if (s.count < s.min) {
        frameName = `${s.sprite}1`;
      } else {
        frameName = `${s.sprite}2`;
      }

      if (s.count > s.max) {
        s.count = 0;
        if (s.state > STATE_MOVING) {
          s.state++;
        }
      }

      applyTransformAndSprite(frameName);
    };

    const loop = (now) => {
      const delta = Math.min(now - lastTime, 100);
      lastTime = now;
      accumulator += delta;

      while (accumulator >= TICK_MS) {
        tick();
        accumulator -= TICK_MS;
      }

      rafId = requestAnimationFrame(loop);
    };

    applyTransformAndSprite("sleep1");
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [enabled]);

  if (!enabled) return null;

  const handleToggleWait = () => {
    const s = stateRef.current;
    s.waiting = !s.waiting;
    if (!s.waiting) {
      s.state = STATE_AWAKE_START;
      s.count = 0;
    }
  };

  return (
    <div
      ref={elRef}
      role="button"
      tabIndex={-1}
      aria-hidden="true"
      title="Neko — click to rest or wake"
      onClick={handleToggleWait}
      className="fixed top-0 left-0 z-40 h-8 w-8 cursor-pointer select-none"
      style={{
        backgroundImage: "url('/neko/neko.png')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "256px 128px",
        imageRendering: "pixelated",
        willChange: "transform",
      }}
    />
  );
}
