import { memo } from 'react'
import { digits } from '../../rigs/format'
import { lift, sections } from '../rover'
import {
  Arrow,
  Bolt,
  Marks,
  Word,
  count,
  gray,
  ink,
  move,
  oxide,
  paper,
  px,
  red,
  rule,
  teal,
  useEtching,
  wash,
  type MachineProps,
} from './engraving'

const left = 92
const right = 656
const center = (left + right) / 2
const scale = (right - left) / 3
const railY = 65
const magnification = 25

/** Simply supported, constant EI. Superpose the exact elastic lines
 * for the middle point load and the self-weight per unit length.
 * Only beam deflection is enlarged. Cable travel keeps the span scale. */
export function railDrop(u: number, sag: number, ownSag: number) {
  const x = Math.min(u, 1 - u)
  return (sag - ownSag) * x * (3 - 4 * x * x) + ownSag * (16 / 5) * x * (1 - 2 * x * x + x ** 3)
}

type Etch = ReturnType<typeof useEtching>

function Support({ x, h, rollers, f }: { x: number; h: number; rollers?: boolean; f: Etch }) {
  const rest = railY + h
  return (
    <g transform={move(x, 0)} strokeWidth="2.1">
      <g fill={f.line}>
        <path d="M-35 480l19 -357h8l-16 357zM35 480L16 123H8l16 357z" />
        {count(6).map((i) => {
          const top = 132 + i * 55,
            w = 12 + i * 2.6
          return (
            <g key={i}>
              <path
                d={'M-' + w + ' ' + top + 'l' + (w * 2 + 1) + ' 56v-9l-' + (w * 2 + 1) + ' -56z'}
                fill={f.cross}
              />
              <path
                d={'M' + w + ' ' + top + 'l-' + (w * 2 + 1) + ' 56v-9l' + (w * 2 + 1) + ' -56z'}
                fill={paper}
              />
              <path d={'M-' + w + ' ' + top + 'h' + 2 * w} strokeWidth="3" />
              {[-1, 1].map((d) => (
                <Bolt key={d} x={d * w} y={top} r={4} />
              ))}
            </g>
          )
        })}
        <path d="M-57 491l28 -55h58l28 55z" fill={f.light} />
        <path d="M-55 491l25 -54h60l24 54M-45 491l19 -46h52l20 46" fill="none" strokeWidth="3" />
        <path d="M-29 482v-26h58v26z" fill={f.dark} />
        <path d="M-60 491H60v8H-60z" fill={f.cross} />
        {[-28, 28].map((xx) => (
          <Bolt x={xx} y={447} key={xx} r={4} />
        ))}
        <path d="M-45 500h102M-62 500h14M-34 505h83" fill="none" />
      </g>
      <path d={'M-26 131V' + (rest + 26) + 'h52V131z'} fill={f.dark} />
      <path d={'M-25 ' + (rest + 26) + 'L0 ' + rest + 'l25 26z'} fill={paper} />
      <circle cy={rest + 6} r="5" fill={ink} />
      <path d={'M-29 ' + (rest + 26) + 'h58v6h-58z'} fill={f.line} />
      {rollers && [-17, 0, 17].map((xx) => <circle key={xx} cx={xx} cy={rest + 37} r="5.5" fill={paper} />)}
      <path d={'M-31 ' + (rest + (rollers ? 43 : 32)) + 'h62'} strokeWidth="4" />
    </g>
  )
}

function Tyre({ x, y, f }: { x: number; y: number; f: Etch }) {
  return (
    <g transform={move(x, y)}>
      <circle r="34" cx="4" cy="-3" fill={f.cross} />
      <circle r="34" fill={f.dark} />
      {count(24).map((i) => (
        <path
          key={i}
          transform={'rotate(' + i * 15 + ')'}
          d="M-2 -30L0 -35H4L3 -31"
          strokeWidth="1"
          stroke={paper}
          fill={ink}
        />
      ))}
      <circle r="25" fill={paper} strokeWidth="2.7" />
      <circle r="21" fill={f.line} strokeWidth="1.25" />
      {count(8).map((i) => (
        <path
          key={i}
          transform={'rotate(' + i * 45 + ')'}
          d="M-3 -7l-1 -11q4 -3 8 0L3 -7z"
          strokeWidth="1.3"
          fill={ink}
        />
      ))}
      <Bolt x={0} y={0} r={9} />
    </g>
  )
}

/** A rigid prop in a sling. The line at the drum is the only moving
 * line in the hoist, so the prop travels one cable length. */
const Rover = memo(function Rover() {
  const f = useEtching()
  return (
    <g strokeWidth="2.15">
      <Marks id={f.id} />
      <path d="M-78 44L0 7l74 37M-82 44L0 5l78 39" fill="none" strokeWidth="1.6" />
      <path d="M0 -2v6c-9 0 -9 11 -1 11c5 0 6 -4 6 -6" fill="none" strokeWidth="4.5" />
      <path d="M-4 -5H4V3H-4z" fill={f.line} />
      <path d="M-92 43l15 -9h150l27 16v30l-20 9h-157l-24 -13z" fill={f.line} />
      <path d="M-102 67h208v11h-208z" fill={f.cross} />
      <path d="M-96 46h192v27h-192z" fill={paper} />
      <path d="M-88 42h170l14 4h-187z" fill={f.light} />
      <path d="M-92 50h39v15h-39zM57 50H89v17H57z" fill={f.dark} />
      <rect x="-45" y="49" width="95" height="17" fill={f.light} rx="2" />
      {count(6).map((i) => (
        <path d={'M' + (-37 + i * 12) + ' 52l-3 10h6l3 -10z'} fill={ink} key={i} />
      ))}
      <Bolt x={42} y={56} r={4} />
      <path d="M-101 51l-22 -8v-8h10l17 4v5M91 45l27 -7v-6h-22l-12 8z" fill={f.line} />
      <path d="M-80 39l-3 -38h-8l1 41zM-86 0v-12" fill={paper} />
      <path d="M-103 -16l30 -4l10 5v14l-30 3l-10 -6z" fill={f.dark} />
      <path d="M-94 -11l31 -4v14l-31 3z" fill={paper} />
      {[-86, -70].map((n) => (
        <g key={n}>
          <circle cx={n} cy={-6} r="6" fill={ink} />
          <circle cx={n - 1} cy={-8} r="2" fill={paper} stroke="none" />
        </g>
      ))}
      <path d="M86 33L99 9M94 32l9 -24" strokeWidth="3" />
      <path d="M91 1Q93 23 126 18z" fill={f.line} />
      <ellipse cx="108.5" cy="9.5" rx="20" ry="3" transform="rotate(26 108.5 9.5)" fill={paper} />
      <path d="M109 9l6 -12M112 -4l6 3" fill="none" />
      <path d="M-110 98l40 -19l16 -7l38 19l16 7l49 -25l60 25" strokeWidth="9" fill="none" />
      <path d="M-110 98l40 -19l16 -7l38 19l16 7l49 -25l60 25" strokeWidth="4" stroke={paper} fill="none" />
      <path d="M-49 71l-18 10l14 -30l11 19zM57 73L42 74L53 48l11 24z" fill={f.light} />
      {[-53, 53].map((x) => (
        <Bolt x={x} y={72} key={x} r={7} />
      ))}
      {[-108, 0, 108].map((x) => (
        <Tyre x={x} y={100} f={f} key={x} />
      ))}
    </g>
  )
})

function Trolley({
  y,
  h,
  travel,
  rollY,
  f,
}: {
  y: number
  h: number
  rollY: number
  travel: number
  f: Etch
}) {
  return (
    <g transform={move(center, y)} strokeWidth="2">
      {[-47, 47].map((x) => (
        <g key={x} transform={move(x, rollY - y)}>
          <circle cy="-11" r="11" fill={f.dark} />
          <path d={'M-8 -10a8 8 0 1 1 16 0v' + (h + 20) + 'h-16z'} fill={f.line} />
          <Bolt x={0} y={-10} r={5} />
        </g>
      ))}
      <g transform={move(0, h)}>
        <path d="M-57 5H57v14h-114z" fill={f.line} />
        <path d="M-53 6H54M-54 14H54" strokeWidth="2" />
        <path d="M-11 19H41l12 8v13l-9 4h-55z" fill={f.dark} />
        <path d="M8 20h25v24H8z" fill={paper} />
        {count(6).map((i) => (
          <path key={i} d={'M9 ' + (23 + i * 3) + 'h22'} strokeWidth="1.4" />
        ))}
        {[-47, 47].map((x) => (
          <Bolt x={x} y={10} r={4} key={x} />
        ))}
        <circle cx="-19" cy="29" r="19" fill={paper} />
        <g transform={'rotate(' + (-travel * 180) / (19 * Math.PI) + ' -19 29)'}>
          <circle cx="-19" cy="29" r="15" fill={f.dark} />
          {count(5).map((i) => (
            <path
              d="M-19 17v9"
              key={i}
              strokeWidth="3"
              stroke={paper}
              transform={'rotate(' + i * 72 + ' -19 29)'}
            />
          ))}
          <Bolt x={-19} y={29} r={6} />
        </g>
        <path d="M-57 15l-33 20M-51 15l-35 25M-93 35h8v7h-8z" fill={f.cross} />
      </g>
    </g>
  )
}

const Stage = memo(function Stage({ h }: { h: number }) {
  const f = useEtching()
  return (
    <>
      <Marks id={f.id} />
      <ellipse cx="377" cy="490" rx="308" ry="21" fill={f.dots} stroke="none" opacity=".62" />
      <path
        d="M15 501h142l153 6h146l71 -6h182M111 512l186 5M499 517l71 -4M575 510h83"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M152 482q76 10 128 17t180 -1t101 -12q-64 -10 -147 -9t-166 -1t-96 6z"
        fill={f.dots}
        stroke="none"
      />
      <path d="M175 485l68 6M482 491l75 -6" strokeWidth="1.3" fill="none" />
      <Support x={left} h={h} f={f} />
      <Support x={right} h={h} f={f} rollers />
      <g className="plate-measure">
        <path d="M92 59V13M656 59V13" stroke={gray} strokeWidth="1.5" />
        <Arrow x={319} y={28} X={92} Y={28} w={1.5} head={11} />
        <Arrow x={428} y={28} X={656} Y={28} w={1.5} head={11} />
        <Word x={center} y={35}>
          3.00 m
        </Word>
      </g>
    </>
  )
})

export function LiftPlate({ v, revised, t }: MachineProps) {
  const f = useEtching()
  const q = lift(v.section, revised, t)
  const [b, depth] = sections[v.section]
  const h = (depth * scale) / 1000
  const drop = (u: number) => railY + (railDrop(u, q.sag, q.ownSag) * magnification * scale) / 1000
  const cy = drop(0.5)
  const yHook = 353 - scale * q.travel
  const path = count(53).map((i) => [px(left + ((right - left) * i) / 52), px(drop(i / 52))])
  const top = 'M' + path.map((point) => point.join(' ')).join(' L')
  const back = path
    .slice()
    .reverse()
    .map(([x, y]) => x + ' ' + px(y + h))
    .join(' L')
  const width = b * 1.48,
    height = depth * 1.48
  const sx = 802 - width / 2,
    sy = 192 - height / 2
  return (
    <g stroke={ink} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" fill={paper}>
      <Marks id={f.id} />
      <Stage h={h} />
      <path d={top + ' L' + back + 'z'} fill={red} strokeWidth="3" />
      <path d={top} transform={'translate(0,' + (h - 4) + ')'} strokeWidth="4" stroke={oxide} fill="none" />
      <path d={top} transform="translate(0,4)" strokeWidth="1.4" stroke={paper} fill="none" />
      <path d={'M' + center + ' ' + (cy + h + 29) + 'V' + (yHook - 3)} strokeWidth="4" />
      <path
        d={'M' + (center - 1) + ' ' + (cy + h + 29) + 'V' + (yHook - 3)}
        stroke={paper}
        strokeWidth=".9"
        strokeDasharray="1 3"
      />
      <Trolley y={cy} h={h} f={f} travel={q.travel * scale} rollY={drop(0.5 - 47 / (right - left))} />
      <g transform={move(center, yHook)}>
        <Rover />
      </g>
      <g className="plate-measure">
        <path d={'M' + (right - 23) + ' ' + drop(0.962) + 'l49 0l36 38h23'} fill="none" strokeWidth="1.5" />
        <circle cx={right - 23} cy={drop(0.962)} r="4" fill={ink} />
        <Word x={823} y={42} size={19} color={oxide}>
          SOLID SECTION
        </Word>
        <rect x={sx} y={sy} width={width} height={height} fill={f.cut} />
        <path d="M735 192H869" strokeDasharray="19 4 3 4" strokeWidth="1.3" />
        <path
          d={
            'M' +
            (802 + width / 2 + 6) +
            ' ' +
            sy +
            'H874M' +
            (802 + width / 2 + 6) +
            ' ' +
            (sy + height) +
            'H874M' +
            sx +
            ' ' +
            (sy + height + 7) +
            'V342M' +
            (sx + width) +
            ' ' +
            (sy + height + 7) +
            'V342'
          }
          strokeWidth="1.35"
          fill="none"
        />
        <Arrow x={864} y={sy} X={864} Y={sy + height} both head={12} w={1.55} />
        <g transform="rotate(-90 896 192)">
          <Word x={896} y={199}>
            {depth} mm
          </Word>
        </g>
        <Arrow x={sx} y={328} X={sx + width} Y={328} both w={1.55} />
        <Word x={802} y={366}>
          {b} mm
        </Word>
        <path d="M729 394H931" strokeWidth="1" stroke={rule} />
        <Word x={729} y={430} size={19} align="start" color={teal}>
          MIDSPAN SAG
        </Word>
        <Word x={729} y={468} size={30} align="start">
          {digits(q.sag, 3)} mm
        </Word>
        <Word x={729} y={500} size={18} align="start" color={gray}>
          Bend shown ×25
        </Word>
      </g>
    </g>
  )
}
