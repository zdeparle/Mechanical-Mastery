import { useState } from 'react'
import { digits, readable } from '../../rigs/format'
import { reducedCooling } from '../cooling'
import { Word, count, gray, ink, oxide, paper, px, rule, teal } from './engraving'

const X = (s: number) => px(74 + (s * 470) / 600)
const Y = (temperature: number) => px(289 - ((temperature - 20) * 224) / 60)
const curve =
  'M' +
  count(301)
    .map((i) => X(i * 2) + ' ' + Y(reducedCooling(i * 2)))
    .join('L')

/** The separate shutdown experiment has no influence on the studio
 * camera. Its cursor never edits a submission or the main replay. */
export function PowerOffExperiment() {
  const [seconds, seek] = useState(0)
  const temperature = reducedCooling(seconds)
  const level = Y(temperature)
  const text = seconds + ' s · ' + digits(temperature, temperature - 20 < 0.01 ? 3 : 2) + ' °C'
  return (
    <div className="project-decay stack-tight">
      <h3>One thermal mass</h3>
      <p>
        Switch off an 80 °C module in a 20 °C room. How much of the original 60 K difference remains after one
        minute?
      </p>
      <svg
        viewBox="0 0 600 357"
        role="img"
        aria-label={'Exponential cooling from 80 °C toward 20 °C. Current reading ' + text + '.'}
      >
        <Word x={10} y={33} size={25} align="start">
          Temperature (°C)
        </Word>
        <Word x={556} y={33} size={24} align="end" color={teal}>
          Room · 20 °C
        </Word>
        {[20, 40, 60, 80].map((n) => (
          <g key={n}>
            <path
              d={'M68 ' + Y(n) + 'H544'}
              stroke={n === 20 ? teal : rule}
              strokeWidth={n === 20 ? 3 : 1.3}
            />
            <Word x={56} y={Y(n) + 8} size={25} align="end" color={n === 20 ? teal : ink}>
              {n}
            </Word>
          </g>
        ))}
        {[0, 60, 180, 300, 420, 600].map((s) => (
          <g key={s}>
            <path
              d={'M' + X(s) + ' 66V297'}
              stroke={s === 0 ? ink : rule}
              strokeWidth={s === 0 ? 2.5 : 1.6}
              strokeDasharray={s ? '4 5' : undefined}
            />
            <Word x={X(s)} y={323} size={24}>
              {s}
            </Word>
          </g>
        ))}
        <Word x={323} y={350} size={24}>
          Elapsed time (s)
        </Word>
        <path d={curve} fill="none" stroke={oxide} strokeWidth="4.5" />
        <path
          d={'M74 ' + level + 'H' + X(seconds) + 'V289'}
          stroke={ink}
          strokeDasharray="6 5"
          strokeWidth="2.3"
          fill="none"
        />
        <circle cx={X(seconds)} cy={level} r="8.5" fill={oxide} stroke={paper} strokeWidth="2.6" />
      </svg>
      <label className="field">
        Time since shutdown
        <input
          type="range"
          min={0}
          max={600}
          step={1}
          value={seconds}
          onChange={(e) => seek(e.currentTarget.valueAsNumber)}
          aria-valuetext={text}
        />
      </label>
      <div className="row between">
        <span className="mono">{text}</span>
        <button type="button" className="link" onClick={() => seek(60)}>
          One time constant
        </button>
      </div>
      <p>
        The module is <b>{readable(temperature - 20, 3)} K</b> warmer than the room.
        {temperature - 20 < 0.005 &&
          ' The table rounds this difference to zero. The model approaches room temperature gradually.'}
      </p>
      <small>
        This test treats the module as one uniform temperature. Its 60 s time constant stays fixed. Your
        camera settings do not change.
      </small>
    </div>
  )
}
