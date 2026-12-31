import drawing from '../../figures/labs/materials/03'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Which grain population puts more boundary inside a part?',
  question:
    'A process report uses one average grain size to estimate interface area. Can that shortcut reverse the ranking of two microstructures in a boundary-sensitive transport study?',
  predict:
    'A grain twice as wide occupies eight times the volume in a cubic model. Sketch how a few large grains might change an estimate made by counting individual grains equally.',
  context: [
    t(
      'Model internal grains as cubes that fill space. Ignore free surfaces by treating each sampled block as periodic. Every internal interface is shared, including faces where several smaller cubes meet a larger one. Each grain therefore contributes half its six-face area.',
    ),
    t(
      'The record lists counts in three-dimensional size classes. Compute total boundary area divided by total volume before converting units. With d in micrometres, multiply the calculated inverse micrometres by 1000 for inverse millimetres.',
      String.raw`S_V=\frac{3\sum_j N_j d_j^2}{\sum_j N_j d_j^3}`,
    ),
    t(
      'A screening model requires at most 155 mm² of boundary per mm³. It also ranks smaller interface density as preferable. Compare populations 1 and 2 first. Keep population 3 for a check of the shortcut 3 divided by the number-average edge.',
    ),
  ],
  record: {
    title: 'Grain counts from idealized volume blocks',
    method:
      'Synthetic counts for exact cubic size classes, with each row representing all grains of that size in the named block. Absent classes have zero count. Hold the final three rows for a separate comparison.',
    columns: ['Population', 'Edge (μm)', 'Grains'],
    rows: [
      [1, 10, 64],
      [1, 20, 8],
      [1, 40, 1],
      [2, 20, 24],
      [3, 10, 16],
      [3, 20, 2],
      [3, 40, 1],
    ],
  },
  tasks: [
    num(
      'What fraction of the volume of population 1 is occupied by the single largest grain? Give a percentage.',
      'Large-grain volume share',
      '%',
      100 / 3,
      0.0055,
      'Compute each count times the cube of its edge before adding the class volumes.',
      [
        t(
          'The 64 small grains contribute 64,000 μm³. The eight medium grains and the one large grain each contribute another 64,000 μm³.',
        ),
        t('The single large grain therefore occupies one third of the total 192,000 μm³, or 33.33%.'),
      ],
      'Its number fraction is only 1/73, so count and volume give sharply different pictures.',
      [[100 / 73, 'The count fraction assigns identical weight to grains with unequal volumes.']],
    ),
    num(
      'Compute the shared boundary area per volume for population 1 in inverse millimetres.',
      'Area density',
      'mm⁻¹',
      175,
      0.005,
      'One cube contributes 3d² to the unique area. Divide the entire area by the entire volume.',
      [
        t(
          'The three terms before applying the factor of three are 6400, 3200 and 1600 μm². The shared area is 33,600 μm².',
        ),
        t('The ratio is 33,600/192,000 = 0.175 μm⁻¹. This is 175 mm⁻¹.'),
      ],
      'Each class contains one third of the volume, so averaging its three local densities of 300, 150 and 75 mm⁻¹ gives the same answer.',
      [[350, 'Counting six faces of every cube counts each internal interface twice.']],
    ),
    num(
      'What is the actual area density of the reserved population 3 under the shared-face model?',
      'Reserved density',
      'mm⁻¹',
      125,
      0.005,
      'Recalculate the volume weights. The three classes no longer occupy equal volumes.',
      [
        t(
          'Their volumes are 16,000, 16,000 and 64,000 μm³. Summing three times the squared-edge contributions gives 12,000 μm².',
        ),
        t('The resulting 12,000/96,000 = 0.125 μm⁻¹ gives 125 mm⁻¹.'),
      ],
      'The largest class now occupies two thirds of the volume and has the lowest area per volume.',
      [
        [
          175,
          'Population 3 has different size-class counts. The classes cannot retain equal volume weights.',
        ],
      ],
    ),
    decide(
      'What ranking and screening decision follow for populations 2 and 3?',
      [
        [
          'Only population 2 qualifies because the number-average edge is larger.',
          'The number-average shortcut obscures the large volume share of population 3’s coarse grain.',
        ],
        [
          'Both qualify, with less interface per volume in population 3.',
          'The uniform population has 150 mm⁻¹. The mixed population has 125 mm⁻¹, below it and the screening limit.',
        ],
        [
          'Neither qualifies because grain shape prevents this estimate.',
          'The explicit cube model supports this conditional comparison. Its predictive limits should still be recorded.',
        ],
      ],
      1,
      'For population 2 every grain has the same edge, so 3/d is exact for the ideal model.',
      [
        t(
          'A 20 μm cube population gives 3/20 = 0.150 μm⁻¹. Both 150 and 125 mm⁻¹ meet the 155 mm⁻¹ criterion.',
        ),
        t('For each grain, subtract its volume divided by 20 μm from its squared edge. The 10, 20 and 40 μm classes contribute +50, 0 and −1,600 μm² per grain. A negative sum beats the uniform block, so the small-to-large count ratio must be below 32. Population 3 has 16 per large grain. Population 1 at 175 mm⁻¹ fails the stipulated gate.'),
      ],
      'No interface diffusivity or boundary chemistry was measured. Area alone cannot establish a transport rate.',
    ),
  ],
  report: assignment(
    'Audit the size shortcut',
    'Calculate the number-average shortcut for populations 1 and 3. Compare its ranking against population 2 and explain why a single polished image would introduce an additional sampling issue.',
    [
      'Give the number-average edges and shortcut densities.',
      'Identify which qualification or ranking changes.',
      'Specify the data needed before applying this model to a real microstructure.',
    ],
    [
      t(
        'Population 1 has number-average edge 840/73 μm and shortcut area density 260.71 mm⁻¹. Population 3 has average 240/19 μm and shortcut density 237.50 mm⁻¹.',
      ),
      t(
        'Population 2 remains at 150 mm⁻¹. The shortcut would reject population 3 and place it behind 2. The volume-based result qualifies 3 and places it first.',
      ),
      t(
        'A plane can cut the same three-dimensional grain at many offsets and produce different observed widths. Request representative volume information or a justified conversion from section statistics before making a process recommendation.',
      ),
    ],
  ),
  readings: [
    reading(
      'MIT OpenCourseWare · 20. Line, Interface & Bulk Defects',
      'https://ocw.mit.edu/courses/3-091sc-introduction-to-solid-state-chemistry-fall-2010/pages/crystalline-materials/20-line-interface-and-bulk-defects/',
      'Review which neighboring grains share a boundary and what makes an interface a distinct material feature.',
    ),
  ],
} satisfies Investigation
