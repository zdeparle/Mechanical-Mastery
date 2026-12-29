import { useSyncExternalStore } from 'react'
import { useSaved, vault } from '../core/vault'
import { earlierReadings } from '../course/readingHistory'
import { none, positionKey, responseKey, type FilmPlace, type ResponseRecord } from './companionState'

/** Use one stable record as the snapshot. Looking up a prior value only at
 * mount misses a later account merge. A deletion is also an entry and stops
 * fallback to older drafts. */
function usePrevious<T>(keys: string[]) {
  return useSyncExternalStore(
    vault.subscribe,
    () => {
      for (const key of keys) {
        const entry = vault.entry<T>(key)
        if (entry) return entry
      }
    },
    () => undefined,
  )
}

export function useReadingPlace(id: string, version: string) {
  const key = positionKey(id, version)
  const previous = usePrevious<FilmPlace>(
    earlierReadings(id, version).map((edition) => positionKey(id, edition.previous)),
  )
  const [saved] = useSaved<FilmPlace | null>(key, vault.entry(key) ? null : (previous?.value ?? null))
  return { key, saved }
}

export function useQuestionArchive(id: string, version: string, index: number) {
  const key = responseKey(id, version, index)
  const prior = earlierReadings(id, version).map((edition) => ({
    key: responseKey(id, edition.previous, index),
    prompt: edition.prompts?.[index + 1],
  }))
  const entry = usePrevious<ResponseRecord>(prior.map((p) => p.key))
  const previous = entry?.value
  const priorPrompt = prior.find((p) => p.key === entry?.key)?.prompt
  const [response, record] = useSaved<ResponseRecord>(
    key,
    previous && !priorPrompt && !vault.entry(key) ? previous : none,
  )
  // Never open the answers or the settings of a different question by default.
  const earlierScene = usePrevious<unknown>(prior.filter((p) => !p.prompt).map((p) => 'scene:' + p.key))
  return { key, response, record, previous, priorPrompt, earlierScene }
}
