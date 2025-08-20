export function loadImage(src) {
  const img = new Image();
  return new Promise((resolve, reject) => {
    img.addEventListener("load", () => resolve(img), { once: true });
    img.addEventListener(
      "error",
      () => reject(new Error("Could not load the image.")),
      { once: true }
    );
    img.src = src;
  });
}
