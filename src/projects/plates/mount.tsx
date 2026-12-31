import { readable } from '../../rigs/format'
import { transitionGap } from '../../rigs/physics'
import { mount } from '../ghost'
import {
  Arrow,
  Marks,
  Word,
  count,
  gray,
  ink,
  move,
  oxide,
  paper,
  px,
  rule,
  teal,
  useEtching,
} from './engraving'

/** A concentric section through the mount. Two equal arrows on each
 * end share that end's separating load. The drawing has no stiffness
 * scale. At incipient separation the faces still touch at zero clamp. */
export function MountSection({ load }: { load: number }) {
  const f = useEtching()
  const q = mount(load)
  const open = transitionGap(load, q.threshold) > 0
  const offset = open ? 7 : 0
  const state = open ? 'Open' : q.separated ? 'At opening' : 'Closed'
  const description = open
    ? 'The joint is open'
    : q.separated
      ? 'The joint is just opening'
      : 'The joint is closed'
  const force = (n: number) => {
    if (n > 0 && n < 0.0001) return '<0.0001'
    const text = readable(n, 4)
    if (Number(text) === q.threshold) {
      if (!q.separated) return '<' + text
      if (open) return '>' + text
    }
    return text
  }
  const applied = force(load)
  const measures = [
    { label: 'Bolt tension', amount: q.bolt, fill: oxide },
    { label: 'Clamp', amount: q.clamp, fill: teal },
  ]
  return (
    <figure className="project-joint">
      <svg
        viewBox="0 0 600 318"
        role="img"
        aria-label={
          description +
          ' under a separating load of ' +
          load +
          ' kN. The bars show bolt tension and remaining clamp against a common 20 kN scale.'
        }
        stroke={ink}
        fill={paper}
        strokeWidth={2.5}
        strokeLinejoin="round"
      >
        <Marks id={f.id} />
        <path d="M119 36H161V265H119z" fill={paper} />
        <path d="M148 36H161V265H148z" fill={f.line} />
        <path d="M113 197H167V277H113z" fill={paper} />
        {count(11).map((i) => (
          <path key={i} d={'M115 ' + (201 + i * 7) + 'l48 6'} strokeWidth="1.8" />
        ))}
        {[-1, 1].map((side) => (
          <g transform={move(0, 149 + side * offset) + ' scale(1 ' + -side + ')'} key={side}>
            <path d="M24 -62h88V0H24zM168 -62H256V0H168z" fill={side === 1 ? f.light : f.line} />
            <path d="M85 -77h110v14H85z" fill={f.dark} />
            <path d="M90 -78v-25l10 -10h80l10 10v25z" fill={paper} />
            <path d="M106 -78v-25l6 -10M172 -78v-25l-6 -10M90 -103h100" strokeWidth="1.5" fill="none" />
            <path d="M175 -100h13v19h-13z" fill={f.line} strokeWidth="1.4" />
            {load > 0 &&
              [53, 228].map((x) => (
                <Arrow key={x} x={x} y={-41} X={x} Y={-56 - load * 3.1} head={14} w={4.5} color={oxide} />
              ))}
          </g>
        ))}
        <path d="M140 7v282" strokeWidth="1.35" stroke={gray} strokeDasharray="15 5 3 5" />
        <path
          d="M24 149h88M168 149h88"
          fill="none"
          strokeWidth="5"
          stroke={q.clamp > 0 ? teal : ink}
          opacity={open ? 0 : 1}
        />
        <Word x={140} y={309} size={25}>
          {state}
        </Word>
        <Word x={296} y={38} size={26} align="start" color={oxide}>
          F {applied.startsWith('<') || applied.startsWith('>') ? '' : '= '}
          {applied} kN
        </Word>
        {measures.map(({ label, amount, fill }, i) => (
          <g transform={move(296, 85 + i * 116)} key={label}>
            <Word x={0} y={0} size={25} align="start">
              {label}
            </Word>
            <rect x={0} y={15} width={282} height={20} stroke={rule} />
            <rect x={0} y={15} width={px((282 * amount) / 20)} height={20} fill={fill} stroke="none" />
            <path d="M0 11V41M141 11V41M282 11V41" strokeWidth={1.5} />
            <Word x={0} y={70} size={24} align="start" color={fill}>
              {force(amount)} kN
            </Word>
          </g>
        ))}
        <Word x={296} y={309} size={22} align="start" color={gray}>
          Scale 0 to 20 kN
        </Word>
      </svg>
      <figcaption className="project-legend">
        {load > 0 ? 'The arrows on each side share the load F. ' : 'Preload alone holds the faces together. '}
        {open
          ? 'The gap only signals lost contact. Its size is unknown.'
          : q.separated
            ? 'The faces just touch with no clamp.'
            : 'The bolt stretches while the plates stay in contact.'}
      </figcaption>
    </figure>
  )
}
