// A day runs from 06:00 to 18:00 along a semicircle in the illustration.
export function dial(minutes) {
  const angle = (minutes - 360) / 720 * Math.PI
  return {
    x: 300 - 222 * Math.cos(angle),
    y: 278 - 222 * Math.sin(angle),
    time: [Math.floor(minutes / 60), minutes % 60]
      .map(n => String(n).padStart(2, '0')).join(':'),
  }
}
