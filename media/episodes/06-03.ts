import { say, type Episode, type Scene } from '../storyboard'

export const predictionSeconds = 5
export const stressSeconds = 10.5
const flat = { position: 0.5, edge: 0, magnification: 10, flip: 0 }
const edge = { ...flat, edge: 1 }
const rail: Scene['shots'] = [{ line: 0, cut: { type: 'rail' } }]

/** The rails and target move in opposite screen directions. Do not pan the distant horizon. */
const episode: Episode = {
  id: '06-03',
  title: 'Why does the shot drift?',
  poster: [0, .08],
  checks: [
    {set:flat,expect:{sag:3.125,stress:37.5,I:10_000/3,left:50,right:50,M:25},tolerance:1e-9},
    {set:edge,expect:{sag:.1953125,stress:9.375,I:160_000/3,left:50,right:50,M:25},tolerance:1e-9},
  ],
  sounds: [
    { at: predictionSeconds+2.86, duration: 1.84, effect: 'motor' },
    { at: predictionSeconds+31.9, duration: 1.66, effect: 'motor' },
    { at: predictionSeconds+95, duration: 1.54, effect: 'motor' },
  ],
  scenes: [
    {
      title:'Where will the camera dip?',
      duration:predictionSeconds, lead:.16, shots:rail,
      description:'The level camera sits on a horizontal rail. A support carries each end. The rail drawing uses true-scale deflection. No comparison has run yet.',
      lines:[
        {text:'Where will the camera dip most?',speed:.96,pause:.2},
        {text:'Near a support, or in the middle?',speed:.95},
      ],
      decision:{kind:'predict',at:4.8,resume:5,prompt:'Will the camera dip most near a support or at the center?',preset:{...flat,magnification:1},camera:'studio'},
    },
    {
      title: 'A moving roofline',
      duration: 10, lead: .23, shots: rail,
      description: 'The camera turns to face the model, then the carriage travels to the middle of the rail. In its camera view, a nearby model roof rises through a fixed guide as the level camera sinks. The distant skyline barely moves.',
      lines: [
        { text: 'Watch the roof of the little building.', speed: .94 },
        { text: 'It rises past the guide.', at: 4.98, pause: .42 },
        'The camera stayed level, but dropped.',
      ],
    },
    {
      title: 'Keep the center mark',
      duration: 15, shots: rail,
      description: 'The camera drops 3.13 mm at the center, past a 0.50 mm limit. The rectangular cut end measures 40 mm across and 10 mm high. The same rail must carry the shot at the same center mark.',
      lines: [
        say('At the middle of this 1 m rail, the camera sinks 3.13 mm.', 'At the middle of this one meter rail, the camera sinks three point one three millimeters.', .9),
        say('The shot allows just 0.50 mm.', 'The shot allows just half a millimeter.'),
        { text: 'Keep this same rail, and bring the camera back to the center mark.', pause: .44, speed: .92 },
        'What would you change?',
      ],
      decision: {kind: 'predict', at: 14.8, resume: 15, prompt: 'What can you change while keeping the same rail and the same camera position?', preset: flat, camera: 'studio'},
    },
    {
      title: 'Run the comparison',
      duration: 20, shots: rail,
      description: 'In this demonstration the carriage lifts clear. The rail turns a quarter turn and settles into adjustable supports. The mount is adjusted to restore the starting lens height. On the second run the roof moves much less. Both supports still carry 50 N. The peak moment stays at 25 N·m.',
      lines: [
        { text: 'Here’s one way. Lift the carriage clear.', speed: .92 },
        { text: 'Turn the rail.', speed: .92, pause: .29 },
        { text: 'Reset the starting height of the lens.', speed: .92 },
        { text: 'Watch that roof again.', at: 8.88, pause: .57 },
        say('The pin and roller still carry 50 N apiece.', 'The pin and roller still carry fifty newtons apiece.', .91),
        say('The bending moment at the middle is still 25 N·m.', 'The bending moment at the middle is still twenty five newton meters.'),
      ],
    },
    {
      title: 'Where the stress changes sign',
      duration: 12, shots: rail,
      description: 'The analytical bending model shows compression at the top and tension at the bottom. The red cursor moves through a hatched cut at midspan and follows the stress diagram to the right. The signed stress crosses zero halfway down, on the neutral axis.',
      lines: [
        { text: 'Look at a cut just under the camera.', pause: .5 },
        'The top shortens. The bottom stretches.',
        'Right here, the bending stress changes sign.',
        'This is the neutral axis.',
      ],
    },
    {
      title: 'What a strip of metal does',
      duration: 20, shots: rail,
      description: 'Two tiny equal areas move twice as far from the neutral axis at fixed curvature. Each carries twice the force on twice the lever arm. A stack of thin strips shows how the contributions build the second moment of area.',
      lines: [
        { text: 'Follow two tiny patches. Keep the bend just as tight.', speed: .93 },
        { text: 'Twice as far out, each stretches or squeezes twice as much.', pause: .32, speed: .9 },
        'That doubles the elastic force.',
        'Its lever arm has doubled too.',
        'Each patch now contributes four times as much moment.',
        { text: 'Sum area times distance squared to get the second moment of area.', speed: .93 },
      ],
    },
    {
      title: 'Count both dimensions',
      duration: 18, shots: rail,
      description: 'Dimension arrows turn with the unloaded part. Height increases fourfold and width falls to a quarter. The second moment of area and the bending stiffness increase sixteenfold. For the same span and center load, divide the original sag by sixteen.',
      lines: [
        { text: 'For a rectangle, that’s width times height cubed over twelve.', speed: .92 },
        { text: 'Height quadruples, but only a quarter of the width remains.', pause: .35 },
        { text: 'That gives sixteen times the bending stiffness.', speed: .92 },
        'How far should the camera drop now?',
        { text: 'Divide the original sag by sixteen.', at: 14.9 },
      ],
      decision: {kind: 'calculate', at: 14.35, resume: 14.8, prompt: 'Starting from 3.125 mm, how far will the camera drop on edge?', preset: edge, camera: 'diagram'},
    },
    {
      title: 'The 90° Fix',
      duration: 9, lead: 1.72, shots: rail,
      description: 'The corrected run reaches 0.195 mm of sag. Rounded to a hundredth, the gauge reads 0.20 mm. The roof stays inside the tolerance guide. The first run remains visible for comparison.',
      lines: [
        { text: 'Just under 0.20 mm.', spoken: 'Just under two tenths of a millimeter.', pause: .34 },
        'The roof stays inside the guide.',
        { text: 'For peak stress, start with the bending moment.', speed: .98 },
      ],
    },
    {
      title: 'Stress at the surface',
      duration: stressSeconds, shots: rail,
      description: 'On a common signed scale the surface stress amplitude falls from 37.5 to 9.375 MPa. Distance to the surface quadruples while the second moment of area increases sixteenfold. At a fixed bending moment the peak stress falls to a quarter.',
      lines: [
        { text: 'Multiply by the distance from the axis to the surface.', speed: .96, pause: .31 },
        { text: 'Divide by the second moment of area.', speed: .94, pause: .37 },
        { text: 'The distance quadrupled. Four over sixteen leaves a quarter.', speed: .94 },
      ],
    },
    {
      title: 'The clearance problem',
      duration: 12.5, shots: rail,
      description: 'A bracket leaves only 24 mm of height. A solid rectangle must keep 400 mm² of area. Choose a height, calculate its width and compare the sag with the same 0.50 mm limit.',
      lines: [
        { text: 'For the next shot, the rail must fit under a bracket.', speed: .95 },
        say('Keep all 400 mm² of solid area.', 'Keep all four hundred square millimeters of solid area.', .92),
        say('With just 24 mm of height, can any rectangle pass?', 'With just twenty four millimeters of height, can any rectangle pass?', .91),
      ],
      decision: {kind: 'design', at: 11.35, resume: 11.5, prompt: 'Keep 400 mm² of solid area under a 24 mm bracket. Can any rectangle meet the sag limit?', preset: {...flat, height: 24, width: 400/24}, camera: 'studio'},
    },
  ],
}
export default episode
