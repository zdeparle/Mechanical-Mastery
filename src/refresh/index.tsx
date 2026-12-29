import {useSaved} from '../core/vault'
import {Loader} from '../ui/base'
import {useAsync} from '../ui/controls'
import {MathCard} from './Card'
import {loadMath} from './catalog'
import {blankMath, validMath} from './schema'
import type {MathExercise} from './catalog'

/** Mount inside a disclosure, outside any enclosing form. */
export function MathRefresh({id}: {id: string}) {
  const {value, error, retry} = useAsync(id, () => loadMath(id))
  if (error) return <div className="stack-tight">
    <p role="status">This math refresher could not load. You can continue the lesson.</p>
    <button type="button" className="link" onClick={retry}>Try loading the refresher again</button>
  </div>
  if (!value) return <Loader label="Opening the math refresher…"/>
  return <SavedMath exercise={value} key={value.id}/>
}

function SavedMath({exercise}: {exercise: MathExercise}) {
  const [draft, save] = useSaved('math:' + exercise.id, blankMath)
  return <MathCard exercise={exercise} draft={validMath(draft) ? draft : blankMath}
    save={next=>save(previous=>typeof next === 'function'
      ? next(validMath(previous) ? previous : blankMath)
      : next)}/>
}
