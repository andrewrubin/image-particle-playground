import { createParticles } from "@/components/particle/utilities/create-particles";
import { resetParticles } from "@/components/particle/utilities/reset-particles";
import { drawImageCoverCanvas } from "@/lib/utilities/draw-image-cover-canvas";
import { loadImage } from "@/lib/utilities/load-image";
import { setCanvasSize } from "@/lib/utilities/set-canvas-size";
import { setRowAndColumnCount } from "@/lib/utilities/set-row-and-column-count";

import "@/style.css";

import backgroundImage from "/antony-scillitoe-hUN2iVLotQo-unsplash.jpg";

const DEBOUNCE_DURATION = 100;
const CANVAS = document.getElementById("canvas");
const CTX = CANVAS.getContext("2d");
const OFFSCREEN_CANVAS = document.createElement("canvas");
const OFFSCREEN_CTX = OFFSCREEN_CANVAS.getContext("2d", {
  willReadFrequently: true,
});
const PARTICLE_SIZE = 10;
const INFLUENCE_RADIUS = 2000;

const particleList = [];
const resizeCallbacksDebounced = [];

const dimensions = {
  rows: 0,
  columns: 0,
};
const pointer = {
  x: 0,
  y: 0,
};
let debounceTimerId;

function handleResize() {
  clearTimeout(debounceTimerId);
  debounceTimerId = setTimeout(() => {
    resizeCallbacksDebounced.forEach((callback) => callback());
  }, DEBOUNCE_DURATION);
}

function handlePointerMove(e) {
  pointer.x = e.offsetX;
  pointer.y = e.offsetY;
}

function animate() {
  CTX.clearRect(0, 0, CANVAS.width, CANVAS.height);
  particleList.forEach((p) => {
    const dx = pointer.x - p.x;
    const dy = pointer.y - p.y;
    const distance = dx * dx + dy * dy;
    p.force = -INFLUENCE_RADIUS / distance;

    if (distance < INFLUENCE_RADIUS) {
      p.angle = Math.atan2(dy, dx);
      p.velocityX += p.force * Math.cos(p.angle);
      p.velocityY += p.force * Math.sin(p.angle);
    }

    p.x += (p.velocityX *= p.friction) + (p.startX - p.x) * p.easing;
    p.y += (p.velocityY *= p.friction) + (p.startY - p.y) * p.easing;

    p.draw(CTX);
  });

  requestAnimationFrame(animate);
}

async function init() {
  let image;

  try {
    image = await loadImage(backgroundImage);
  } catch (err) {
    console.error(err);
    return;
  }

  // initialization
  setCanvasSize(CANVAS, window.innerWidth, window.innerHeight);
  setCanvasSize(OFFSCREEN_CANVAS, window.innerWidth, window.innerHeight);
  drawImageCoverCanvas({ image, ctx: OFFSCREEN_CTX });
  setRowAndColumnCount(CANVAS, PARTICLE_SIZE, dimensions);
  resetParticles(particleList);
  createParticles(particleList, OFFSCREEN_CTX, CTX, PARTICLE_SIZE, dimensions);
  particleList.forEach((p) => p.draw(CTX));

  animate();

  // responsive stuff
  resizeCallbacksDebounced.push(
    () => setCanvasSize(CANVAS, window.innerWidth, window.innerHeight),
    () =>
      setCanvasSize(OFFSCREEN_CANVAS, window.innerWidth, window.innerHeight),
    () => drawImageCoverCanvas({ image, ctx: OFFSCREEN_CTX }),
    () => setRowAndColumnCount(CANVAS, PARTICLE_SIZE, dimensions),
    () => resetParticles(particleList),
    () =>
      createParticles(
        particleList,
        OFFSCREEN_CTX,
        CTX,
        PARTICLE_SIZE,
        dimensions
      ),
    () => particleList.forEach((p) => p.draw(CTX))
  );

  window.addEventListener("resize", handleResize);
  CANVAS.addEventListener("pointermove", handlePointerMove);
}

init();
