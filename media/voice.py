"""Local Kokoro narration. One committed line maps to one measured recording.
No credentials or network requests. Rendered PCM and the edit list live under .renders/.
"""
from __future__ import annotations

import hashlib
import json
import math
import os
from pathlib import Path
import re
import sys
import tempfile
import wave

import numpy as np
import sherpa_onnx as sherpa

FPS = 24
RATE = 24000
SID = 3  # af_heart in Sherpa's 1.0 table
MODEL = Path(os.environ.get(
    'MM_VOICE_MODEL', Path.home() / 'Library/Application Support/Textbook Tutor/voice/kokoro-int8-multi-lang-v1_0'
))
AUDIO = Path('.renders/audio')
MODEL_HASHES = {
    'model.int8.onnx': '75635ea3b85a32d00094dcdd61a258aba87c160f7c264c304a7b3ae9d734195e',
    'voices.bin': '1c5a5b983d3d50d8586d437a51f3faa2da7919ce76a013c081e65671a3447c29',
    'lexicon-us-en.txt': '7daaab53a181be9885b853a8582bf1838186317e5dadacbcef9c426d6fa0da14',
    'tokens.txt': '6ebb6bb288f20f3ae8d004d3c2ca27697da27c037d75e81a60e2a6a663f95425',
}


def narrator():
    if sherpa.__version__ != '1.12.29':
        raise ValueError('Install the pinned speech runtime from media/requirements.txt')
    for name, expected in MODEL_HASHES.items():
        with (MODEL / name).open('rb') as f:
            if hashlib.file_digest(f, 'sha256').hexdigest() != expected:
                raise ValueError(f'Verify your Kokoro 1.0 English bundle, {name} differs.')
    settings = sherpa.OfflineTtsKokoroModelConfig(
        model=str(MODEL / 'model.int8.onnx'),
        voices=str(MODEL / 'voices.bin'),
        tokens=str(MODEL / 'tokens.txt'),
        lexicon=str(MODEL / 'lexicon-us-en.txt'),
        data_dir=str(MODEL / 'espeak-ng-data'),
        lang='en-us'
    )
    config = sherpa.OfflineTtsConfig(
        model=sherpa.OfflineTtsModelConfig(kokoro=settings, num_threads=3),
        max_num_sentences=1
    )
    if not config.validate():
        raise ValueError('Kokoro setup incomplete')
    engine = sherpa.OfflineTts(config)
    if engine.sample_rate != RATE:
        raise ValueError('This edit expects 24 kHz PCM')
    return engine


def samples(engine, text, speed, root):
    if not text.strip() or re.search(r'[0-9%=°²³µ·×÷]', text):
        raise ValueError('Write the spoken form explicitly: ' + text)
    fingerprint = hashlib.sha256(json.dumps([SID, text, speed]).encode()).hexdigest()
    cached = root / (fingerprint + '.pcm')
    if cached.is_file() and cached.stat().st_size > 0:
        result = np.fromfile(cached, dtype='<f4')
    else:
        result = np.asarray(engine.generate(text, sid=SID, speed=speed).samples, dtype='<f4')
        if not len(result) or not np.isfinite(result).all() or np.max(abs(result)) < 0.01:
            raise ValueError('Missing or non-finite narration: ' + text)
        tmp = cached.with_suffix('.part')
        result.tofile(tmp)
        tmp.replace(cached)
    active = np.flatnonzero(np.abs(result) > 0.001)
    start = max(0, active[0] - round(0.032 * RATE))
    end = min(len(result), active[-1] + round(0.078 * RATE))
    y = result[start:end].copy()
    if len(y) < RATE * 0.08 * len(text.split()):
        raise ValueError('Unexpectedly brief speech, check pronunciation: ' + text)
    rms = np.sqrt(np.mean(y * y))
    y *= min(.72 / np.max(abs(y)), 0.09 / rms)
    fade = np.linspace(0, 1, RATE//200)
    y[:len(fade)] *= fade
    y[-len(fade):] *= fade[::-1]
    return y


def slide(duration):
    """An original carriage servo slowing into a switch, from noise and a chirp."""
    t = np.arange(round(duration * RATE)) / RATE
    env = np.clip(t * 10, 0, 1) * np.clip((duration - t) * 5, 0, 1)
    rng = np.random.default_rng(68)
    bearing = np.convolve(rng.normal(size=t.size), np.ones(8)/8, mode='same')
    distance = t - 0.55 * t*t / duration
    whirr = 0.010*np.sin(2*np.pi*550*distance) + .006*np.sin(2*np.pi*1120*distance)
    release = np.maximum(0, t - duration + .16)
    stop = (release > 0) * np.exp(-release * 37) * (bearing * .078 + .024*np.sin(release * 1900))
    return (whirr + .025 * bearing) * env + stop


def ring(duration, frequency, damping):
    """A normalized decaying carriage vibration, plus the audible initial strike."""
    if not (0 < damping < 1 and 0 < frequency <= 1000):
        raise ValueError("Provide the printer's underdamped mode and damping ratio.")
    t = np.arange(round(duration * RATE)) / RATE
    noise = np.random.default_rng(111).normal(size=t.size)
    omega = 2 * np.pi * frequency
    phase = t * omega * np.sqrt(1-damping*damping)
    wave = (np.cos(phase) + damping/np.sqrt(1-damping*damping)*np.sin(phase)) * np.exp(-t * omega * damping)
    motor = np.convolve(noise, np.ones(13)/13, mode='same')
    strike = .044 * noise * np.exp(-t*105)
    fade = np.minimum(1, (duration-t)*25) * np.minimum(1, t*750)
    return fade * (.064 * wave + .025 * motor + strike)


def render(episode):
    identifier = episode['id']
    if not re.fullmatch(r'\d{2}-0[1-4]', identifier):
        raise ValueError('Invalid lesson ID')
    edit_hash = hashlib.sha256(Path(__file__).read_bytes())
    edit_hash.update(json.dumps(episode.get('sounds', []),sort_keys=True).encode())
    keys = ('lines', 'title', 'description', 'speed', 'duration', 'lead', 'tail')
    for scene in episode['scenes']:
        fields = {**{k: scene.get(k) for k in keys}, 'pause':bool(scene.get('decision'))}
        edit_hash.update(json.dumps(fields,sort_keys=True).encode())
    saved = AUDIO / (identifier+'.json')
    audio = AUDIO / (identifier+'.wav')
    if saved.exists() and audio.exists() and not os.environ.get('MM_REVOICE'):
        metadata = json.loads(saved.read_text())
        if metadata.get('hash') == edit_hash.hexdigest() and hashlib.sha256(audio.read_bytes()).hexdigest() == metadata.get('audioHash'):
            print(f'{identifier} | Voice edit unchanged')
            return
    cache = AUDIO / 'takes' / identifier
    cache.mkdir(parents=True, exist_ok=True)
    engine = narrator()
    cues, chapters, clips, errors = [], [], [], []
    at = 0.0
    for i, scene in enumerate(episode['scenes']):
        cursor = scene.get('lead', .35)
        chapter_cues = []
        for j, raw in enumerate(scene['lines']):
            line = raw if isinstance(raw, dict) else {'text': raw}
            word = line.get('spoken', line['text']).replace('’', "'")
            speed = line.get('speed', scene.get('speed', .88))
            y = samples(engine, word, speed, cache)
            if 'at' in line:
                if cursor > line['at'] + .03:
                    errors.append(f'Scene {i+1}, cue {j+1}, cursor {cursor:.2f} overlaps {line["at"]:.2f}')
                cursor = line['at']
            start = round(at + cursor, 3)
            end = round(start + len(y)/RATE, 3)
            cue = dict(start=start, end=end, text=line['text'])
            clips.append((round(start * RATE), y))
            cues.append(cue)
            chapter_cues.append(cue)
            default_pause = .5 if word.endswith('?') else (.36 if len(word)>57 else .24)
            cursor = end - at + line.get('pause', default_pause)
        tail = scene.get('tail', 1.55 if scene.get('decision') else .38)
        duration = scene.get('duration', math.ceil((cursor + tail) * FPS)/FPS)
        end = at + duration
        if chapter_cues[-1]['end'] > end - .06:
            errors.append(f'Scene {i+1} ends at {chapter_cues[-1]["end"]:.2f}, deadline {end:.2f}')
        print(f'{at:6.2f} - {end:6.2f} | {scene["title"]:<28} | last word {chapter_cues[-1]["end"]:.2f}', flush=True)
        chapters.append(dict(time=round(at, 3), title=scene['title'], description=scene['description'],
                             end=round(end, 3), cues=chapter_cues))
        at = end
    if errors:
        raise ValueError('\n'.join(errors))
    mix = np.zeros(round(at * RATE), dtype=np.float32)
    for index, y in clips:
        mix[index:index+len(y)] += y
    for effect in episode.get('sounds', []):
        start, duration = effect['at'], effect['duration']
        if effect['effect']=='motor':
            sound, label = slide(duration), '[Carriage motor slows to a stop.]'
        elif effect['effect']=='chatter':
            sound = ring(duration, effect['frequency'], effect['damping'])
            label = '[The print head rattles, then settles.]'
        else:
            raise ValueError('Unknown effect')
        index = round(start * RATE)
        mix[index:index+len(sound)] += sound
        cues.append(dict(start=start, end=round(start+duration,3), text=label))
    if np.max(np.abs(mix)) >= 1 or not np.isfinite(mix).all():
        raise ValueError('Clipped or corrupt mix')
    cues.sort(key=lambda c: c['start'])
    for last, current in zip(cues, cues[1:]):
        if current['start'] < last['end']:
            raise ValueError(f'Overlapping speech: {last} → {current}')
    timeline = dict(duration=round(at, 3), cues=cues, scenes=chapters)
    with tempfile.TemporaryDirectory(dir=AUDIO) as td:
        work = Path(td)
        with wave.open(str(work / 'voice.wav'), 'wb') as out:
            out.setparams((1, 2, RATE, 0, 'NONE', 'PCM'))
            out.writeframes(np.rint(32767 * mix).astype('<i2').tobytes())
        timeline.update(hash=edit_hash.hexdigest(), audioHash=hashlib.sha256((work / 'voice.wav').read_bytes()).hexdigest())
        (work / 'edit.json').write_text(json.dumps(timeline, ensure_ascii=False, indent=2))
        (work / 'voice.wav').replace(AUDIO / (identifier + '.wav'))
        (work / 'edit.json').replace(AUDIO / (identifier + '.json'))
    # Caches only serve the current audition. Successful edits retain the assembled track.
    for take in (() if os.environ.get('MM_KEEP_TAKES') else cache.glob('*.pcm')):
        if re.fullmatch('[a-f0-9]{64}', take.stem):
            take.unlink()


if __name__ == '__main__':
    render(json.load(sys.stdin))
