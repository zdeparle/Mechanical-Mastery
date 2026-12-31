import drawings from '../../figures/cases/graphics/07'
import {reported} from '../../discrete'
import type { StudyCase } from '../types'
import { text as t, numerical as num, decide } from '../../instruction'

export default {
  drawings,
  title: 'Will both lips still catch the shoe?',
  weeks: ['03', '04', '05', '06'],
  setup:
    'A slide looks securely captured in a centered section. Which edge deserves a second look when the slide has moved all the way sideways?',
  main: {
    brief:
      'Look along the travel of a rigid T-shaped shoe in a straight rail. In this end section a rectangular foot of width W sits in a wider pocket B. A narrower upright stem N centered on the foot passes through a throat A above the pocket. Material on either side of the throat forms retaining lips. Throat and pocket centerlines coincide. The shoe can shift sideways until contact, without tilt. All edges are square. Axial insertion from an open end is possible. Vertical clearance is assured. Independent exact width ranges in mm are W = 24.00 ± 0.05, B = 24.60 ± 0.08, A = 22.20 ± 0.04 and N = 20.60 ± 0.06. Require at least 0.42 mm total pocket clearance and 0.45 mm horizontal overlap under each lip at every allowed position.',
    tasks: [
      {...num(
        'On the loosest legal pair, how far can the shoe center move from the pocket center? Give the exact maximum.',
        'Maximum lateral shift',
        'mm',
        0.365,
        0,
        'Compare the centered side gaps beside both the foot and the stem. The smaller gap stops translation.',
        [
          t(
            'The largest foot side gap occurs for the widest pocket and narrowest foot.',
            String.raw`d_{\max}=(24.68-23.95)/2=0.365\ \mathrm{mm}.`,
          ),
          t(
            'Even the smallest stem side gap before shifting is (22.16 − 20.66)/2 = 0.750 mm. The foot reaches a wall first.',
          ),
        ],
        'Travel from one wall to the other doubles the shift from center.',
        [
          [0.73, 'This is the full wall-to-wall travel. Start from the centered foot.'],
          [0.3, 'This uses nominal rather than limiting widths.'],
        ],
      ),context:'length limit',limitFeedback:{
        below:'The loosest pair permits more travel. Use the widest pocket and narrowest foot, then check whether the stem touches first.',
        above:'The shoe would already have reached a wall. Compare both side gaps from the centered position.',
      }},
      {...num(
        'What is the exact least overlap remaining on either side anywhere in the specified range?',
        'Minimum overlap',
        'mm',
        0.49,
        0,
        'Shift the foot right until contact. Trace the left edge of the foot relative to the left edge of the throat.',
        [
          t(
            'With rightward shift d the left overlap is (W − A)/2 − d. At wall contact substitute d = (B − W)/2.',
          ),
          t(
            'The same foot dimension enters twice. The adverse corner uses minimum W with maximum A and B.',
            String.raw`o_{\min}=W_{\min}-\tfrac12(A_{\max}+B_{\max})=0.490\ \mathrm{mm}.`,
          ),
        ],
        'At right contact the foot extends left from x = 12.34 to −11.61 mm. The left throat edge lies at −11.12 mm.',
        [
          [
            0.855,
            'The shoe is centered in that calculation. Check what the foot loses on the side away from contact.',
          ],
        ],
      ),context:'length limit',limitFeedback:{
        below:'Even at the least favorable corner more lip remains. Use the same foot width for both the starting overlap and the available shift.',
        above:'This much overlap cannot be guaranteed. At wall contact, check the opposite lip with the widest throat and narrowest foot.',
      }},
      decide(
        'Which conclusion belongs on this section review?',
        [
          [
            'Both pass, with insertion from the open end.',
            'The throat blocks direct vertical insertion. Sliding along the rail preserves the end section.',
          ],
          [
            'Both pass, with insertion through the throat.',
            'Capture requires the foot to extend beyond the throat on both sides.',
          ],
          [
            'A zero gap on one side disqualifies the section.',
            'The clearance requirement applies to the total width difference. Contact on one side is allowed.',
          ],
        ],
        0,
        'Separate the required running clearance from the direction of assembly.',
        [
          t(
            'The tightest pocket leaves 24.52 − 24.05 = 0.47 mm total clearance. The overlap also clears its limit.',
          ),
          t(
            'Even the smallest foot exceeds the largest throat. Specify end access before closing the rail.',
          ),
        ],
        'A width check by itself establishes neither sliding friction nor load capacity.',
      ),
    ],
    defend:
      'Give the controlling width combinations for running clearance and capture. Why would a single nominal section or a single tight assembly miss part of the argument?',
    review: [
      t('Running clearance is B − W. A narrow pocket and wide foot govern it.'),
      t(
        'Capture is weakest with a wide pocket and narrow foot. That pair permits greater displacement and starts with less foot beyond the throat.',
      ),
      t(
        'The independent width limits permit both adverse assemblies. Mark the mouth of the rail and both lateral contact positions on the section review.',
      ),
    ],
  },
  transfer: {
    brief:
      'A replacement rail locates both pocket and throat from a mounting face. A common shift of up to 0.11 mm moves both centers together. The throat may also be displaced by up to 0.09 mm either way relative to the pocket. Only the nominal foot width F may change, within 23.90 to 24.15 mm. Keep its ±0.05 mm tolerance, the other width ranges and both requirements.',
    tasks: [
      reported(num(
        'Find the smallest nominal foot width that satisfies both requirements on all replacement rails.',
        'Nominal foot',
        'mm',
        24.05,
        0,
        'Write one lower bound from overlap and one upper bound from pocket clearance. Measure the stem room after all relative shifts.',
        [
          t(
            'The foot stops first throughout this range since 0.415 mm is less than the available 0.660 mm beside the stem. Only relative offset costs capture. Require F − 0.05 − 23.46 − 0.09 ≥ 0.45 mm.',
          ),
          t(
            'Clearance requires 24.52 − (F + 0.05) ≥ 0.42 mm. The two bounds meet at F = 24.05 mm.',
          ),
        ],
        'The stem still clears by at least 0.750 − 0.340 − 0.090 = 0.320 mm.',
        [
          [
            24.16,
            'The mounting-face shift cancels in the relative center distance. This width also consumes too much pocket clearance.',
          ],
        ],
      ), 'length limit'),
      decide(
        'Keeping the width limits, which additional information preserves the revised capture argument?',
        [
          [
            'The pocket location from the mounting face.',
            'The throat could still move relative to that pocket.',
          ],
          ['A second check on pocket and throat sizes.', 'Widths do not locate their centerlines.'],
          [
            'The throat offset from the pocket center.',
            'This controls the relative displacement used in the overlap proof.',
          ],
        ],
        2,
        'Imagine translating the complete section without changing any widths.',
        [
          t('Subtracting the two center coordinates removes their common translation.'),
          t(
            'The remaining offset penalizes the left or right lip according to its sign. Bound both directions.',
          ),
        ],
        'Reflecting the limiting section swaps the vulnerable lip.',
      ),
    ],
    defend:
      'State how much nominal design freedom remains and which drawing limits you would revisit to recover some.',
    review: [
      t(
        'Both inequalities bind at 24.05 mm. The different controlling assemblies are still possible.',
      ),
      t(
        'Tightening the relative center bound lowers the required foot width. Tightening the common mounting location alone leaves both bounds unchanged.',
      ),
    ],
  },
  rubric: [
    'Did I establish which surface actually stops the lateral motion?',
    'Did I demonstrate both adverse assemblies and the open-end insertion route?',
    'Did I cancel only the common shift and then check clearance at the revised nominal?',
  ],
} satisfies StudyCase
