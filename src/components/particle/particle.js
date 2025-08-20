export class Particle {
  #color = "#ff00ff";
  #size;
  x;
  y;
  startX;
  startY;
  velocityX = 0;
  velocityY = 0;
  angle = 0;
  force = 1;
  easing = 0.05;
  friction = 0.95;

  constructor(size, x, y, color) {
    if (color !== undefined) this.#color = color;
    this.#size = size;
    this.x = x;
    this.y = y;
    this.startX = x;
    this.startY = y;
  }

  draw(ctx) {
    ctx.fillStyle = this.#color;
    ctx.fillRect(this.x, this.y, this.#size, this.#size);
  }

  get color() {
    return this.#color;
  }

  set color(value) {
    if (typeof value !== "string") return;
    this.#color = value;
  }

  get size() {
    return this.#size;
  }

  set size(value) {
    if (typeof value !== Number && !isNaN(value)) this.#size = value;
  }
}
