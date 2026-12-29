import { useState } from 'react'
import { digits, readable } from '../format'
import type { Values } from '../types'
import { liveTest, type Room } from './live'
import { Samples, signed } from './readings'

type Setup = { values: Values; position: number; change: number }

function Trial({ values, position, change, room }: Setup & { room: Room }) {
  const q = liveTest(values, position, change, room)
  if (q.kind === 'power-limit')
    return (
      <p className="inkline">
        This change would require {q.watts < 0 ? 'negative dissipation' : 'more than 30 W'}, outside the lab’s 0–30
        W range. Set Dissipation between {q.min} and {q.max} W or choose a different repeat heater setting.
      </p>
    )
  if (q.kind === 'room-limit')
    return <p className="inkline">Set Ambient to {q.max} °C or below to test warmer air.</p>
  return (
    <div className="stack-tight">
      <p>
        Power goes from {readable(values.power, 5)} to {readable(q.watts, 5)} W. In the repeat, the room display
        reads {readable(q.display, 5)} °C and the air is at {readable(q.air, 5)} °C.
      </p>
      {q.elapsed ? (
        <Samples {...q} live />
      ) : (
        <p>
          At release both cases are at {readable(values.start, 5)} °C. Move Run position forward to compare two
          times.
        </p>
      )}
      <p>
        Initial rates are {signed(q.initial, 5)} and {signed(q.altered, 5)} K/s. The change is{' '}
        <b>{signed(q.jump, 5)} K/s</b>.{' '}
        {q.initial < 0 && q.altered < 0
          ? 'Both runs start by cooling.'
          : q.initial > 0 && q.altered > 0
            ? 'Both runs start by warming.'
            : 'A positive rate means warming. A negative rate means cooling.'}
      </p>
      {room === 'display' && (
        <p>
          The room probe reads 2 K high. Subtracting its reading would put the case-minus-air difference 2 K too
          low. Comparing case temperatures directly avoids that error.
        </p>
      )}
      {room === 'warmer' ? (
        <p className="inkline">
          The warmer air and walls add {digits(q.extra, 4)} W at a common case temperature.{' '}
          {!change
            ? 'That alone changes the initial rate.'
            : !q.effective
              ? 'That exactly offsets the heater change. Identical temperatures can now hide a real power change.'
              : change * q.effective < 0
                ? 'That reverses the effect of the heater change.'
                : 'The rates reflect both changes.'}{' '}
          Repeat at the same room temperature before using the power change alone.
        </p>
      ) : q.inferredCapacity === null ? (
        <p className="inkline">No change in power means no new information about capacity from this comparison.</p>
      ) : (
        <p className="inkline">
          At the common start the heat losses cancel in the subtraction. If you could measure those instantaneous
          rates, dividing {signed(change, 0)} W by their difference would give C = {readable(q.inferredCapacity)}{' '}
          J/K.{' '}
          {q.sameLinearPath
            ? 'The constant conductance model also applies to the later readings.'
            : 'Radiation changes with the fourth power of absolute temperature. Once the temperatures differ, the two-reading exponential fit no longer applies.'}
        </p>
      )}
    </div>
  )
}

export function LiveCheck(props: Setup) {
  const [room, select] = useState<Room>('unchanged')
  const [open, show] = useState(false)
  return (
    <details className="fold" onToggle={(e) => show(e.currentTarget.open)}>
      <summary>
        <span className="link">Try the same power change on my lab setup</span>
      </summary>
      {open && (
        <div className="stack">
          <p>
            In this separate 60 J/K lab, add ΔP = {signed(props.change, 0)} W to the current dissipation. Read the
            model at half the elapsed time and at the current frame. Rates come from the energy balance. No sensor
            errors are added to the case readings.
          </p>
          <label className="field">
            Room in the repeat
            <select value={room} onChange={(e) => select(e.currentTarget.value as Room)}>
              <option value="unchanged">Unchanged</option>
              <option value="display">Only the display reads 2 K high</option>
              <option value="warmer">Air and walls are 2 K warmer</option>
            </select>
          </label>
          <Trial {...props} room={room} />
          <p>
            Try switching the repeat heater to 0 W above. Set the lab to 12 W, 20 °C air, zero emissivity, 375 cm²
            of fins and h = 60 W/(m²·K). Compare a display error with real warming.
          </p>
        </div>
      )}
    </details>
  )
}
