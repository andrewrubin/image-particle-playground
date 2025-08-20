export function drawImageCoverCanvas({ image, ctx }) {
  const canvasW = ctx.canvas.width;
  const canvasH = ctx.canvas.height;
  const canvasRatio = canvasW / canvasH;
  const imageRatio = image.naturalWidth / image.naturalHeight;

  let x, y, w, h;

  if (canvasRatio < imageRatio) {
    h = canvasH;
    w = h * imageRatio;
    x = (canvasW - w) * 0.5;
    y = 0;
  } else {
    w = canvasW;
    h = w / imageRatio;
    x = 0;
    y = (canvasH - h) * 0.5;
  }

  ctx.drawImage(image, x, y, w, h);
}
