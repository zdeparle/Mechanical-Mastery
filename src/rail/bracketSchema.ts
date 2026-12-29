/** A scalar reading can survive between the two briefs. Each shop list
 * retains its own trial, proposed order and check on reopening. */
export type SizeList = 'stock' | 'custom'
export type Shot = 'plain' | 'liners' | 'cable' | 'both'
export type Instruction = '' | 'build' | 'none'
export interface ShopTrial {
  t: number
  verdict: Instruction
  checked: boolean
}
export interface ShopDraft {
  version: 1
  order: SizeList
  condition: Shot
  stock: ShopTrial
  custom: ShopTrial
}
export const defaultShop: ShopDraft = {
  version: 1,
  order: 'stock',
  condition: 'plain',
  stock: { t: 4, verdict: '', checked: false },
  custom: { t: 10.5, verdict: '', checked: false },
}

export function orderable(t: number, order: SizeList) {
  const k = Math.round(t * 10)
  return (
    Number.isInteger(k) &&
    k / 10 === t &&
    t >= 2 &&
    t <= 11.5 &&
    (order === 'custom' || (order === 'stock' && k % 5 === 0))
  )
}
function validTrial(v: unknown, order: SizeList) {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return false
  const row = v as ShopTrial
  return (
    Object.keys(row).length === 3 &&
    typeof row.t === 'number' &&
    orderable(row.t, order) &&
    (row.verdict === '' || row.verdict === 'none' || row.verdict === 'build') &&
    typeof row.checked === 'boolean' &&
    (!row.checked || !!row.verdict)
  )
}
export function validShop(v: unknown): v is ShopDraft {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return false
  const d = v as ShopDraft
  return (
    Object.keys(d).length === 5 &&
    d.version === 1 &&
    (d.order === 'stock' || d.order === 'custom') &&
    (d.condition === 'plain' ||
      d.condition === 'liners' ||
      d.condition === 'cable' ||
      d.condition === 'both') &&
    validTrial(d.stock, 'stock') &&
    validTrial(d.custom, 'custom')
  )
}
