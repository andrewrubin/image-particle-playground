import { Particle } from "../particle";

export function createParticles(
  particleArray,
  sourceCanvasCtx,
  targetCanvasCtx,
  particleSize,
  dimensionsObj
) {
  const imageData = sourceCanvasCtx.getImageData(
    0,
    0,
    sourceCanvasCtx.canvas.width,
    sourceCanvasCtx.canvas.height
  );
  const pixelData = imageData.data;
  const { rows, columns } = dimensionsObj;

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const pixelIndex =
        (x * particleSize + y * particleSize * targetCanvasCtx.canvas.width) *
        4;

      const r = pixelData[pixelIndex];
      const g = pixelData[pixelIndex + 1];
      const b = pixelData[pixelIndex + 2];

      particleArray.push(
        new Particle(
          particleSize,
          x * particleSize,
          y * particleSize,
          `rgb(${r},${g},${b})`
        )
      );
    }
  }
}
