// A copied frame carries geometry only. A link never supplies saved notes,
// responses, arbitrary return destinations or evidence of course progress.
type Source = 'beam' | 'lesson' | 'lab'
const back = { beam: '/lab/06-03?from=beam', lesson: '/lesson/06-03', lab: '/lab/06-03' }
export const gaugePath = '/harder/06-03?part=gauge'
export const stopPath = '/harder/06-03?part=stop'

export function stationText(mm: number) {
  // Six fractional mm places keep the probe readable while the bench and
  // transfer link retain the unrounded root. Keep very small nonzero input.
  return String(Number(mm.toFixed(6)) || mm)
}
export function gaugeLink(edge: boolean, position: number, source: Source) {
  if (!Number.isFinite(position) || position < 0 || position > 1)
    throw RangeError('Choose a station on the rail.')
  return gaugePath + '&from=' + source + '&edge=' + Number(edge) + '&x=' + position * 1000
}
export function stopLink(
  edge: boolean,
  loadAt: number,
  stopAt: number,
  source?: ReturnType<typeof readGauge>,
) {
  const from = source
    ? '&origin=' + source.from + '&originalX=' + source.carriage + '&originalEdge=' + Number(source.edge)
    : ''
  if (!(loadAt >= 1 && loadAt <= 999 && stopAt >= 100 && stopAt <= 900)) return stopPath + from
  return stopPath + '&edge=' + Number(edge) + '&x=' + loadAt + '&c=' + stopAt + from
}

function distance(u: URLSearchParams, name: string, lo: number, hi: number) {
  const raw = u.get(name) ?? ''
  if (raw.length > 28 || !/^\d{1,4}(?:\.\d{1,21})?(?:e-\d{1,3})?$/.test(raw)) return
  const value = Number(raw)
  if (value >= lo && value <= hi && (value !== 0 || !/[^0.]/.test(raw))) return value
}
export function readGauge(u: URLSearchParams) {
  const x = distance(u, 'x', 0, 1000),
    edge = u.get('edge'),
    from = u.get('from')
  if (
    x === undefined ||
    (edge !== '0' && edge !== '1') ||
    (from !== 'lesson' && from !== 'lab' && from !== 'beam')
  )
    return
  return {
    edge: edge === '1',
    carriage: x,
    probe: x,
    from: from as Source,
    back: back[from],
    url: gaugePath + '&from=' + from + '&edge=' + edge + '&x=' + x,
  }
}
export function scanOrigin(u: URLSearchParams) {
  const from = u.get('origin'),
    x = u.get('originalX'),
    edge = u.get('originalEdge')
  return from && x && edge ? readGauge(new URLSearchParams({ from, x, edge })) : undefined
}
export function readStop(u: URLSearchParams) {
  const x = distance(u, 'x', 1, 999),
    c = distance(u, 'c', 100, 900),
    edge = u.get('edge')
  if (x === undefined || c === undefined || (edge !== '0' && edge !== '1')) return
  return { edge: edge === '1', loadAt: x, stopAt: c, url: stopLink(edge === '1', x, c, scanOrigin(u)) }
}
