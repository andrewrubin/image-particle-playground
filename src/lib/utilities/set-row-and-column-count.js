export function setRowAndColumnCount(canvas, cellSize, dimensionsObj) {
  dimensionsObj.rows = Math.ceil(canvas.height / cellSize);
  dimensionsObj.columns = Math.ceil(canvas.width / cellSize);
}
