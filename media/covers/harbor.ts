/**
 * Harbor, blue hour. A procedural waterfront plate for the Night shoot cover.
 *
 * Original geometry, atmosphere and lighting in this file. No image inputs.
 * Run node --import tsx media/covers/harbor.ts from the repository root.
 * With --proof, also save a contact sheet at desktop, inset and phone sizes.
 * The page composites the rail engraving and any type separately.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { createCanvas, loadImage } from '@napi-rs/canvas'

// All drawing coordinates are in page points. The quay starts 280 points
// below the top of the plate, with the beacon centered at x = 880.
const W = 1800,
  H = 732,
  frame = 1018,
  scale = W / frame,
  shore = 280
const waterY = Math.round(shore * scale)
type RGB = [number, number, number]
type Point = [number, number]
const film = new Float32Array(3 * W * H)
const sq = (q: number) => q * q
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const clip = (q: number) => Math.max(0, Math.min(1, q))
const cubic = (t: number) => t * t * (3 - 2 * t)
const ease = (a: number, b: number, t: number) => cubic(clip((t - a) / (b - a)))
const bell = (t: number) => Math.exp(-t * t)
const blend = (a: RGB, b: RGB, s: number): RGB => [mix(a[0], b[0], s), mix(a[1], b[1], s), mix(a[2], b[2], s)]
const tint = (a: RGB, g: number): RGB => [a[0] * g, a[1] * g, a[2] * g]
// Work in radiance until the final exposure. A 2.0 display gamma suffices
// for this plate. Point sources can be much brighter than diffuse white.
const rgb = (r: number, g: number, b: number): RGB => [sq(r / 255), sq(g / 255), sq(b / 255)]
function random(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}
const rand = random(1980101)
const noise = Float32Array.from({ length: 512 * 512 }, () => rand() * 2 - 1)
function n(x: number, y: number) {
  const X = Math.floor(x),
    Y = Math.floor(y)
  const a = X & 511,
    b = (X + 1) & 511,
    c = (Y & 511) * 512,
    d = ((Y + 1) & 511) * 512
  const u = cubic(x - X),
    v = cubic(y - Y)
  return mix(mix(noise[a + c], noise[b + c], u), mix(noise[a + d], noise[b + d], u), v)
}
// Rotate the octaves in cloud space, before projecting them onto the sky.
function air(x: number, y: number, k = 6) {
  let a = 0.55,
    q = 0
  for (let i = 0; i < k; i++) {
    q += a * n(x, y)
    const next = x * 1.862 + y * 0.928 + 1.57
    y = y * 1.862 - x * 0.928 + 27.43
    x = next
    a *= 0.526
  }
  return q
}
function path(points: Point[], x: number) {
  for (let i = 1; i < points.length; i++) {
    const [u, v] = points[i - 1],
      [s, t] = points[i]
    if (x <= s) return mix(v, t, clip((x - u) / (s - u)))
  }
  return points[points.length - 1][1]
}
function expose(i: number, c: RGB, v = 1) {
  film[i] = v * c[0]
  film[i + 1] = v * c[1]
  film[i + 2] = v * c[2]
}
function wash(i: number, c: RGB, t: number) {
  film[i] += t * (c[0] - film[i])
  film[i + 1] += t * (c[1] - film[i + 1])
  film[i + 2] += t * (c[2] - film[i + 2])
}
function emit(i: number, c: RGB, v: number) {
  film[i] += v * c[0]
  film[i + 1] += v * c[1]
  film[i + 2] += v * c[2]
}

// The dark cloud deck thins first over the eastern hills. A small break in
// the higher layer admits cold skylight above the warmer underside.
const cloudEdge: Point[] = [
  [0, 148],
  [74, 151],
  [210, 136],
  [353, 141],
  [489, 134],
  [653, 116],
  [750, 99],
  [880, 122],
  [1018, 109],
]
const afterglow: Point[] = [
  [0, 192],
  [165, 195],
  [373, 193],
  [542, 179],
  [716, 176],
  [821, 169],
  [973, 178],
  [1018, 174],
]
const cobalt = rgb(19, 55, 95),
  twilight = rgb(81, 102, 144),
  blush = rgb(201, 125, 145),
  peach = rgb(255, 143, 108)
const squall = rgb(15, 45, 76),
  lowVapor = rgb(74, 79, 108),
  farMist = rgb(109, 89, 115)
function sky() {
  for (let ix = 0; ix < W; ix++) {
    const x = (ix + 0.5) / scale
    const cloudBottom = path(cloudEdge, x),
      redBand = path(afterglow, x)
    for (let iy = 0; iy < waterY; iy++) {
      const y = (iy + 0.5) / scale
      const i = (iy * W + ix) * 3
      const wind = air(27 + x * 0.0065, y * 0.021 + 7)
      const curl = air(x * 0.022 - 41 + wind * 0.48, y * 0.075 - 12)
      const eddy = air(16 + x * 0.049 + wind * 0.61, 67 + y * 0.094 + curl * 0.47, 4)
      const opening = bell((x - 731) / 64) * bell((y - 36 + 11 * curl + 8 * eddy) / 21)
      const pink = y - redBand + wind * 5 + 2 * eddy
      const lower = ease(-115, -14, pink)
      const band = ease(-53, 0, pink) * ease(43, 2, pink)
      let col = blend(cobalt, twilight, 0.25 + 0.75 * lower)
      col = blend(col, blush, ease(-55, 4, pink) * 0.87)
      col = blend(col, peach, band * (0.75 + 0.23 * Math.cos(x * 0.022)))
      // Ragged shadow in front of the luminous band, with its own tighter
      // scale and much smaller apparent height near the horizon.
      const lowerAir = air(x * 0.018 + 5 + curl * 0.25, 30 + y * 0.124 + wind)
      const veil = air(x * 0.011 + 1 + wind * 0.19, y * 0.162 + 29 + curl * 0.8, 4)
      const gust = 0.62 * lowerAir + 0.38 * veil
      const clouds = ease(-0.23, 0.29, gust + wind * 0.23 + curl * 0.14 - 0.04 + pink * 0.006)
      const weight = 0.89 * clouds * ease(-88, -30, pink)
      col = blend(col, blend(lowVapor, farMist, band), weight)
      const shelf = y - cloudBottom + 13 * wind + 12 * curl + 9 * eddy + 7 * lowerAir + 2 * veil
      const density = ease(20, -11, shelf)
      const vapor = clip(0.42 + 0.65 * wind + 0.6 * curl + 0.26 * eddy)
      let front = blend(squall, rgb(42, 83, 128), vapor * 0.57)
      front = blend(front, rgb(83, 88, 123), ease(-40, 22, shelf) * (0.34 + 0.5 * vapor))
      const rift = ease(0.3, 1.49, opening + 0.47 * wind + 0.43 * curl + 0.76 * eddy - 0.54 * lowerAir)
      front = blend(front, rgb(79, 137, 190), rift * 0.93 * opening)
      const t = clip(0.091 + 0.849 * density + 0.081 * eddy)
      col = blend(col, front, t)
      const wisps = ease(0.11, 0.51, gust + 0.14 * eddy) * ease(32, 2, Math.abs(pink + 16))
      col = blend(col, lowVapor, 0.65 * wisps)
      const scud = air(x * 0.024 + wind * 0.34 + 2, y * 0.077 + curl * 0.21 + 41, 5)
      const floor = ease(9, -2, pink + 19 + 6 * curl + 6 * wind + 12 * scud)
      const ceiling = ease(-59, -29, pink + 4 * scud + 4 * wind)
      const back = ease(-0.45, 0.18, 0.67 * scud + gust * 0.31 + 0.18 * wind + 0.11)
      col = blend(
        col,
        blend(rgb(39, 58, 93), rgb(108, 88, 114), 0.66 - 0.3 * wind),
        floor * ceiling * back * 0.98,
      )
      const gap = bell((pink + 5.1 - 1.72 * eddy) / 9.7)
      col = blend(col, peach, gap * 0.58 * clip(0.54 - gust - 0.43 * wind))
      const rim = bell((pink + 13 - 11 * scud + 7.4 * lowerAir) / 6.1)
      col = blend(col, rgb(242, 144, 117), 0.42 * rim * ease(-0.45, 0.12, -curl - 0.07 * eddy))
      const vaporBand = bell((pink + 42 + 12 * scud + 7 * gust) / 14)
      col = blend(col, rgb(40, 58, 91), 0.76 * vaporBand * ease(-0.55, 0.3, wind - 2 * gust))
      const streak = air(x * 0.036 + 222 + gust * 0.5, y * 0.113 + 70.71 + scud, 4)
      const haze = bell((pink - 4 + 5 * curl + 8 * gust) / 7.7) * ease(-0.41, 0.12, streak + wind * 0.55)
      col = blend(col, rgb(95, 77, 99), 0.66 * haze)
      const rimCloud = bell((pink + 23 + 12 * wind + 7 * scud) / 6.1) * ease(-0.37, 0.18, streak - 0.4 * eddy)
      col = blend(col, rgb(61, 74, 99), 0.66 * rimCloud)
      expose(i, col, 0.98 + 0.125 * wind + 0.093 * curl + 0.127 * eddy + 0.174 * gap)
    }
  }
}

// Three profiles run behind the city. The low central pass leaves room for
// the camera body when the illustration and this plate are assembled.
function range(points: Point[], key: number, relief: number, top: RGB, foot: RGB) {
  for (let ix = 0; ix < W; ix++) {
    const x = (ix + 0.5) / scale
    const h =
      path(points, x) +
      (key === 11 ? 7 + 7 * bell((x - 151) / 157) : 0) +
      relief * (air(x * 0.04, key, 5) + 0.32 * air(x * 0.18, key + 1.3, 4))
    for (let iy = Math.floor(h * scale); iy < waterY; iy++) {
      const y = (iy + 0.5) / scale,
        d = y - h
      const gullies = air((x - 0.5 * d) * 0.035, 18.63 + key + y * 0.011, 4)
      const scatter = 0.17 * air(x * 0.015, key + 0.016 * y, 4)
      const v = clip(ease(0, 77, d) + scatter + 0.145 * gullies)
      wash(3 * (iy * W + ix), tint(blend(top, foot, v), 1 + 0.24 * gullies), clip(0.5 + d * scale))
    }
  }
}
function hills() {
  range(
    [
      [0, 212],
      [20, 203],
      [38, 207],
      [71, 200],
      [111, 210],
      [152, 207],
      [192, 212],
      [242, 197],
      [260, 204],
      [303, 198],
      [335, 203],
      [349, 195],
      [391, 205],
      [446, 202],
      [521, 214],
      [566, 205],
      [617, 195],
      [646, 201],
      [662, 196],
      [711, 202],
      [737, 188],
      [761, 195],
      [809, 184],
      [854, 193],
      [882, 185],
      [934, 195],
      [981, 178],
      [1018, 183],
    ],
    11,
    8,
    rgb(94, 84, 109),
    rgb(69, 75, 99),
  )
  range(
    [
      [0, 214],
      [36, 221],
      [92, 214],
      [124, 207],
      [159, 219],
      [201, 217],
      [249, 202],
      [278, 208],
      [306, 211],
      [333, 220],
      [394, 227],
      [432, 217],
      [448, 218],
      [514, 213],
      [543, 209],
      [590, 218],
      [608, 216],
      [646, 210],
      [661, 202],
      [721, 197],
      [749, 199],
      [780, 192],
      [816, 197],
      [850, 184],
      [901, 193],
      [920, 183],
      [976, 191],
      [1000, 186],
      [1018, 192],
    ],
    69,
    5,
    rgb(52, 67, 95),
    rgb(54, 69, 93),
  )
  range(
    [
      [0, 214],
      [26, 223],
      [45, 218],
      [70, 210],
      [88, 207],
      [117, 199],
      [128, 198],
      [137, 201],
      [155, 210],
      [171, 209],
      [190, 218],
      [213, 220],
      [249, 214],
      [272, 221],
      [299, 224],
      [322, 217],
      [351, 215],
      [404, 221],
      [438, 220],
      [482, 228],
      [527, 225],
      [566, 216],
      [589, 217],
      [627, 225],
      [650, 221],
      [698, 210],
      [713, 216],
      [735, 209],
      [791, 213],
      [830, 210],
      [918, 200],
      [940, 213],
      [994, 205],
      [1018, 211],
    ],
    92,
    4,
    rgb(22, 48, 79),
    rgb(38, 57, 81),
  )
}

// The city uses fractional-pixel coverage. Lamps remain separate from
// reflected glass and unlit walls, including on the far bank.
function block(x: number, y: number, w: number, h: number, c: RGB, light = false) {
  const left = scale * x,
    right = scale * (x + w),
    top = scale * y,
    bottom = scale * (y + h)
  const x0 = Math.max(0, Math.floor(left)),
    x1 = Math.min(W, Math.ceil(right))
  const y0 = Math.max(0, Math.floor(top)),
    y1 = Math.min(waterY, Math.ceil(bottom))
  for (let j = y0; j < y1; j++) {
    let i = 3 * (j * W + x0)
    const v = Math.min(j + 1, bottom) - Math.max(j, top)
    for (let k = x0; k < x1; k++, i += 3) {
      const cover = v * (Math.min(k + 1, right) - Math.max(k, left))
      if (light) emit(i, c, cover)
      else wash(i, c, cover)
    }
  }
}
const tungsten: RGB = [1, 0.35, 0.091],
  sodium: RGB = [1, 0.243, 0.036],
  ivory: RGB = [1, 0.67, 0.35]
const workLight: RGB = [0.47, 0.71, 1],
  signal: RGB = [1, 0.078, 0.014]
function pool(x: number, y: number, rx: number, ry: number, c: RGB, v: number) {
  const X = x * scale - 0.5,
    Y = y * scale - 0.5,
    a = rx * scale,
    b = ry * scale
  const x0 = Math.max(0, Math.floor(X - 2.8 * a)),
    x1 = Math.min(W, Math.ceil(X + 2.8 * a))
  const y0 = Math.max(0, Math.floor(Y - 2.8 * b)),
    y1 = Math.min(waterY, Math.ceil(Y + 2.8 * b))
  for (let j = y0; j < y1; j++) {
    let i = 3 * (j * W + x0)
    const vj = v * bell((j - Y) / b)
    for (let k = x0; k < x1; k++, i += 3) emit(i, c, vj * bell((k - X) / a))
  }
}
function bulb(x: number, y: number, r: number, v: number, c: RGB = tungsten) {
  pool(x, y, r, r, c, v)
  pool(x, y, r * 2.51, r * 2.51, c, v * 0.072)
  if (v > 1) pool(x, y, r * 6, r * 6, c, v * 0.0091)
}
const night = rgb(13, 33, 57)
const glass = rgb(28, 53, 85)
const stone = rgb(40, 55, 78)
const rear = rgb(48, 63, 84)
const bronze = rgb(56, 61, 79)
const blue = rgb(35, 55, 82)
const walls = [rear, blue, glass, night]
// Each floor has a use. Offices have long, often continuous strips, homes
// have separate pairs of lights and the plant rooms are mostly unlit.
function building(x: number, w: number, y: number, depth: number, lit = 0.18, office = false) {
  const wall = tint(walls[depth], 0.74 + 0.5 * rand())
  const east = rand() < 0.54
  const breakAt = (east ? 0.21 : 0.58) + 0.25 * rand()
  const turn = breakAt * w
  const bottom = shore - 2
  const pitch = 1.97 + depth * 0.685 + 0.64 * rand()
  const bay = (office ? 0.68 : 0.93) * pitch
  const floors = Math.floor((bottom - y) / pitch)
  const setback = w * (0.1 + 0.19 * rand())
  if (rand() < 0.72) {
    const cage = 0.66 + rand() ** 1.3 * w * 0.174
    block(x + setback, y - cage, w * (0.12 + 0.5 * rand()), cage + 0.4, wall)
    if (w > 11 && rand() > 0.62) {
      const top = y - 1.4 - cage - rand() * 4
      block(x + setback + 1, top, 0.54, y - top, wall)
      if (rand() > 0.5) bulb(x + setback + 1.27, top, 0.43, 0.72, signal)
    }
  }
  block(x, y, w, bottom - y, wall)
  block(x + turn, y, w - turn, bottom - y, tint(wall, east ? 0.52 : 1.49))
  block(x, y, w, 0.44, blend(wall, bronze, 0.34))
  for (let j = 0; j < floors; j++) {
    const top = y + (j + 0.6) * pitch
    const bayHeight = pitch * (0.29 + rand() * 0.26)
    const aspect = rand(),
      continuous = office && rand() < 0.14
    if (rand() < 0.27) block(x, top - 0.3, w, 0.45, tint(wall, 0.5))
    const unoccupied = rand() < 0.19
    const dist = 1 - depth / 4
    let previous = rand()
    for (let u = bay * 0.42; u < w - 0.67 * bay; u += bay) {
      const width = bay * (office ? 0.68 : 0.54)
      const occupancy = lit * (aspect * 0.91 + 0.67) * (u < turn === east ? 0.76 : 1.18)
      const canGlow = !unoccupied && (continuous || rand() < (previous < 0.5 ? occupancy : 0.45 * occupancy))
      if (canGlow) {
        const hue = rand() < 0.05 ? workLight : rand() < 0.15 ? ivory : rand() < 0.31 ? tungsten : sodium
        const E = (0.24 + 2.36 * rand() ** 2) * (1 - 0.43 * dist)
        block(x + u, top, width, bayHeight, tint(hue, E), true)
        if (E > 0.73) pool(x + u + 0.5 * width, top + 0.5 * bayHeight, 2, 2, hue, E * 0.05)
        previous = 0
      } else {
        if (rand() < 0.63) block(x + u, top, width, bayHeight, tint(wall, 0.38 + 1.6 * rand()))
        previous = 1
      }
    }
  }
}
function outskirts() {
  const belt: Point[] = [
    [0, 36],
    [141, 40],
    [232, 34],
    [278, 51],
    [316, 37],
    [457, 41],
    [545, 33],
    [641, 46],
    [685, 54],
    [720, 67],
    [754, 59],
    [793, 76],
    [885, 73],
    [933, 68],
    [980, 77],
    [1018, 51],
  ]
  for (let level = 0; level < 3; level++) {
    for (let x = -12; x < frame;) {
      const w = 3 + rand() * (6 + level * 5)
      const ht = path(belt, x) * (0.36 + 0.66 * rand() ** 1.24) * (1 - 0.19 * level)
      building(x, w, shore - ht, level, 0.17 + 0.09 * rand(), rand() < 0.35)
      x += w * (0.67 + rand() * 0.57)
    }
  }
}
function windowStrip(x: number, y: number, w: number, count: number, step: number, strength: number) {
  for (let j = 0; j < count; j++) {
    const hue = rand() > 0.29 ? sodium : tungsten
    const v = strength * (0.68 + 0.72 * rand())
    const yy = y + step * j
    const cols = Math.max(1, Math.round(w / 2.3))
    const slot = w / cols
    for (let k = 0; k < cols; k++) {
      if (rand() > 0.82) continue
      block(
        x + k * slot,
        yy,
        slot * 0.77,
        step * (0.49 + 0.18 * rand()),
        tint(hue, v * rand() * 1.17 + 0.25),
        true,
      )
    }
    pool(x + 0.5 * w, yy + 0.3 * step, w + 0.5, step, hue, v * 0.026)
  }
}
function mast(x: number, tip: number, h: number, lit = true) {
  block(x - 0.68, tip + h * 0.38, 1.36, 0.63 * h, night)
  block(x - 0.34, tip, 0.68, h, night)
  if (lit) {
    block(x - 0.41, tip + h * 0.49, 0.87, 2.6, tint(sodium, 1.73), true)
    bulb(x, tip, 0.76, 1.8, sodium)
  }
}
function downtown() {
  for (const [x, w, y] of [
    [677, 13, 228],
    [714, 14, 216],
    [738, 11, 220],
    [778, 21, 205],
    [810, 16, 198],
    [846, 14, 188],
    [895, 22, 210],
    [914, 14, 192],
    [960, 9, 196],
    [990, 18, 208],
  ]) {
    building(x, w, y, 1, 0.22, true)
  }
  // Stepped brick exchange and smaller neighbors, entering from the west.
  building(712, 19, 232, 2, 0.2)
  building(728, 20, 221, 2, 0.2, true)
  windowStrip(728, 224, 12, 1, 4, 1.3)
  building(755, 30, 207, 2, 0.1)
  building(760, 22, 196, 2, 0.1)
  block(763, 192, 15, 5, glass)
  block(767, 191, 7, 2, glass)
  bulb(772, 200, 0.92, 1.45)
  windowStrip(775, 214, 3.4, 3, 4.6, 0.35)

  // Pair of aerials and a recessed lantern behind the two roof fins.
  building(788, 23, 174, 3, 0.12)
  for (const fx of [790, 805]) {
    block(fx, 158, 3.4, 21, night)
    block(fx + 0.66, 154, 1.82, 8, night)
    mast(fx + 1.5, 149 - rand() * 4, 15, false)
    bulb(fx + 1.4, 154, 0.56, 1.32, sodium)
  }
  block(794, 170, 11, 11, glass)
  windowStrip(797, 180, 5, 2, 4.1, 0.65)
  windowStrip(800, 194, 9, 4, 5, 2)
  windowStrip(802, 217, 7, 3, 5, 1.2)
  windowStrip(797, 234, 10, 2, 4.2, 1.5)
  block(798, 178, 0.94, 70, stone)
  // Narrow neighboring tower separated by a notch of sky.
  building(830, 20, 162, 3, 0.115, true)
  block(834, 160, 12, 3, night)
  mast(841, 151, 11, false)
  bulb(833, 162, 0.65, 1.5, signal)
  bulb(847, 162, 0.65, 1.5, signal)
  windowStrip(846, 183, 3, 2, 5, 0.86)
  windowStrip(835, 212, 5, 1, 6, 0.9)

  // Harbor tower. The central shaft rises through the setbacks. A narrow
  // eastern return catches the lit stair and a handful of service floors.
  building(859, 35, 132, 2, 0.083)
  building(863, 26, 123, 3, 0.096)
  building(870, 16, 104, 3, 0.13)
  block(873, 99, 9, 6, night)
  block(876, 95, 5, 5, night)
  block(874, 101, 3, 108, tint(blue, 0.59))
  block(881, 108, 2, 112, glass)
  block(891, 140, 0.75, 86, bronze)
  block(864, 134, 2, 92, tint(blue, 0.79))
  mast(880, 66, 33)
  windowStrip(877, 85, 2.15, 3, 4.5, 1.7)
  windowStrip(875, 103, 5, 5, 4.3, 1.72)
  windowStrip(884, 116, 2, 3, 4.9, 1.7)
  windowStrip(881, 136, 4, 5, 5.1, 0.78)
  windowStrip(875, 160, 3, 3, 5.4, 1.9)
  windowStrip(883, 174, 8, 3, 4.6, 1.1)
  windowStrip(877, 194, 4, 8, 4, 2.4)
  windowStrip(886, 198, 6, 8, 4.1, 1.1)
  windowStrip(877, 224, 14, 3, 4, 1.8)
  bulb(873, 102, 0.85, 1.3)
  bulb(889, 129, 0.79, 1.1, sodium)
  bulb(862, 150, 0.84, 1.31)

  // Broad hotel and low block between towers. A lit gallery at the base
  // makes a distinct, level band among all the staggered apartment windows.
  building(903, 16, 211, 2, 0.18)
  building(931, 34, 163, 3, 0.168, true)
  block(935, 158, 28, 6, night)
  block(933, 161, 2, 56, glass)
  block(953, 163, 2, 81, tint(blue, 0.62))
  mast(963, 155, 8, false)
  windowStrip(935, 161, 11, 1, 4.9, 1.52)
  windowStrip(956, 180, 7, 2, 4, 0.84)
  windowStrip(937, 190, 4, 2, 4.9, 0.75)
  windowStrip(948, 210, 11, 1, 4.3, 1.8)
  windowStrip(939, 247, 17, 2, 5, 1.74)
  bulb(964, 157, 0.61, 1.5, sodium)
  building(978, 11, 205, 2, 0.17)
  building(1002, 24, 219, 2, 0.24)
  for (const [x, w, y] of [
    [707, 22, 245],
    [732, 12, 242],
    [745, 15, 239],
    [749, 11, 230],
    [770, 12, 246],
    [783, 14, 232],
    [812, 16, 226],
    [822, 14, 241],
    [841, 15, 233],
    [852, 11, 208],
    [862, 13, 225],
    [892, 12, 216],
    [915, 14, 232],
    [924, 13, 233],
    [960, 16, 242],
    [981, 23, 230],
    [1013, 14, 232],
  ]) {
    building(x, w, y, 3, 0.125)
  }
}

function nightShift() {
  const shift = random(24388)
  // Office interiors pick out a few corners and setbacks. The upper
  // mechanical floors carry warning lights.
  const lamp: RGB = [1, 0.35, 0.033]
  for (const [x, y, cols, rows, pitch, fill] of [
    [720, 235, 2, 5, 3.3, 0.33],
    [733, 224, 5, 5, 2.83, 0.42],
    [758, 211, 2, 7, 3.4, 0.17],
    [762, 197, 4, 3, 4, 0.29],
    [767, 208, 4, 10, 4.05, 0.14],
    [790, 179, 4, 11, 4, 0.1],
    [800, 182, 4, 10, 4.21, 0.33],
    [801, 232, 4, 6, 4.1, 0.62],
    [812, 229, 3, 7, 4.8, 0.2],
    [824, 241, 3, 6, 4.3, 0.23],
    [832, 168, 6, 13, 4.05, 0.071],
    [843, 173, 2, 13, 4.05, 0.23],
    [833, 229, 3, 5, 4, 0.12],
    [864, 132, 2, 19, 4.19, 0.16],
    [871, 106, 2, 7, 3.61, 0.41],
    [883, 111, 1, 6, 4.3, 0.55],
    [871, 157, 3, 14, 4.12, 0.13],
    [880, 149, 3, 10, 4.1, 0.19],
    [886, 139, 2, 13, 4.31, 0.41],
    [879, 198, 2, 11, 4, 0.51],
    [886, 225, 2, 9, 4.13, 0.74],
    [897, 222, 2, 9, 4.27, 0.1],
    [915, 235, 3, 7, 4, 0.32],
    [934, 167, 6, 17, 4.13, 0.127],
    [947, 174, 6, 16, 4.13, 0.155],
    [935, 222, 3, 6, 4.11, 0.35],
    [957, 222, 2, 6, 4.11, 0.32],
    [940, 253, 6, 3, 4.13, 0.75],
    [981, 235, 5, 6, 4.1, 0.25],
    [1004, 221, 4, 8, 4.1, 0.31],
  ]) {
    for (let j = 0; j < rows; j++) {
      if (shift() < 0.2) continue
      const floor = y + j * pitch,
        v = 0.58 + shift() ** 2 * 1.92
      for (let k = 0; k < cols; k++) {
        if (shift() > fill) continue
        const left = x + 2.48 * k
        const hue = shift() < 0.79 ? lamp : tungsten
        const energy = v * (0.49 + shift() * 0.81)
        block(left, floor, 1.17 + 0.56 * shift(), 1.14 + 0.92 * shift(), tint(hue, energy), true)
        pool(left + 0.66, floor + 0.77, 1.44, 1.42, hue, 0.081 * energy)
      }
    }
  }
  for (const [x, y] of [
    [733, 222],
    [778, 199],
    [820, 222],
    [856, 207],
    [887, 125],
    [918, 191],
    [978, 204],
    [1009, 219],
  ]) {
    block(x, y - 2, 0.52, 4, night)
    bulb(x, y - 2, 0.55, 1.35, shift() > 0.46 ? sodium : signal)
  }
  // At the foot of the hills the ridge road and lit apartments run along
  // the contour. A few houses are visible only by their warm reflections.
  for (let x = 4; x < 714;) {
    const y = 250 + 7.1 * n(x * 0.027, 97) + shift() * 5.8
    const rows = 1 + Math.floor(shift() * 4),
      suites = 2 + Math.floor(shift() * 5)
    const width = 2.13 * suites
    block(x, y, width, (rows + 1) * 3.1, tint(blue, 0.43 + 0.68 * shift()))
    for (let k = 0; k < suites; k++)
      for (let j = 0; j < rows; j++) {
        if (shift() < 0.61) continue
        const hue = shift() > 0.86 ? workLight : lamp
        block(x + 1 + 2.13 * k, y + 1 + 3.1 * j, 1.15, 1.73, tint(hue, 0.13 + 0.66 * shift()), true)
      }
    x += width + 2 + shift() * 15
  }
}

// Salt haze catches the lamps near the foot of the towers.
function fog() {
  const haze = rgb(86, 106, 134)
  for (let j = Math.floor(198 * scale); j < waterY; j++) {
    const y = (j + 0.5) / scale
    for (let k = 0; k < W; k++) {
      const x = (k + 0.5) / scale
      const a = air(x * 0.022, y * 0.069, 5),
        b = air(x * 0.048 + a, y * 0.177, 4)
      const thick = bell((x - 855) / 44) + 0.28 * bell((x - 130) / 73) + 0.38 * bell((x - 468) / 104)
      const amount = bell((y - 259 + 16 * a) / 19) * clip(0.64 + a + b * 0.51) * (0.065 + 0.56 * thick)
      wash(3 * (j * W + k), haze, amount)
      emit(3 * (j * W + k), ivory, 0.17 * sq(amount))
    }
  }
}
interface Source {
  x: number
  brightness: number
  extent: number
  width: number
  color: RGB
}
const lamps: Source[] = []
function docks() {
  const hull = rgb(10, 23, 40)
  for (let x = -4; x < frame;) {
    const w = 3 + rand() * 15
    building(x, w, shore - 5 - rand() ** 2 * 11, 3, 0.29, true)
    x += w * (0.78 + rand())
  }
  block(0, shore - 5, frame, 5.2, hull)
  for (let x = 0; x < frame;) {
    const w = 2 + rand() * 27
    block(x, shore - 5 - rand() * 2, w, 2, night)
    block(x, shore - 2, w, 1.14, tint(blue, 0.6 + 0.68 * rand()))
    x += w + 0.2
  }
  // Distant points climb the foothills, then groups of street lamps on
  // the piers. Bright areas have a darker interruption on either side.
  for (let x = -5; x < frame;) {
    const count = 2 + Math.floor(rand() * 7)
    const step = 2.9 + 5.4 * rand()
    const y = shore - 15 - rand() ** 1.27 * 21
    const incline = rand() - 0.5
    for (let i = 0; i < count; i++) {
      const u = x + i * step,
        v = y + i * incline + rand() ** 3 * 2.4
      if (rand() < 0.35 || (u > 704 && rand() < 0.68)) continue
      const size = 0.54 + 0.61 * rand()
      bulb(u, v, size, 0.55 + rand() * 1.93, rand() < 0.13 ? workLight : rand() < 0.43 ? sodium : tungsten)
    }
    x += count * step * (0.48 + rand())
  }
  for (let x = -7; x < frame;) {
    const y = shore - 6 - rand() ** 2 * 9
    const step = 2.56 + rand() * 7
    const span = 2 + Math.floor(rand() * 8)
    const power = 0.47 + 1.64 * rand() ** 2
    const hue = rand() < 0.72 ? sodium : tungsten
    for (let i = 0; i < span; i++) {
      const u = x + step * i
      if (rand() < 0.19) continue
      const elev = y + (rand() - 0.5) * 1.73
      const e = power * (0.7 + rand())
      block(u - 0.28, elev, 0.56, shore - elev - 4.6, night)
      bulb(u, elev, 0.61 + rand() * 0.72, e * 1.27, hue)
      if (e > 0.8)
        lamps.push({
          x: u,
          brightness: 0.026 * e,
          extent: 21 + rand() * 39,
          width: 1.43 + rand() * 1.66,
          color: hue,
        })
    }
    x += span * step + rand() * 8 - 5
  }
  // Each brighter group on land also contributes the same colors to the
  // glints below. The strength and spread vary with the pier's frontage.
  const runs = [
    [11, 6, 0.48, 53, 2],
    [47, 6, 0.6, 75, 2.4],
    [78, 10, 0.53, 57, 2.7],
    [117, 8, 1.41, 94, 3.72],
    [139, 15, 1.93, 97, 4.88],
    [179, 5, 0.46, 67, 2],
    [201, 7, 0.53, 63, 2],
    [246, 9, 0.8, 72, 2.4],
    [283, 11, 1.29, 96, 3.67],
    [301, 7, 0.8, 77, 3],
    [332, 5, 0.41, 64, 2],
    [365, 6, 0.87, 76, 2.4],
    [395, 3, 0.52, 71, 2],
    [441, 14, 0.86, 80, 4.1],
    [452, 6, 0.71, 60, 2.9],
    [507, 8, 0.55, 59, 2],
    [560, 14, 0.81, 78, 4.3],
    [583, 6, 0.63, 55, 3.2],
    [640, 17, 0.61, 59, 3.2],
    [690, 8, 0.53, 63, 1.7],
    [713, 6, 0.58, 71, 2.3],
    [732, 8, 0.72, 91, 2.4],
    [786, 17, 3.14, 146, 5.77],
    [804, 7, 0.91, 74, 2.5],
    [841, 12, 1.06, 78, 3.2],
    [864, 9, 0.87, 91, 2.7],
    [883, 18, 2.61, 138, 5.31],
    [916, 7, 0.87, 91, 2.8],
    [949, 9, 0.9, 83, 2.9],
    [975, 13, 2.06, 135, 4.44],
    [991, 6, 0.72, 77, 1.7],
    [1013, 6, 0.5, 49, 2.9],
  ]
  for (const [x, w, E, extent, width] of runs) {
    const y = shore - (x > 821 && x < 900 ? 12.1 : x > 747 && x < 809 ? 9.4 : 5.6) - 3.27 * rand()
    const color = blend(sodium, tungsten, 0.13 + 0.79 * rand())
    const count = Math.round(1 + w * 0.37)
    lamps.push({
      x,
      brightness: E * clip(0.014 + 0.161 * E + 0.144 * ease(1.17, 2.5, E)),
      extent,
      width,
      color,
    })
    for (let k = 0; k < count; k++) {
      const u = x + 1.17 * w * ((k + 0.5) / count - 0.5),
        v = y + 5.18 * (rand() - 0.5)
      const r = 0.77 + 0.21 * E + rand() * 0.39
      const strength = E * (0.68 + 1.61 * rand())
      block(u - 0.32, v, 0.64, shore - v - 4.9, night)
      bulb(u, v, r, strength, color)
      pool(u, v, 5.7, 0.51, color, 0.21 * E)
      if (E > 1.13 && k % 3 !== 1) {
        block(u - 0.57, v - r, 1.14, 2 * r + 0.87, tint(ivory, E * 0.89), true)
        bulb(u, v - r * 0.84, 0.86, 1.41, ivory)
      }
    }
    pool(x, y, w + 1.3, w * 0.62, color, 0.039 * E)
    if (E > 1.55) pool(x, y, w * 1.96, w * 1.24, color, 0.018 * E)
  }
  // The edge of a jetty interrupts the incoming glow at water level.
  block(749, shore - 2.3, 134, 1.9, night)
  block(858, shore - 3, 104, 3, hull)
  block(957, shore - 2.6, 61, 3, hull)
  block(35, shore - 1.91, 129, 2.1, hull)
  for (const [x, y] of [
    [21, 277],
    [592, 277],
    [781, 277.3],
    [918, 277],
    [921, 277],
    [993, 277.4],
  ]) {
    bulb(x, y, 0.54, 1.5, sodium)
  }
}

function esplanade() {
  // Small illuminated ferry shelters and a rail of lights on the main pier.
  // Interruptions from stanchions and a couple of dark roofs keep the
  // waterfront from becoming a single band of light.
  const sodiumWhite: RGB = [1, 0.32, 0.074]
  const fixture = random(7591)
  for (const [x, y, length, count] of [
    [26, 273, 28, 8],
    [59, 269, 25, 11],
    [76, 274, 33, 10],
    [115, 270, 22, 6],
    [139, 270, 18, 6],
    [182, 273, 16, 5],
    [280, 270, 25, 11],
    [385, 267, 34, 10],
    [438, 270, 18, 7],
    [482, 272, 16, 6],
    [510, 273, 19, 6],
    [543, 271, 12, 4],
    [643, 270, 23, 8],
    [681, 274, 16, 6],
    [716, 269, 38, 11],
    [749, 273, 18, 6],
    [780, 268, 35, 9],
    [824, 265, 34, 11],
    [864, 268, 37, 12],
    [902, 272, 17, 6],
    [926, 270, 15, 7],
    [976, 271, 19, 6],
    [1004, 274, 13, 5],
  ]) {
    const spread = length / count
    const roof = y + (0.75 + fixture()) * 1.1
    block(x - 1, roof - 0.43, length + 2, 0.45, glass)
    if (length > 21) block(x, roof + 3, length, 1.41, night)
    for (let j = 0; j < count; j++) {
      const u = x + (j + 0.5) * spread
      block(u, roof, 0.37, shore - 2 - roof, night)
      if (fixture() > 0.62) continue
      const E = 0.25 + 1.44 * fixture() ** 2
      const color = fixture() < 0.82 ? sodiumWhite : tungsten
      block(u + 0.3, roof, 0.51 * spread, 1.82, tint(color, E), true)
      pool(u + 0.6, roof + 1, 0.51 * spread, 1.3, color, E * 0.23)
    }
    if (fixture() < 0.51) continue
    const first = x + length * 0.1
    for (let k = 0; k < 3; k++) {
      const post = first + k * 8.4
      block(post, y - 6, 0.45, 7, glass)
      bulb(post + 0.2, y - 5, 0.89, 0.96 + fixture() ** 3 * 1.56, sodium)
    }
  }
  for (const [x, y] of [
    [41, 264],
    [71, 263],
    [153, 268],
    [258, 264],
    [446, 262],
    [690, 262],
    [754, 261],
    [789, 262],
    [839, 258],
    [846, 258],
    [864, 258],
    [892, 252],
    [904, 267],
    [1002, 267],
  ]) {
    block(x - 0.31, y, 0.62, shore - 5 - y, night)
    bulb(x, y, 0.87, 2.19, sodiumWhite)
  }
  for (const [x, y] of [
    [783, 270],
    [793, 269],
    [834, 265],
    [847, 263],
    [866, 265],
    [885, 264],
    [892, 264],
    [966, 273],
    [974, 273],
  ]) {
    block(x - 0.71, y - 2, 1.42, 2.95, tint(tungsten, 2.9), true)
    pool(x, y, 1.52, 1.81, tungsten, 2.31)
    pool(x, y, 4.8, 4.8, sodiumWhite, 0.36)
    pool(x, y, 5.4, 8.6, sodium, 0.091)
  }
}

function water() {
  const skyBlue = rgb(34, 64, 98),
    deep = rgb(12, 31, 56)
  // Only evaluate the lights close enough in azimuth to touch each patch.
  const nearby = Array.from({ length: W }, (_, k) => lamps.filter((l) => Math.abs(l.x - k / scale) < 49))
  for (let j = waterY; j < H; j++) {
    const d = (j - waterY + 0.5) / scale,
      t = d / (H / scale - shore)
    // Successive wave crests spread farther apart with distance from the
    // far shore. Two crossing wave trains modulate the small capillaries.
    const proj = Math.log1p(d / 51)
    const ripples = 84 * proj,
      angle = Math.sqrt(0.15 + t)
    for (let k = 0; k < W; k++) {
      const i = 3 * (j * W + k)
      const x = (k + 0.5) / scale
      const swell = air(x * 0.013, 1.91 + proj * 6, 4)
      const lift = 0.85 * swell + 0.35 * n(x * 0.017, proj * 13)
      const wx = (x - 521) / (0.92 + t * 0.14)
      const wy = 1.18 * ripples + 0.71 * lift
      const ripple = n(0.046 * x + 3.21, wy * 0.49 + x * 0.007)
      const roll = n(0.026 * x, wy * 0.234 - x * 0.0061)
      const crease = n(0.089 * x + 0.13 * roll, wy * 1.32 - lift)
      const eddy = n(0.235 * x, wy * 1.77 + 0.045 * x)
      const flecks = n(0.246 * wx, 2.53 * wy + 0.016 * x)
      const slant = n(0.045 * x + 4.5 * lift, wy * 0.49 - 0.003 * x)
      const slope = 0.52 * ripple + 0.38 * roll + 0.28 * crease + 0.16 * eddy + 0.12 * flecks
      const sky = clip(0.55 + 0.16 * lift + 0.48 * slope + 0.084 * eddy + 0.16 * flecks)
      const tintAtSurface =
        (0.57 + 0.46 * sky + 0.095 * bell((d - 34) / 56)) *
        (0.83 + 0.56 * bell((x - 846) / 165)) *
        (1 + 0.069 * swell)
      const q = clip(0.51 + 0.27 * sky - 0.072 * t + 0.043 * Math.sin(x * 0.033) + 0.031 * lift)
      expose(i, blend(deep, skyBlue, q), tintAtSurface)
      // Water partly reflects the dark building faces. In the immediate
      // lee of the quay the reflected structure is more stable.
      const ky = clip((d + (0.6 + Math.sqrt(d) * 4.7) * slope) * 0.0065)
      const sampleY = Math.round(ky * 151 * scale)
      const sampleX = Math.max(
        0,
        Math.min(W - 1, Math.round(k + scale * (ripple * 5 + slant * 4 + 3 * lift) * angle)),
      )
      const sampleI = 3 * ((waterY - sampleY - 1) * W + sampleX)
      const weight = 0.055 * Math.exp(-d / 44) + 0.017
      for (let b = 0; b < 3; b++) {
        film[i + b] *= 1 - weight * 0.6
        film[i + b] += weight * Math.min(0.115, film[sampleI + b]) * 0.63
      }
      // Light glitter is narrow near the bank and broadens across the
      // foreground. A crest can either catch a lamp in full or miss it.
      const drift = (0.93 * slant + 0.55 * crease + 0.35 * eddy + 0.36 * swell) * (0.57 + 0.023 * d)
      const facets = 0.49 * ripple + 0.41 * crease + 0.094 * roll + 0.31 * eddy + 0.31 * flecks
      const fine = n(0.45 * x + 0.22 * slant, 3.49 * wy + 0.22 * crease)
      const glint =
        0.044 +
        0.12 * (1 + slope) +
        1.28 * ease(-0.24, 0.58, facets) +
        1.82 * ease(0.081, 0.67, facets + 0.51 * fine)
      const patch = clip(0.53 + 0.67 * roll + 0.34 * flecks + 0.49 * crease + 0.22 * slant)
      for (const lamp of nearby[k]) {
        const dist = d / lamp.extent
        if (dist > 1.45) continue
        const dx = x + drift - lamp.x
        const halfWidth = lamp.width * (0.71 + 0.67 * patch) + 0.017 * d
        if (Math.abs(dx) > 4.8 * halfWidth) continue
        const fade = bell(1.17 * dist) / (1 + 0.019 * d)
        const diffuse = 0.048 * bell(dx / (2.22 * halfWidth))
        const spec = bell(dx / halfWidth) * glint * (0.49 + patch)
        emit(i, lamp.color, fade * lamp.brightness * (diffuse + spec))
      }
    }
  }
}

// Focus falls on the foreground rail. The narrow point spread rounds small
// lamps without losing the roof profiles. Slightly soften the high
// frequencies in the ripples before the WebP encode.
function focus() {
  const row = new Float32Array(3 * W)
  const gaussian = (sigma: number) => {
    const weights = Array.from({ length: 2 * Math.ceil(2.7 * sigma) + 1 }, (_, k) =>
      bell((k - Math.ceil(2.7 * sigma)) / (sigma * Math.SQRT2)),
    )
    const sum = weights.reduce((a, b) => a + b)
    return weights.map((q) => q / sum)
  }
  const cityFilter = gaussian(0.553),
    waterFilter = gaussian(0.65)
  const bank = new Float32Array(film.length)
  for (let j = 0; j < H; j++) {
    const weights = j >= waterY ? waterFilter : cityFilter
    const radius = weights.length >> 1
    row.fill(0)
    for (let r = -radius; r <= radius; r++) {
      const weight = weights[r + radius]
      const start = Math.min(H - 1, Math.max(0, j + r)) * W * 3
      for (let x = 0; x < 3 * W; x++) row[x] += weight * film[start + x]
    }
    for (let x = 0; x < W; x++) {
      const offset = 3 * (j * W + x)
      for (let r = -radius; r <= radius; r++) {
        const k = 3 * Math.min(W - 1, Math.max(0, x + r))
        const q = weights[r + radius]
        bank[offset] += q * row[k]
        bank[offset + 1] += q * row[k + 1]
        bank[offset + 2] += q * row[k + 2]
      }
    }
  }
  return bank
}
function finish() {
  const canvas = createCanvas(W, H),
    context = canvas.getContext('2d')
  const img = context.createImageData(W, H)
  const hdr = focus()
  const stock = random(291733)
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const k = y * W + x
      const shade = 1.022 - 0.06 * sq((x - W * 0.51) / (0.5 * W)) - 0.054 * sq((y - H * 0.47) / (0.5 * H))
      const grain = (stock() + stock() + stock() - 1.5) * 2.79
      for (let b = 0; b < 3; b++) {
        const a = hdr[k * 3 + b] * shade
        if (!Number.isFinite(a) || a < 0) throw RangeError('Invalid radiance at (' + x + ', ' + y + ')')
        const e = a <= 0.52 ? a : 1 - 0.48 * Math.exp(-((a - 0.52) / 0.48))
        img.data[k * 4 + b] = 255 * Math.sqrt(e) + grain + (stock() - 0.5) * 1.44
      }
      img.data[k * 4 + 3] = 255
    }
  context.putImageData(img, 0, 0)
  return canvas.toBuffer('image/webp', 90)
}

async function proof(buffer: Buffer) {
  const img = await loadImage(buffer)
  if (img.width !== W || img.height !== H) throw RangeError('The encoded frame changed size')
  const paper = createCanvas(1018, 662)
  const c = paper.getContext('2d')
  c.fillStyle = '#faf7ef'
  c.fillRect(0, 0, paper.width, paper.height)
  c.imageSmoothingEnabled = true
  c.imageSmoothingQuality = 'high'
  c.drawImage(img, 0, 0, 1018, 414)
  function crop(tx: number, ty: number, w: number, h: number, anchor: number) {
    const width = (w / h) * img.height
    c.drawImage(img, (img.width - width) * anchor, 0, width, img.height, tx, ty, w, h)
  }
  crop(0, 430, 436, 225, 0.95)
  crop(457, 430, 390, 159, 0.5)
  crop(863, 430, 155, 87, 0.95)
  writeFileSync('media/covers/harbor-proof.png', paper.toBuffer('image/png'))
}
sky()
hills()
outskirts()
downtown()
nightShift()
fog()
docks()
esplanade()
water()
const file = finish()
mkdirSync('public/covers', { recursive: true })
writeFileSync('public/covers/harbor.webp', file)
if (process.argv.includes('--proof')) await proof(file)
