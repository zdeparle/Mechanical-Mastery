import {clipRoute, readEdition, type ClipRequest, type VideoEdition} from './companionState'

/** Public recordings at f68b59a5. Keep each approved cue sheet and VTT
 * immutable. A later publication can append a key for the outgoing cut.
 * A query or imported note may select a key, never an import path. */
const recordings: Readonly<Record<string, () => Promise<{default: unknown}>>> = Object.freeze({
  '01-01-50b2e4b143ce5136': () => import('../course/recordings/01-01-50b2e4b143ce5136.json'),
  '01-02-2f52d9fa14f1feb4': () => import('../course/recordings/01-02-2f52d9fa14f1feb4.json'),
  '01-03-a11d06dd2e0342ad': () => import('../course/recordings/01-03-a11d06dd2e0342ad.json'),
  '01-04-78265e72b1319419': () => import('../course/recordings/01-04-78265e72b1319419.json'),
  '02-01-eac30d9b10a61787': () => import('../course/recordings/02-01-eac30d9b10a61787.json'),
  '02-02-9aa966370aec7682': () => import('../course/recordings/02-02-9aa966370aec7682.json'),
  '02-03-49a4cdfcdaae1ac9': () => import('../course/recordings/02-03-49a4cdfcdaae1ac9.json'),
  '02-04-fff960774b7eb65f': () => import('../course/recordings/02-04-fff960774b7eb65f.json'),
  '03-01-f6f0b7531460fbe9': () => import('../course/recordings/03-01-f6f0b7531460fbe9.json'),
  '03-02-4a1b483682152411': () => import('../course/recordings/03-02-4a1b483682152411.json'),
  '03-03-0b6c4e0dd2226ec3': () => import('../course/recordings/03-03-0b6c4e0dd2226ec3.json'),
  '03-04-43e8c96e75712aca': () => import('../course/recordings/03-04-43e8c96e75712aca.json'),
  '04-01-ad4a494f324eda47': () => import('../course/recordings/04-01-ad4a494f324eda47.json'),
  '04-02-8fe781560e7337eb': () => import('../course/recordings/04-02-8fe781560e7337eb.json'),
  '04-03-1e7ad4f75465831c': () => import('../course/recordings/04-03-1e7ad4f75465831c.json'),
  '04-04-2c461856b61f6c06': () => import('../course/recordings/04-04-2c461856b61f6c06.json'),
  '05-01-f2505f1d39a24dbd': () => import('../course/recordings/05-01-f2505f1d39a24dbd.json'),
  '05-02-cbf2144aca7c3ff8': () => import('../course/recordings/05-02-cbf2144aca7c3ff8.json'),
  '05-03-370061e85eb069b1': () => import('../course/recordings/05-03-370061e85eb069b1.json'),
  '05-04-aa1c1b426b1c02cc': () => import('../course/recordings/05-04-aa1c1b426b1c02cc.json'),
  '06-01-cda0a8229aad40e3': () => import('../course/recordings/06-01-cda0a8229aad40e3.json'),
  '06-02-21560ed6dc0cab7b': () => import('../course/recordings/06-02-21560ed6dc0cab7b.json'),
  '06-03-9b4e97c68dc7c1ef': () => import('../course/recordings/06-03-9b4e97c68dc7c1ef.json'),
  '06-04-e205df27de69acea': () => import('../course/recordings/06-04-e205df27de69acea.json'),
  '07-01-7e9305a14de389bf': () => import('../course/recordings/07-01-7e9305a14de389bf.json'),
  '07-02-05dea26fa4ede572': () => import('../course/recordings/07-02-05dea26fa4ede572.json'),
  '07-03-c927b30e5a455757': () => import('../course/recordings/07-03-c927b30e5a455757.json'),
  '07-04-20954b210937d5a2': () => import('../course/recordings/07-04-20954b210937d5a2.json'),
  '08-01-f47c767eee7e72ae': () => import('../course/recordings/08-01-f47c767eee7e72ae.json'),
  '08-02-b4253eaf8d445751': () => import('../course/recordings/08-02-b4253eaf8d445751.json'),
  '08-03-de8eea30a0ec8945': () => import('../course/recordings/08-03-de8eea30a0ec8945.json'),
  '08-04-26bc7a97c93e6e1c': () => import('../course/recordings/08-04-26bc7a97c93e6e1c.json'),
  '09-01-83f3eb9376841d9f': () => import('../course/recordings/09-01-83f3eb9376841d9f.json'),
  '09-02-0094a57dd20faa84': () => import('../course/recordings/09-02-0094a57dd20faa84.json'),
  '09-03-830ab3565670eb86': () => import('../course/recordings/09-03-830ab3565670eb86.json'),
  '09-04-cf8f9fc848648e77': () => import('../course/recordings/09-04-cf8f9fc848648e77.json'),
  '10-01-be447046e5870203': () => import('../course/recordings/10-01-be447046e5870203.json'),
  '10-02-0636a23d99914fb8': () => import('../course/recordings/10-02-0636a23d99914fb8.json'),
  '10-03-d80dfc257894ac59': () => import('../course/recordings/10-03-d80dfc257894ac59.json'),
  '10-04-31d92f59990a45ea': () => import('../course/recordings/10-04-31d92f59990a45ea.json'),
  '11-01-60ef7dfc84dccee5': () => import('../course/recordings/11-01-60ef7dfc84dccee5.json'),
  '11-02-99ec1572e7be96a1': () => import('../course/recordings/11-02-99ec1572e7be96a1.json'),
  '11-03-e7eab024a6f591f1': () => import('../course/recordings/11-03-e7eab024a6f591f1.json'),
  '11-04-a36f052ba8dd8fb1': () => import('../course/recordings/11-04-a36f052ba8dd8fb1.json'),
  '12-01-83ad3cf7727bfd1e': () => import('../course/recordings/12-01-83ad3cf7727bfd1e.json'),
  '12-02-01bc3a4f70c77c3a': () => import('../course/recordings/12-02-01bc3a4f70c77c3a.json'),
  '12-03-fafa2b20693e143b': () => import('../course/recordings/12-03-fafa2b20693e143b.json'),
  '12-04-7528d4a5d3d27442': () => import('../course/recordings/12-04-7528d4a5d3d27442.json'),
})

export async function archivedClip(id: string, request: ClipRequest, base: string): Promise<VideoEdition | null> {
  const {version, start, end} = request
  const key = id + '-' + version
  if (!Object.hasOwn(recordings, key)) return null
  const metadata = (await recordings[key]()).default
  const edition = readEdition(metadata, id, base, {version, asset: key + '.mp4'})
  if (end > edition.film.duration) return null
  // The unversioned poster and track now belong to the current film.
  // Seek directly to the saved frame and serve the matching native track.
  const film = {...edition.film, poster: '', captions: '/recordings/' + key + '.vtt'}
  return {...edition, film, archive: clipRoute(film, start, end)}
}
