import { useId, type ReactNode } from 'react'
import type { Values } from '../types'

export const paper = 'var(--paper)'
export const ink = 'var(--ink)'
export const gray = 'var(--gray)'
export const wash = 'var(--wash)'
export const rule = 'var(--rule)'
export const red = 'var(--accent)'
export const oxide = 'var(--oxide)'
export const teal = 'var(--teal)'

export type MachineProps = { v: Values; revised: boolean; t: number }
export const px = (n: number) => Math.round(n * 100) / 100
export const count = (n: number) => Array.from({ length: n }, (_, i) => i)
export const move = (x: number, y: number) => 'translate(' + px(x) + ',' + px(y) + ')'

/** Scope plate marks to their figure. The submitted and worked replays
 * can be open together, including inside the enlarged view. */
export function useEtching() {
  const id = 'p' + useId().replace(/[^a-zA-Z0-9]/g, '') + '-'
  const fill = (name: string) => 'url(#' + id + name + ')'
  return {
    id,
    line: fill('line'),
    cross: fill('cross'),
    dark: fill('dark'),
    light: fill('light'),
    shadow: fill('shadow'),
    dots: fill('dots'),
    thread: fill('thread'),
    cut: fill('cut'),
  }
}

export function Marks({ id }: { id: string }) {
  return (
    <defs stroke="none" fill="none">
      <pattern
        id={id + 'line'}
        width="5"
        height="5"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(38)"
      >
        <rect width="5" height="5" fill={paper} />
        <path d="M1 0V5" stroke={ink} strokeWidth="1" />
      </pattern>
      <pattern
        id={id + 'cut'}
        width="9"
        height="9"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(38)"
      >
        <rect width="9" height="9" fill={red} />
        <path d="M1 0V9" stroke={ink} strokeWidth="1.25" />
      </pattern>
      <pattern
        id={id + 'cross'}
        width="6"
        height="6"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(-29)"
      >
        <rect width="6" height="6" fill={wash} />
        <path d="M1 0V6M0 2H6" stroke={ink} strokeWidth="1.2" />
      </pattern>
      <pattern
        id={id + 'dark'}
        width="4"
        height="4"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(32)"
      >
        <rect width="4" height="4" fill={ink} />
        <path d="M2 0V4" stroke={wash} strokeWidth=".7" />
      </pattern>
      <pattern
        id={id + 'light'}
        width="5"
        height="5"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(-42)"
      >
        <rect width="5" height="5" fill={paper} />
        <path d="M2 0V5" stroke={rule} strokeWidth=".75" />
      </pattern>
      <pattern
        id={id + 'thread'}
        width="8"
        height="12"
        patternUnits="userSpaceOnUse"
        patternTransform="skewX(-8)"
      >
        <rect width="8" height="12" fill={paper} />
        <path d="M2 0V12M5 0V12" strokeWidth="1.6" stroke={ink} />
      </pattern>
      <pattern id={id + 'dots'} width="9" height="9" patternUnits="userSpaceOnUse">
        <circle cx="1" cy="1" r=".85" fill={gray} />
        <circle cx="5.5" cy="5.5" r=".85" fill={gray} />
      </pattern>
      <pattern id={id + 'shadow'} width="6" height="6" patternUnits="userSpaceOnUse">
        <circle cx="1" cy="1" r=".85" fill={ink} />
        <circle cx="4" cy="4" r=".8" fill={ink} />
      </pattern>
    </defs>
  )
}

export function Bolt({ x, y, r = 5 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={move(x, y) + ' scale(' + r / 6 + ')'} stroke={ink} strokeWidth="1.2">
      <circle r="6" fill={paper} />
      <path d="M-4 0l2 -3.46h4L4 0 2 3.46h-4z" fill={ink} />
      <path d="M-2 0L-1 -1.7H1" fill="none" stroke={paper} strokeWidth=".72" />
    </g>
  )
}

type ArrowProps = {
  x: number
  y: number
  X: number
  Y: number
  color?: string
  both?: boolean
  w?: number
  head?: number
  dash?: string
}
export function Arrow({ x, y, X, Y, color = ink, both = false, w = 2, head = 10, dash }: ArrowProps) {
  const angle = (Math.atan2(Y - y, X - x) * 180) / Math.PI
  const triangle = 'M0 0l-' + head + ' ' + head * 0.38 + 'v-' + head * 0.76 + 'z'
  return (
    <g stroke="none" fill={color}>
      <line x1={x} y1={y} x2={X} y2={Y} strokeWidth={w} stroke={color} strokeDasharray={dash} />
      <path d={triangle} transform={move(X, Y) + ' rotate(' + angle + ')'} />
      {both && <path d={triangle} transform={move(x, y) + ' rotate(' + (angle + 180) + ')'} />}
    </g>
  )
}

type WordProps = {
  x: number
  y: number
  size?: number
  color?: string
  align?: 'start' | 'middle' | 'end'
  children: ReactNode
}
export function Word({ x, y, size = 21, color = ink, align = 'middle', children }: WordProps) {
  return (
    <text
      x={x}
      y={y}
      fill={color}
      stroke="none"
      textAnchor={align}
      fontSize={size}
      fontWeight="500"
      fontFamily="var(--mono)"
    >
      {children}
    </text>
  )
}
