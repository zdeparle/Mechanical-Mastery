import { createHash } from 'node:crypto'
import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'

/** Derive the paths from the content itself, including the handbook. A
 * new client must never get an older reader from the active worker. */
export async function textEdition(handbook: string, readers: string[], root = 'public') {
  // The reader's "Watch from here" action needs the edition's chapter
  // offsets even when no movie is requested. Version those few kilobytes
  // with the text so one tab cannot mix cue sheets from different releases.
  const manifest = '/films/manifest.json'
  const { films } = JSON.parse(await readFile(root + manifest, 'utf8'))
  const timings = films.map(({ id }: { id: string }) => {
    if (!/^(?:0[1-9]|1[0-2])-0[1-4]$/.test(id)) throw Error('Unknown film in the reading index')
    return '/films/' + id + '.json'
  })
  const keys = [manifest, ...timings, ...readers].sort()
  const data = await Promise.all(
    keys.map(async (path) => [path, await readFile(root + path, 'utf8')] as const),
  )
  data.push(['/handbook.json', handbook])
  const id = createHash('sha256').update(JSON.stringify(data)).digest('hex').slice(0, 16)
  return { id, data }
}

export async function publishEdition(handbook: string, readers: string[]) {
  const { id, data } = await textEdition(handbook, readers, 'dist')
  const prepared = (await readFile('.cache/reading-id', 'utf8')).trim()
  if (id !== prepared) throw Error('The lesson text changed during the build. Run npm run build again.')
  const base = '/readings/' + id
  await Promise.all(
    data.map(async ([path, value]) => {
      const file = 'dist' + base + path
      await mkdir(dirname(file), { recursive: true })
      await writeFile(file, value)
    }),
  )
  return data.map(([path]) => base + path)
}
