import drawings from '../../figures/cases/chemistry/07'
import {withWords} from '../../unitWords'
import type { StudyCase } from '../types'
import { text as t, numerical as num, decide } from '../../instruction'

export default {
  drawings,
  title: 'Which reaction did the gas volume miss?',
  weeks: ['04', '05', '06', '07'],
  setup:
    'Two gas reactions occur, but only one changes the molecule count. What does a heat record add?',
  main: {
    brief:
      'A paper model starts with 0.900 mol of A and 0.300 mol of inert gas in a closed ideal mixture. Two forward changes are possible. Two A molecules combine to form one D, or one A rearranges to one B with the same elemental composition. All species remain gaseous. Temperature stays fixed. Gas pressure equals a constant external pressure. Only pressure–volume work occurs. The final gas volume is 80.0% of the initial volume. All rejected heat melts part of an initially solid 65.0 g indicator at its melting point. Its latent heat is 180 kJ/kg. At the end 90.0% of its mass is liquid. Ignore other heat capacities. Use the stated enthalpies per mole of reaction as written.',
    math: String.raw`\begin{array}{ll}2A\to D & \Delta_r H=-32.0\ \mathrm{kJ/mol}\\ A\to B & \Delta_r H=-12.0\ \mathrm{kJ/mol}\end{array}`,
    tasks: [
      withWords(num(
        'How many moles of D formed?',
        'D formed',
        'mol',
        0.24,
        0.000051,
        'Count the net change per D. Include the inert gas when comparing total amounts.',
        [
          t(
            'The mixture starts with 1.200 mol. At fixed pressure and temperature the ratio of ideal gas amounts equals the volume ratio. The final total is 0.960 mol.',
          ),
          t(
            'Producing one D removes two A but returns one gas molecule. Only that reaction changes the total. It reduces it by 0.240 mol.',
          ),
        ],
        'This step consumes 0.480 mol of A, within the initial feed.',
        [
          [
            0.18,
            'The volume ratio applies to the entire gas inventory, including the inert component.',
          ],
          [
            0.12,
            'Two A disappear per D, but each D remains in the gas. The net count drops by one.',
          ],
        ],
      )),
      num(
        'What percentage of the original A molecules have become B?',
        'A feed converted to B',
        '%',
        26.38888888888889,
        0.00051,
        'Assign the heat from D first. The remaining heat belongs to B.',
        [
          t(
            'The indicator absorbs 0.0650 × 0.900 × 180 = 10.53 kJ. The reacting mixture has an enthalpy change of −10.53 kJ.',
          ),
          t(
            'D formation contributes −7.68 kJ. The remaining −2.85 kJ corresponds to 0.2375 mol of B. Dividing by the original 0.900 mol and multiplying by 100 gives about 26.38889% of the feed.',
          ),
        ],
        'The remaining A is 0.900 − 0.480 − 0.2375 = 0.1825 mol.',
        [
          [
            24.73958333,
            'This uses the final total gas as denominator. The question follows the original A feed.',
          ],
          [97.5, 'This attributes all 10.53 kJ to B and ignores the other heat contribution.'],
        ],
      ),
      decide(
        'Could the records be explained without B formation?',
        [
          [
            'Both records agree with zero B.',
            'The heat from D alone is too small to account for the observed melt fraction.',
          ],
          [
            'Zero B fits the volume alone and contradicts the heat record.',
            'Rearrangement leaves gas amount unchanged while contributing a separate heat signature.',
          ],
          [
            'The volume and inert gas amount already fix both amounts.',
            'The two active channels affect the gas count differently. One leaves it unchanged.',
          ],
        ],
        1,
        'Predict a melt fraction assuming the rearrangement did not occur.',
        [
          t(
            'Full melting would take 11.70 kJ. D alone accounts for a liquid fraction of 7.68/11.70 ≈ 0.656.',
          ),
          t(
            'That fraction misses the observed 0.900. The second heat contribution is required within this model.',
          ),
        ],
        'Even incomplete conversion could melt the entire indicator.',
      ),
    ],
    defend:
      'Write two independent balances and close the final gas inventory. Explain why a pressure–volume work correction should not be added to the recorded heat to obtain reaction enthalpy.',
    review: [
      t(
        'With product amounts d and b in mol, the total gas is 1.200 − d. The heat delivered in kJ is 32d + 12b.',
      ),
      t(
        'The final contributions sum to 0.1825 + 0.2375 + 0.240 + 0.300 = 0.960 mol. Counting A units gives 0.1825 + 0.2375 + 2 × 0.240 = 0.900 mol.',
      ),
      t(
        'At constant pressure the pressure term in the enthalpy change already accounts for boundary work. Reaction heat is negative while indicator heat is positive.',
      ),
    ],
  },
  transfer: {
    brief:
      'A second simulation starts from the same feed but ends at 76.0% of its initial volume. A smaller 55.0 g indicator of the same material melts completely. Any further heat goes to an unmetered reservoir at the same temperature. Keep the original gas assumptions.',
    tasks: [
      {...num(
        'Using the stated values exactly, what is the largest remaining amount of A consistent with both records?',
        'Upper bound on A',
        'mol',
        0.267,
        0,
        'Complete melting establishes a minimum heat release. Use the smallest possible rearrangement consistent with that minimum.',
        [
          t(
            'Contraction fixes D at 1.200 × 0.240 = 0.288 mol. This leaves 0.324 mol available for A and B and contributes 9.216 kJ.',
          ),
          t(
            'The indicator needs 9.900 kJ. At least (9.900 − 9.216)/12 = 0.057 mol becomes B, leaving at most 0.267 mol of A.',
          ),
        ],
        'The bound is attainable when melting finishes exactly as the gas changes stop.',
        [[0.324, 'D alone cannot complete the melting. Some of the remaining A must rearrange.']],
      ),context:'specified limit',limitFeedback:{
        below:'More A could remain. Test the case in which melting just finishes and the reservoir absorbs no excess heat.',
        above:'Leaving that much A would release too little heat to melt the indicator. Fix the contraction before assigning the heat to each reaction.',
      }},
      decide(
        'Which extra reading would resolve the final composition in this second record?',
        [
          [
            'Total pressure at the final temperature.',
            'The volume ratio already fixes the total amount.',
          ],
          [
            'Mean molar mass of the final gas.',
            'Total mass is conserved and the number of gas molecules is known.',
          ],
          [
            'The ratio of B partial pressure to total pressure.',
            'The pressure ratio gives the B mole fraction, hence its amount and the leftover A.',
          ],
        ],
        2,
        'Choose a measurement that distinguishes A from its rearranged form.',
        [
          t(
            'The final gas amount is 0.912 mol. Its B amount is 0.912 times the ratio of B pressure to total pressure.',
          ),
          t(
            'Subtract that amount from 0.324 mol to obtain A. Check both for nonnegativity and verify the heat bound.',
          ),
        ],
        'A total-mass measurement cannot distinguish these two forms.',
      ),
    ],
    defend:
      'Give two compositions that fit the second record and account for the unmetered heat in each.',
    review: [
      t('At b = 0.057 mol the reservoir absorbs zero and A is at its upper bound.'),
      t(
        'At b = 0.157 mol, A falls to 0.167 mol. The extra 0.100 mol of B delivers 1.20 kJ to the reservoir with no further change in gas count.',
      ),
    ],
  },
  rubric: [
    'Did I count molecules and conserved A units separately?',
    'Did I base each enthalpy on the balanced reaction and track both heat signs?',
    'Did I use a lower bound after the indicator finished melting and exhibit two feasible inventories?',
  ],
} satisfies StudyCase
