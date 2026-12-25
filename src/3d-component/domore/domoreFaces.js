export const DOMORE_EXPRESSIONS = ['normal', 'happy', 'wink', 'curious']

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + w - r, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + r)
  ctx.lineTo(x + w, y + h - r)
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  ctx.lineTo(x + r, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - r)
  ctx.lineTo(x, y + r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.closePath()
  ctx.fill()
}

/**
 * Draws a crisp monochrome OLED face inspired by Dasai Mochi onto a 2D canvas.
 */
export function drawDomoreFace(ctx, expression = 'normal', isBlinking = false) {
  const { width, height } = ctx.canvas
  ctx.fillStyle = '#040406'
  ctx.fillRect(0, 0, width, height)

  ctx.fillStyle = '#f8fafc'
  ctx.strokeStyle = '#f8fafc'
  ctx.lineCap = 'round'
  ctx.lineWidth = 10

  const lx = 78
  const rx = 178
  const cy = 62

  if (isBlinking) {
    drawRoundedRect(ctx, lx - 22, cy - 3, 44, 7, 3)
    drawRoundedRect(ctx, rx - 22, cy - 3, 44, 7, 3)
    return
  }

  if (expression === 'happy') {
    ctx.beginPath()
    ctx.arc(lx, cy + 8, 20, Math.PI * 1.15, Math.PI * 1.85)
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(rx, cy + 8, 20, Math.PI * 1.15, Math.PI * 1.85)
    ctx.stroke()
    ctx.lineWidth = 6
    ctx.beginPath()
    ctx.arc(width / 2, cy + 26, 12, 0.15 * Math.PI, 0.85 * Math.PI)
    ctx.stroke()
    return
  }

  if (expression === 'wink') {
    drawRoundedRect(ctx, lx - 18, cy - 22, 36, 44, 14)
    drawRoundedRect(ctx, rx - 22, cy - 3, 44, 8, 4)
    return
  }

  if (expression === 'curious') {
    drawRoundedRect(ctx, lx - 16, cy - 16, 32, 34, 12)
    drawRoundedRect(ctx, rx - 20, cy - 26, 40, 50, 15)
    return
  }

  // Default calm normal eyes
  drawRoundedRect(ctx, lx - 18, cy - 22, 36, 44, 14)
  drawRoundedRect(ctx, rx - 18, cy - 22, 36, 44, 14)
}
