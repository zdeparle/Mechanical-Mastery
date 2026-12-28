
import type { Item } from './types'

// Exposure follows the actual question. A new random seed or a permutation
// of the same choices cannot make a revealed response independent evidence.
// Keep this comparison local. The returned string includes authored item text.
export function scenarioId(item: Item): string {
  // Earlier records can predate full item snapshots. Avoid inferring an exact
  // duplicate across those versions when there is no text to compare.
  if (!item.stem) return JSON.stringify([item.id,item.version,item.form,item.seed])
  const labels = 'choices' in item ? item.choices.map(c=>c.label).sort() : []
  const givens = item.kind==='design' ? [item.controls,item.params]
    : item.kind==='sketch' ? [item.xLabel,item.xs]
    : item.kind==='match' ? item.left
    : item.kind==='fbd' ? [item.body,item.choices.map(c=>[c.label,c.dx,c.dy]).sort()]
    : []
  return JSON.stringify([item.id,item.kind,item.stem,item.assumptions,item.figure,labels,givens])
}
