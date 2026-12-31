import drawings from '../../figures/cases/chemistry/14'
import type { StudyCase } from '../types'
import { text as t, numerical as num, decide } from '../../instruction'

export default {
  drawings,
  title: 'How much tracer will the film give back?',
  weeks: ['08', '10', '12'],
  setup:
    'Half the sites on a film hold a tracer. Why might doubling the supply fail to fill the remaining sites?',
  main: {
    brief:
      'A paper model has 30.0 mmol of identical sites S on a film. Each can bind one tracer X reversibly. The bound fraction is θ. Use θ and 1 − θ as activities of occupied and empty sites. Free tracer has activity c/c° with c° = 1 mol/L. At 300 K the equilibrium coverage is one half when the free concentration is 12.5 mmol/L. At the same temperature an empty film meets 1.00 L of solution containing 45.0 mmol total X. Assume a closed balance, constant solution volume and no other tracer loss. Let R = 8.314 J/(mol·K).',
    math: String.raw`S+X\rightleftharpoons SX,\qquad K=\frac{\theta}{(1-\theta)(c/c^\circ)}\quad\text{at equilibrium}.`,
    tasks: [
      num(
        'What is the standard molar Gibbs energy change for binding in the written direction?',
        'Standard change',
        'kJ/mol',
        -10.929650832203594,
        0.000051,
        'At half coverage the site ratio equals one. Normalize the concentration before taking logarithms.',
        [
          t('The calibration gives c/c° = 0.0125 and K = 1/0.0125 = 80. This ratio has no units.'),
          t(
            'At equilibrium the actual reaction Gibbs energy is zero. For the standard value use',
            String.raw`\Delta_rG^\circ=-RT\ln K=-8.314(300)\ln(80)\ \mathrm{J/mol}\approx-10.92965\ \mathrm{kJ/mol}.`,
          ),
        ],
        'For K above one the standard change is negative.',
        [
          [
            10.92965083,
            'This reverses the reaction direction. The stated equilibrium constant refers to binding.',
          ],
          [
            0,
            'At equilibrium the actual reaction Gibbs energy vanishes. The standard value can remain nonzero.',
          ],
        ],
      ),
      num(
        'How much tracer is bound to the film after the initial solution reaches equilibrium?',
        'Bound tracer',
        'mmol',
        20,
        0.00051,
        'Express the free amount as supplied tracer less occupied sites. Use that free concentration in the equilibrium expression.',
        [
          t(
            'Let b count bound mmol. In one litre the free concentration is 45 − b mmol/L. Half coverage occurs at 12.5 mmol/L, so',
            String.raw`\frac{b}{30-b}=\frac{45-b}{12.5},\qquad b^2-87.5b+1350=0.`,
          ),
          t(
            'The roots are 20 and 67.5 mmol. Only the first fits both the site capacity and tracer supply.',
          ),
        ],
        'At 25 mmol/L free concentration the occupied-to-empty ratio is two. The sites hold two thirds of their capacity.',
        [
          [
            23.47826087,
            'Using all 45 mmol/L as the free concentration neglects depletion of the solution.',
          ],
          [67.5, 'This root would require more tracer and more sites than exist.'],
        ],
      ),
      decide(
        'Imagine adding an identical empty film to that same equilibrated bath, removing nothing. What is the new equilibrium compared with the first?',
        [
          [
            'More bound overall and less coverage per film.',
            'The increased site count draws down the free concentration and both films share the new equilibrium.',
          ],
          [
            'Twice as much bound and the same coverage per film.',
            'That would consume additional tracer without changing the free concentration. The inventory cannot support it.',
          ],
          [
            'The same total bound and half the coverage per film.',
            'Holding the free amount fixed leaves the same equilibrium fraction required on both films.',
          ],
        ],
        0,
        'At the old free concentration, calculate how much tracer the larger site population would require.',
        [
          t(
            'Two films at the original free concentration would hold 40 mmol in addition to 25 mmol dissolved. The system contains only 45 mmol.',
          ),
          t(
            'Total demand rises strictly with free concentration. The new concentration must therefore be lower, leaving more bound overall but reducing each occupancy fraction.',
          ),
        ],
        'If a large external reservoir instead fixed the free concentration, both films could retain the old fraction.',
      ),
    ],
    defend:
      'Give a physical interval for the bound amount and prove there is just one equilibrium inside it. Why does a negative standard change still allow release from occupied sites?',
    review: [
      t(
        'For the single film b runs from zero to 30 mmol. The site ratio rises from zero without bound, while the free concentration term decreases and remains positive.',
      ),
      t(
        'The curves meet once, giving the interior solution. The larger algebraic root has no physical site interpretation.',
      ),
      t(
        'At positive activities the reaction Gibbs energy for binding is RT ln(Q/K). Lowering the free concentration at fixed coverage raises Q and can favor release.',
      ),
    ],
  },
  transfer: {
    brief:
      'Start with just the original single film after its first equilibrium. Remove all free solution, carrying dissolved X away. Compare one fresh 2.00 L contact against two successive fresh 1.00 L contacts. Each fresh solution starts tracer-free. Allow equilibrium at 300 K, then remove all solution after each contact. Only bound X passes to the next stage. The target is at most 8.00 mmol left on the film.',
    tasks: [
      num(
        'How much remains after the two contacts?',
        'Residual on film',
        'mmol',
        7.602123220754478,
        0.000051,
        'For each stage call the entering bound inventory N and liquid volume V. Solve for the new b using free concentration (N − b)/V.',
        [
          t(
            'With amounts in mmol and volumes in L, equilibration gives',
            String.raw`b^2-(30+N+12.5V)b+30N=0.`,
          ),
          t(
            'The first litre starts with N = 20 and leaves about 11.844782 mmol bound. Carry that value as N into the second litre. The smaller root is about 7.602123 mmol.',
          ),
        ],
        'The liquids remove about 8.155218 and 4.242658 mmol. Together with the residual these sum to the entering inventory.',
      ),
      decide(
        'Which schedule meets the residual target?',
        [
          [
            'Only the single larger contact.',
            'The larger volume removes more than one small contact, but leaves more than the repeated pair.',
          ],
          [
            'Only the two successive contacts.',
            'Removing the first solution before adding the second keeps its dissolved load away from the film.',
          ],
          [
            'Both, since total liquid volume is the same.',
            'The amount carried away between equilibria affects the final state.',
          ],
        ],
        1,
        'Solve a fresh balance for N equal to the original bound amount with V = 2.00 L.',
        [
          t(
            'The one-contact equation becomes b² − 75b + 600 = 0. Its smaller root is about 9.10546 mmol.',
          ),
          t('This exceeds 8.00 mmol. The two-contact residual falls below the limit.'),
        ],
        'The same site capacity and equilibrium constant apply in both schedules.',
      ),
    ],
    defend:
      'Which inventory assumption gives the second contact its advantage? State one missing fact before using these equilibria to compare process time.',
    review: [
      t(
        'Fresh liquid replaces all of the first bath. Retaining liquid would carry extra free tracer into the next balance.',
      ),
      t(
        'Equilibrium sets the limiting state. No binding rate, release rate or transfer time is supplied, so a shorter schedule cannot be inferred.',
      ),
    ],
  },
  rubric: [
    'Did I normalize the free concentration before computing a standard energy?',
    'Did I reject impossible roots using both tracer and site balances?',
    'Did I transfer only bound tracer between contacts and check the dissolved amounts removed?',
  ],
} satisfies StudyCase
