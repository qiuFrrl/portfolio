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
 * Draws Domore's OLED face referencing src/assets/images/Domore.jpg:
 * chunky rounded-block white eyes with a small curved smile on pure black.
 */
export function drawDomoreFace(ctx, expression = 'normal', isBlinking = false) {
  const { width, height } = ctx.canvas
  ctx.fillStyle = '#030406'
  ctx.fillRect(0, 0, width, height)

  ctx.fillStyle = '#ffffff'
  ctx.strokeStyle = '#ffffff'
  ctx.lineCap = 'round'

  const cx = width / 2
  const lx = cx - 54
  const rx = cx + 54
  const eyeY = 58

  if (isBlinking) {
    drawRoundedRect(ctx, lx - 22, eyeY - 4, 44, 8, 4)
    drawRoundedRect(ctx, rx - 22, eyeY - 4, 44, 8, 4)
    ctx.lineWidth = 10
    ctx.beginPath()
    ctx.arc(cx, 72, 16, 0.2 * Math.PI, 0.8 * Math.PI)
    ctx.stroke()
    return
  }

  if (expression === 'happy') {
    ctx.lineWidth = 12
    ctx.beginPath()
    ctx.arc(lx, eyeY + 8, 19, Math.PI * 1.15, Math.PI * 1.85)
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(rx, eyeY + 8, 19, Math.PI * 1.15, Math.PI * 1.85)
    ctx.stroke()
    ctx.lineWidth = 10
    ctx.beginPath()
    ctx.arc(cx, 70, 17, 0.18 * Math.PI, 0.82 * Math.PI)
    ctx.stroke()
    return
  }

  if (expression === 'wink') {
    drawRoundedRect(ctx, lx - 21, eyeY - 24, 42, 46, 12)
    drawRoundedRect(ctx, rx - 22, eyeY - 4, 44, 9, 4)
    ctx.lineWidth = 10
    ctx.beginPath()
    ctx.arc(cx, 72, 16, 0.2 * Math.PI, 0.8 * Math.PI)
    ctx.stroke()
    return
  }

  if (expression === 'curious') {
    drawRoundedRect(ctx, lx - 18, eyeY - 18, 36, 36, 10)
    drawRoundedRect(ctx, rx - 22, eyeY - 27, 44, 52, 13)
    ctx.lineWidth = 8
    ctx.beginPath()
    ctx.arc(cx, 84, 7, 0, Math.PI * 2)
    ctx.stroke()
    return
  }

  // Default signature face matching Domore.jpg: two chunky rounded eyes + small smile
  drawRoundedRect(ctx, lx - 21, eyeY - 24, 42, 46, 12)
  drawRoundedRect(ctx, rx - 21, eyeY - 24, 42, 46, 12)
  ctx.lineWidth = 10
  ctx.beginPath()
  ctx.arc(cx, 72, 16, 0.2 * Math.PI, 0.8 * Math.PI)
  ctx.stroke()
}
