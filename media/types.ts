/** Thin browser contract. Times are measured in seconds from the movie's first frame. */
export interface Cue {
  start: number
  end: number
  text: string
}

export interface Decision {
  id: string
  time: number
  prompt: string
  resume: number
  preset: Record<string, number>
  kind: 'predict' | 'calculate' | 'design'
  camera: string
  /** Normalized progress through the simulation, independent of film seconds. */
  fraction?: number
}

export interface FilmChapter {
  time: number
  title: string
  description: string
}

export interface Film {
  id: string
  title: string
  /** Immutable video version. Change the source and the asset name will change. */
  version: string
  asset: string
  poster: string
  captions: string
  duration: number
  chapters: FilmChapter[]
  cues: Cue[]
  decisions: Decision[]
  credit: string
}

export interface FilmInventory {
  id: string
  version: string
  asset: string
  duration: number
  chapters: number
  decisions: number
  cues: number
  bytes: number
  sha256: string
  /** Inputs cover the screenplay, timeline, renderer, model and voice. */
  inputs: string
  width: number
  height: number
  fps: number
  frames: number
  keyframes: number
  maxKeyframeInterval: number
  averageDb: number
  peakDb: number
  audioRate: number
  webVttSha256: string
  posterSha256: string
  metadataSha256: string
}

export interface FilmManifest {
  schema: 1
  films: FilmInventory[]
}

export type CompanionFigure = Pick<Decision,'preset'|'camera'|'fraction'> & {
  comparison?: {first:string;second:string;preset:Record<string,number>}
}

/** The written companion is independently usable before and after film production. */
export interface Manuscript {
  id: string
  version?: string
  title: string
  chapters: {
    title: string
    description: string
    lines: string[]
    figure?: CompanionFigure
    decision?: Pick<Decision,'kind'|'prompt'|'preset'|'camera'|'fraction'>
  }[]
  credit: string
  sources: {url:string;label:string}[]
}
