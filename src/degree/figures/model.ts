import type {Week} from '../types'
import type {Application} from '../algebra/check'

/** Bind a drawing to its own givens. Never place today's setup on an old
 * statement, or silently carry it into a revised prompt. */
export function modelFor(unit:Week,q:Pick<Application,'edition'|'week'>){
  return unit.id===q.week&&unit.model?.edition===q.edition?unit.model:undefined
}
