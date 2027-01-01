import type {Activity} from './analysis'

/** Keep the brake law out of the prediction. Paper readers do the comparison
 * off screen, so the second sheet and the static disclosure stand alone. */
export function CheckMethod({a,compared=true}:{a:Activity,compared?:boolean}){
  if(a.course!=='physics1')return <p>{a.check}</p>
  if(!compared)return <p>Compare a set of readings to unlock a check by energy.</p>
  return <details className="fn-copy">
    <summary>After your comparison · Check by energy</summary>
    <div className="stack-tight">
      <p>{a.check}</p>
      <p>Does your difference change sign as the entry speed passes 3 m/s? Explain why a single match there would tell you so little.</p>
    </div>
  </details>
}

export function MotionStudy(){
  return <details className="fn-copy">
    <summary>Optional measurement · Track a moving mark</summary>
    <div className="stack">
      <p>Can the first second of motion predict the second? Work on paper or label a separate paragraph in your notes below. Keep these numbers out of the brake tables.</p>
      <ol>
        <li>Lay a ruler on a desk. Slide a paper tab beside it by hand, trying for an even pace of about 5 cm/s. Film the mark and scale together from directly above. Keep the recording private.</li>
        <li>Check a 100 mm span in the image against a second scale in the same plane. Record the smallest ruler division and the time between adjacent frames. Use the original capture times if you play it back slowly.</li>
        <li>Start on a frame with the tab already moving. Read its position at 0 and 1 s. For constant speed, predict the position at 2 s before reading it. Use the actual elapsed times if the frames fall between marks.</li>
        <li>Repeat the run twice. List all three signed differences, observed minus predicted, in mm. Is the pattern larger than you can explain by reading the scale or choosing the adjacent frame? What would tilting the camera change?</li>
      </ol>
      <details>
        <summary>Without equipment · Three synthetic trials</summary>
        <p>These are invented positions on a 1 mm scale at exact times. At 0 and 1 s, the three pairs in mm are (12, 63), (15, 67) and (13, 62). Take ±0.5 mm per reading. Record the three predictions before looking ahead.</p>
        <details>
          <summary>Reveal the 2 s observations</summary>
          <p>The positions are 109, 116 and 107 mm. Compare each with its prediction. Could rounding each of the three readings account for the discrepancy?</p>
          <details>
            <summary>Check the uncertainty argument</summary>
            <p>Repeating the first displacement gives 114, 119 and 111 mm. The differences are −5, −3 and −4 mm. In x₂ − 2x₁ + x₀ the middle reading counts twice, so rounding can account for at most 2 mm. Each second displacement was smaller. This alone cannot establish a constant deceleration.</p>
          </details>
        </details>
      </details>
    </div>
  </details>
}
