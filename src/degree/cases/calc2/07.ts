import drawings from '../../figures/cases/calc2/07'
import type { StudyCase } from '../types'
import { text as t, numerical as num, decide } from '../../instruction'

export default {
  drawings,
  title: 'Where should a curved rail balance?',
  weeks: ['01', '03', '06', '07'],
  setup:
    'A uniform rail steepens toward its right end. Where along its horizontal span would it balance? Choose a length element to justify your estimate.',
  main: {
    brief:
      'A slender display rail follows y = x²/(2a) in a vertical plane. Take a = 0.640 m and 0 ≤ x ≤ 0.960 m. The x axis points right and y points up. The rail has mass 0.800 kg per metre along its curve. Neglect cross-sectional size and attachments. Gravity is uniform and vertical. A support can exert a vertical reaction through any horizontal coordinate from 520 to 548 mm inclusive, with no couple. Test static balance in the given orientation only.',
    math: String.raw`u=x/a,\quad y=\frac{x^2}{2a},\quad 0\le u\le\frac32`,
    tasks: [
      num(
        'Find the rail mass.',
        'Rail mass',
        'kg',
        0.9981252285145861,
        0.000051,
        'Use a right triangle with differential sides dx and dy. A tangent substitution evaluates the remaining square root.',
        [
          t(
            'The slope is x/a = u. A strip contributes dm = 0.800a√(1 + u²) du with the given SI units. Setting u = tan θ turns the dimensionless integral into the integral of sec³ θ.',
          ),
          t(
            'Integrating by parts, or differentiating the displayed primitive, gives a length of 1.2476565 m. The mass is 0.9981252 kg.',
            String.raw`I_0=\int_0^{1.5}\sqrt{1+u^2}\,du=\left[\frac{u\sqrt{1+u^2}+\ln(u+\sqrt{1+u^2})}{2}\right]_0^{1.5}`,
          ),
        ],
        'The length exceeds the straight chord √(0.960² + 0.720²) = 1.200 m.',
        [
          [
            0.768,
            'That uses the horizontal distance alone. The mass is specified per metre along the curve.',
          ],
          [
            0.96,
            'That uses the chord between the endpoints. Follow the changing slope along the rail.',
          ],
        ],
      ),
      num(
        'Where does the weight act horizontally from the left edge?',
        'Horizontal center',
        'mm',
        531.7315228165607,
        0.0051,
        'Multiply each mass element by its horizontal lever arm and divide the integral by the total mass.',
        [
          t(
            'The first moment is 0.800a² times the integral of u√(1 + u²). The inner derivative makes 1 + u² a useful substitution.',
            String.raw`I_1=\left[\frac{(1+u^2)^{3/2}}{3}\right]_0^{1.5}=1.6196736\ldots`,
          ),
          t(
            'The first moment is 0.53073465 kg·m. Dividing by mass gives x̄ = aI₁/I₀ ≈ 0.53173152 m, or 531.73152 mm.',
          ),
        ],
        'The center lies to the right of midspan. The larger slope increases mass per horizontal metre.',
        [
          [
            480,
            'Equal horizontal lengths contain different amounts of rail. Weight the lever arm by arc length.',
          ],
        ],
      ),
      decide(
        'Which support recommendation follows from the model?',
        [
          [
            'Use one support at the mass center’s x-coordinate.',
            'The weight line falls inside the stated range. A reaction equal to the weight closes both balances.',
          ],
          [
            'Use one support at the midpoint of the horizontal span.',
            'The midpoint ignores the varying slope and lies outside the support range.',
          ],
          [
            'Use two supports to balance the height of the mass center.',
            'A vertical force produces a moment about a point through its horizontal separation. Height adds no couple.',
          ],
        ],
        0,
        'Write the total moment of the weight and the support about the origin.',
        [
          t(
            'Let the support act at s. Net moment after force balance is mg(s − x̄), with counterclockwise positive.',
          ),
          t(
            'The only zero occurs at s = x̄, inside the available interval. No stability or stiffness criterion was supplied.',
          ),
        ],
        'Changing g scales both forces equally.',
      ),
    ],
    defend:
      'Explain why averaging the two endpoint coordinates could give the wrong support decision. Show the force and moment equations and justify any integral substitution you use.',
    review: [
      t(
        'Use the same arc length factor in mass and moment.',
        String.raw`m=\lambda a I_0,\qquad M_y=\int x\,dm=\lambda a^2I_1`,
      ),
      t(
        'Use I₀ ≈ 1.94946334 and I₁ ≈ 1.61967361. The ratio gives 531.732 mm and the vertical reaction can pass through that coordinate.',
      ),
      t(
        'Treating the rail as uniform in x gives 480 mm and would incorrectly reject the support. The planar balance alone cannot predict recovery after a disturbance.',
      ),
    ],
  },
  transfer: {
    brief:
      'The curve stays fixed. A new rail tapers so its mass per metre of arc is 0.800(1 − 0.28u) kg/m, with u = x/a as before. A removable tip at x = 0.960 m can have any positive mass. The proposal is 0.120 kg. Keep the same support limits. You may use the identity below or derive it by integration by parts.',
    math: String.raw`\frac{d}{du}\left[u(1+u^2)^{3/2}\right]=(1+4u^2)\sqrt{1+u^2}`,
    tasks: [
      num(
        'Find the greatest tip mass compatible with an available support coordinate.',
        'Largest tip mass',
        'g',
        111.32560560620844,
        0.0051,
        'Balance moments about the rightmost allowed support. The taper changes the rail mass and its first moment.',
        [
          t(
            'Write I₂ for the integral of u²√(1 + u²) over the same interval. The identity gives I₂ = [1.5(3.25)³ᐟ² − I₀]/4 ≈ 1.709767.',
          ),
          t(
            'The new rail mass is 0.800a(I₀ − 0.28I₁) = 0.76592882 kg. Its first moment is 0.800a²(I₁ − 0.28I₂) = 0.37386284 kg·m.',
          ),
          t(
            'At s = 0.548 m, the tip arm is 0.412 m. Divide the remaining first moment by this arm to obtain about 0.11132561 kg, or 111.32561 g.',
          ),
        ],
        'Adding mass to the right of the entire rail center moves the combined center monotonically toward the tip.',
      ),
      decide(
        'Which revision can restore balance with the new rail?',
        [
          [
            'Remove the tip entirely.',
            'The tapered rail alone balances at about 488.12 mm, outside the lower limit.',
          ],
          [
            'Keep the proposed tip and shift the support to its leftmost position.',
            'The proposed tip puts the center too far right.',
          ],
          [
            'Choose a lighter tip within a bounded positive interval.',
            'Some tip mass is necessary. Excess mass carries the combined center beyond the other end of the support range.',
          ],
        ],
        2,
        'Test the zero-tip and proposed-tip coordinates against both limits.',
        [
          t('With no tip the center is 488.117 mm. With the proposed tip it is 552.034 mm.'),
          t('The center moves continuously between them and crosses the support range.'),
        ],
        'A 90 g tip places the center near 538 mm and supplies an interior example.',
      ),
    ],
    defend:
      'Prove that your upper tip mass is attainable and that all heavier tips fail. Find the lower endpoint as well.',
    review: [
      t(
        'Using tapered mass m and first moment Q, solve the balance at a permitted support position s for tip mass z.',
        String.raw`z=\frac{sm-Q}{0.960\ \mathrm m-s}`,
      ),
      t(
        'At the two limits this gives about 55.5003 g and 111.3256 g. Both endpoints are allowed. Increasing z moves the center right because the tip lies beyond the tapered rail center.',
      ),
      t(
        'The 120 g proposal exceeds the upper limit. Ignoring the taper would change both sides of the balance and discard some feasible designs.',
      ),
    ],
  },
  rubric: [
    'Did I derive the arc length factor and use it consistently in both integrals?',
    'Did I use the horizontal arm for a vertical force?',
    'Did I prove both limits on the tip mass and check the proposed mass against them?',
  ],
} satisfies StudyCase
