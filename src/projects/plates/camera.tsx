import { memo, useMemo } from 'react'
import { digits } from '../../rigs/format'
import { cameraTest } from '../cooling'
import {
  Arrow,
  Bolt,
  Marks,
  Word,
  count,
  ink,
  move,
  oxide,
  paper,
  px,
  red,
  teal,
  useEtching,
  wash,
  type MachineProps,
} from './engraving'

function Lens() {
  const f = useEtching()
  const rings = [
    [223, 91, 72],
    [201, 104, 36],
    [176, 90, 19],
    [135, 103, 45],
    [108, 98, 25],
    [58, 111, 57],
  ]
  return (
    <g transform="translate(0 269)" strokeWidth="2.5">
      <Marks id={f.id} />
      {rings.map(([x, r, w], i) => (
        <g key={x}>
          <path
            d={'M' + x + ' ' + -r + 'h' + w + 'a' + 0.32 * r + ' ' + r + ' 0 0 1 0 ' + 2 * r + 'h-' + w + 'z'}
            fill={i % 2 ? f.dark : f.line}
          />
          <path
            d={'M' + x + ' ' + -r * 0.93 + 'h' + w + 'c20 14 24 53 18 107H' + x + 'z'}
            fill={i % 2 ? ink : paper}
            stroke="none"
          />
          <path
            d={'M' + x + ' ' + r * 0.7 + 'h' + (w + 13) + 'q-6 23 -15 ' + 0.26 * r + 'H' + x + 'z'}
            fill={f.cross}
            stroke="none"
          />
          <ellipse cx={x} rx={r * 0.32} ry={r} fill={f.line} />
          {count(Math.floor(w / 5)).map((j) => (
            <path
              key={j}
              d={'M' + (x + j * 5) + ' ' + -r + 'a' + r * 0.32 + ' ' + r + ' 0 0 1 0 ' + 2 * r}
              fill="none"
              strokeWidth={i % 2 ? 1.5 : 1.25}
              stroke={i % 2 ? paper : ink}
              strokeDasharray={i % 2 ? '37 79 123 7 16' : '1 0'}
            />
          ))}
          <path
            d={'M' + (x + 8) + ' ' + -r * 0.87 + 'q10 -4 ' + (w - 8) + ' 0'}
            strokeWidth="3.5"
            stroke={paper}
            fill="none"
          />
          {i === 1 || i === 3 ? <path d={'M' + x + ' 32h' + w} stroke={paper} strokeWidth="4" /> : null}
        </g>
      ))}
      <ellipse cx="58" rx="36" ry="111" fill={ink} />
      <ellipse cx="58" rx="32" ry="105" fill={f.cross} />
      <ellipse cx="58" rx="27" ry="94" fill={paper} />
      <ellipse cx="59" rx="25" ry="90" fill={ink} />
      <ellipse cx="64" rx="18" ry="83" fill={f.dark} />
      <ellipse cx="66" rx="11" ry="63" fill={ink} />
      <ellipse cx="59" cy="-26" rx="5" ry="33" fill={paper} stroke="none" />
      <ellipse cx="54" cy="23" rx="3" ry="11" fill={wash} stroke="none" />
      <path d="M53 69q13 40 24 -10" fill="none" strokeWidth="1.75" stroke={paper} />
      {count(6).map((i) => (
        <path key={i} d={'M252 ' + (-27 + i * 8) + 'h' + (i % 3 ? 9 : 17)} strokeWidth="2" />
      ))}
    </g>
  )
}

function Enclosure() {
  const f = useEtching()
  return (
    <g strokeWidth="2.6" fill={paper}>
      <Marks id={f.id} />
      <ellipse cx="410" cy="454" rx="343" ry="17" fill={f.dots} stroke="none" />
      <path d="M139 454H703M241 465h134M24 455h96" fill="none" strokeWidth="1.5" />
      <path d="M311 399v26l-18 12v14h224v-12l-12 -8v-30z" fill={f.cross} />
      <path d="M280 428h226l25 12v12H280z" fill={paper} />
      <path d="M280 438h250M290 443h182" strokeWidth="2" />
      {count(5).map((i) => (
        <Bolt x={310 + 43 * i} y={435} key={i} r={5} />
      ))}
      <path d="M255 130l25 -23h63l21 -26h136l24 26h41v276l-25 31H258z" fill={f.line} />
      <path d="M255 130h85l21 -26h121l20 26h38v284H255z" fill={wash} strokeWidth="3" />
      <path d="M540 130l25 -23v276l-25 31z" fill={f.dark} />
      <path d="M262 144h67V402h-67z" fill={f.dark} />
      <path d="M278 163h27v208h-27z" fill={paper} />
      <path d="M278 182h27v66h-27zM278 294h27v47h-27z" fill={f.cross} />
      <path d="M351 107V66l16 -17h113l17 15v41h-22V75H373v32z" fill={f.cross} />
      <path d="M349 104V69l13 -13h112l14 14v33h-12V80l-5 -7H369l-8 8v23z" fill={paper} />
      <path d="M365 63H472" stroke={ink} strokeDasharray="3 5" strokeWidth="4" />
      <path d="M282 106V86h43v20z" fill={f.thread} />
      <ellipse cx="303.5" cy="85" rx="21.5" ry="6" fill={wash} />
      <ellipse cx="303.5" cy="85" rx="10" ry="2.75" fill={ink} />
      <path d="M320 118H281l-10 12h65z" fill={f.line} />
      <path d="M369 113h104v14H369z" fill={f.dark} />
      <path d="M348 153l12 -13H530V394H345z" fill={f.cut} />
      <path d="M359 154H519V382H359z" fill={f.light} />
      <path d="M350 154h181v-13H361zM345 381h185v13H345z" fill={f.cross} />
      <path d="M360 153H519V380H360z" fill={f.light} />
      {[270, 336, 526].map((x) => (
        <g key={x}>
          <Bolt x={x} y={140} r={6} />
          <Bolt x={x} y={404} r={6} />
        </g>
      ))}
      <path d="M317 151V393M327 151V393" strokeWidth="1.3" />
      {count(6).map((i) => (
        <path key={i} d={'M337 ' + (160 + i * 39) + 'v17'} strokeWidth="5" />
      ))}
      <path d="M373 176h81v174h-81z" fill={wash} />
      <path d="M381 196h34v62h-34zM381 268h24v44h-24zM422 199h18v33h-18z" fill={f.dark} />
      {count(7).map((i) => (
        <path d={'M378 ' + (201 + i * 8) + 'h4m33 0h6'} key={i} strokeWidth="2.6" />
      ))}
      {count(5).map((i) => (
        <path
          d={'M388 ' + (316 + i * 6) + 'h' + (17 + i * 4) + 'l21 -25v-18'}
          key={i}
          strokeWidth="1.35"
          fill="none"
        />
      ))}
      <Bolt x={382} y={185} r={5} />
      <Bolt x={382} y={340} r={5} />
      <path d="M417 237h53v31h-53z" fill={f.line} />
      <path d="M438 185l8 -7h91v159l-8 11H438z" fill={f.cut} strokeWidth="3" />
      <path d="M438 198h91v150h-91z" fill={red} />
      <path d="M448 207h71v130H448z" strokeWidth="1.6" fill="none" />
      <path d="M468 219h35v79h-35z" fill={f.cut} />
      <path d="M468 309h35v13h-35z" fill={f.dark} />
      {[
        [451, 210],
        [516, 210],
        [451, 335],
        [516, 335],
      ].map(([x, y]) => (
        <Bolt key={x + '_' + y} x={x} y={y} r={5.5} />
      ))}
      <path d="M531 179h14v169h-14z" fill={f.dark} />
      <path d="M545 168h13v195h-13z" fill={paper} strokeWidth="1.8" />
      <path d="M549 175v181M553 175v181" strokeDasharray="4 4" strokeWidth="1.1" />
      <Lens />
    </g>
  )
}

function Fins() {
  const f = useEtching()
  return (
    <g fill={paper} strokeWidth="2.1">
      <Marks id={f.id} />
      <path d="M558 126l34 -22h35v287l-34 23h-35z" fill={f.dark} />
      <path d="M558 126h35v288h-35z" fill={f.line} strokeWidth="2.6" />
      {count(9).map((i) => (
        <g transform={move(0, 124 + i * 34)} key={i}>
          <path d="M593 0l32 -20h126v10l-32 20H593z" fill={f.light} />
          <path d="M593 0h126v10H593z" fill={paper} />
          <path d="M719 0l32 -20v10l-32 20z" fill={f.line} />
          <path d="M602 6h111M641 -14h81" strokeWidth="1" />
        </g>
      ))}
      <Bolt x={575} y={141} r={8} />
      <Bolt x={575} y={398} r={8} />
    </g>
  )
}

function Fan({ angle }: { angle: number }) {
  const f = useEtching()
  return (
    <g stroke={ink} strokeWidth="2.5">
      <Marks id={f.id} />
      <path d="M756 133l28 -24h24l79 16l17 18v259l-14 13h-38l-95 -19z" fill={f.cross} />
      <path d="M784 109l102 17l18 18v256l-14 14l-104 -18l-15 -16V127z" fill={wash} />
      <path d="M793 118l85 15l17 17v243l-9 12l-97 -16l-10 -14V138z" fill={paper} strokeWidth="2.2" />
      <g transform="translate(837 260) skewY(10) scale(.428 1)" strokeWidth="4">
        <circle r="128" fill={f.line} />
        <circle r="119" fill={f.dark} />
        <circle r="111" fill={paper} />
        <g transform={'rotate(' + px(angle) + ')'}>
          {count(7).map((i) => (
            <g key={i} transform={'rotate(' + (360 * i) / 7 + ')'}>
              <path
                d="M-13 -21C-7 -47 -87 -80 -53 -96Q-21 -110 6 -104C22 -101 11 -63 11 -48L17 -18z"
                fill={f.cross}
              />
              <path
                d="M-13 -25C-6 -70 -58 -70 -53 -96C-13 -99 10 -84 10 -64L17 -20z"
                fill={f.line}
                strokeWidth="2.5"
              />
              <path d="M-46 -89Q-19 -86 0 -55" fill="none" strokeWidth="2.2" />
            </g>
          ))}
        </g>
        <circle r="37" fill={f.line} />
        <circle r="29" fill={ink} />
        <circle r="20" fill={paper} />
        <Bolt x={0} y={0} r={12} />
        {[55, 86, 103].map((r) => (
          <circle r={r} key={r} fill="none" strokeWidth="2.5" />
        ))}
        {count(4).map((i) => (
          <path key={i} d="M0 -34V-123" strokeWidth="5" transform={'rotate(' + (i * 90 + 45) + ')'} />
        ))}
      </g>
      {[
        [792, 142],
        [883, 154],
        [792, 369],
        [883, 384],
      ].map(([x, y]) => (
        <Bolt key={x + ',' + y} x={x} y={y} r={7} />
      ))}
    </g>
  )
}

const Body = memo(function Body() {
  return (
    <>
      <Enclosure />
      <Fins />
    </>
  )
})

/** Shaft speed is specified as a fraction, not rpm. The spin is a slow
 * direction indicator. Air dashes move only on the outside of the case. */
export function CameraPlate({ v, revised, t }: MachineProps) {
  const q = useMemo(() => cameraTest(v, revised), [v, revised])
  const current = q.at(1800 * t)
  const offset = px(-q.flow * t * 150000)
  return (
    <g fill={paper} stroke={ink} strokeLinecap="round" strokeLinejoin="round">
      <Body />
      {/* Four standoffs bridge the fan frame and the external fin stack. */}
      {[123, 391].map((yy) => (
        <g transform={move(0, yy)} key={yy}>
          <path d="M698 -4h89v12h-89z" strokeWidth="2" fill={wash} />
          <path d="M723 2h56" strokeWidth="1.5" strokeDasharray="2 3" />
          <Bolt x={710} y={2} r={6} />
        </g>
      ))}
      <Fan angle={q.level * t * 66} />
      {q.flow > 0 &&
        [0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <g key={i} transform={move(0, 143 + i * 34)} fill="none">
            <path d="M757 0H632" stroke={paper} strokeWidth="8" />
            <path
              d="M757 0H632"
              strokeWidth="3.5"
              stroke={teal}
              strokeDasharray="13 11"
              strokeDashoffset={offset}
            />
            <Arrow x={645} y={0} X={621} Y={0} w={3} head={14} color={teal} />
          </g>
        ))}
      {q.flow > 0 &&
        [0, 1, 2, 3].map((i) => (
          <Arrow key={i} x={949} X={911} y={180 + 52 * i} Y={180 + 52 * i} head={14} w={3.5} color={teal} />
        ))}
      <g className="plate-measure">
        <path
          d="M475 219l-71 -72H243L188 90H54M575 142V65l27 -21h105"
          stroke={paper}
          strokeWidth="5"
          fill="none"
        />
        <path d="M475 219l-71 -72H243L188 90H54M575 142V65l27 -21h105" strokeWidth="1.85" fill="none" />
        <circle cx="475" cy="219" r="5" fill={ink} stroke={paper} />
        <circle cx="575" cy="142" r="5" fill={ink} stroke={paper} />
        <Word x={54} y={41} size={19} color={oxide} align="start">
          MODULE
        </Word>
        <Word x={54} y={78} size={30} align="start">
          {digits(current.module, 2)} °C
        </Word>
        <Word x={722} y={49} size={19} color={teal} align="start">
          SINK
        </Word>
        <Word x={722} y={84} size={30} align="start">
          {digits(current.sink, 2)} °C
        </Word>
        <path d="M551 355v92l-44 43H318" stroke={paper} strokeWidth="5" fill="none" />
        <path d="M551 355v92l-44 43H318" strokeWidth="1.85" fill="none" />
        <circle cx="551" cy="355" r="5" fill={ink} stroke={paper} />
        <Word x={301} y={497} size={20} align="end">
          Thermal interface
        </Word>
        <Word x={631} y={478} size={19} color={teal} align="start">
          EXTERNAL FAN · {q.level * 5}%
        </Word>
        <Word x={631} y={514} size={26} align="start">
          {digits(q.flow * 1000, 3)} L/s
        </Word>
      </g>
    </g>
  )
}
