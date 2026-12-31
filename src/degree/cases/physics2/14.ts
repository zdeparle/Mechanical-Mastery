import drawings from '../../figures/cases/physics2/14'
import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  drawings,
  title:'A sliding bar at reversal',
  weeks:['07','08','09','10'],
  setup:'When a conducting bar reverses in a magnetic field, which electrical quantity can change abruptly and which one must remain continuous?',
  main:{
    brief:'An ideal conductor of length 0.180 m bridges two horizontal rails in the xy plane. It forms the moving right side of a rectangular loop closed on the left. An external uniform field of 0.350 T points in +z, out of the page. The loop has total resistance 0.540 Ω and a fixed series inductance of 10.8 mH in a stationary component. Ignore changes in rail inductance, friction and all other losses. At t = 0 the loop current is zero. A drive imposes constant velocity +0.720 m/s in x for 27.0 ms. Define positive current as counterclockwise viewed from +z, upward through the bar. Positive force acts to the right. Model the motion as prescribed and use the magnetic force on the bar alone.',
    tasks:[
      num('What signed current flows just before the 27.0 ms mark?','Loop current','mA',-62.223818105745124,.04,
        'Positive loop area has normal +z. Determine the sign of the rate of external flux before solving the series circuit.',
        [t('Area increases at ℓv. The motional emf is −Bℓv = −45.36 mV. For constant speed the current approaches −84.0 mA with time constant L/R = 20.0 ms.',String.raw`L\dot i+Ri=-B\ell v,\qquad i(27\ \mathrm{ms})=-84(1-e^{-27/20})\ \mathrm{mA}\approx-62.224\ \mathrm{mA}`)],
        'A clockwise current produces a field into the page, opposing the increase in outward flux. Its magnitude must still be below 84 mA.',
        [[-84,'This is the long-time current at this speed. Check how many time constants have actually elapsed.'],[62.2238181057,'The assigned positive current increases outward flux. The induced current opposes the increase.']]),
      num('Find the signed x component of the magnetic force on the moving bar at that instant.','Magnetic force','mN',-3.9201005406619425,.004,
        'Use the direction of the positive current element in the vector product. Keep the sign already attached to the current.',
        [t('The positive current element points along +y. Its cross product with the +z field points along +x. The negative current therefore gives a leftward force.',String.raw`F_x=i\ell B=(-0.062224)(0.180)(0.350)\ \mathrm{N}=-3.920\ \mathrm{mN}`)],
        'Multiplying force by positive velocity gives negative mechanical power, consistent with a drive supplying energy.'),
      decide('At this instant, how does the mechanical power supplied against this magnetic force compare with the resistor heating rate?',[
        ['It is greater because the inductor is still gaining energy.','The current magnitude continues to grow, so the derivative of stored magnetic energy is positive.'],
        ['They are equal because the imposed speed is constant.','Constant speed removes kinetic energy storage in the bar. The loop has another place to store energy.'],
        ['It is smaller because the current has a negative sign.','Negative current and negative emf give a positive electrical input. The sign of current alone cannot establish power.']
      ],0,'Multiply the loop equation by current and identify a time derivative of stored energy.',
        [t('The magnetic reaction requires approximately 2.8225 mW of mechanical input. Resistance absorbs about 2.091 mW. The difference increases field energy.',String.raw`-F_xv=Ri^2+\frac{d}{dt}\left(\tfrac12 Li^2\right)`)],
        'Many time constants later the storage term tends to zero and the two powers approach equality.')
    ],
    defend:'Can you determine the sign of the force from flux change alone throughout a general motion? Explain the distinction between the induced emf and the current in this loop.',
    review:[
      t('The external flux is B times loop area. Its derivative fixes the motional emf immediately for the prescribed velocity.'),
      t('An inductor supplies an additional term proportional to the current derivative. A finite emf changes current continuously. A transient can therefore preserve a current that arose under an earlier emf.'),
      t('The force depends directly on that current. Equating it to its steady value at every speed would erase both the finite buildup time and the stored energy of about 20.9 µJ at reversal.')
    ]
  },
  transfer:{
    brief:'At 27.0 ms the drive reverses the bar to −0.360 m/s and maintains that speed. Idealize the change as instantaneous, with no separate electrical impulse. There is enough rail for the return. Use the same loop and sign conventions. Measure elapsed time from reversal and exclude the drive work required to change the bar’s kinetic energy.',
    tasks:[
      num('How long after reversal does the magnetic force first vanish?','Zero-force delay','ms',18.177421311693127,.03,
        'Find the new steady current. Propagate the old current as a departure from that new steady value.',
        [t('The new emf is +22.68 mV, giving a steady current of +42.0 mA. Let i₀ be the pre-reversal current in mA and s the elapsed time in ms. Solve for the first zero of the continuous current.',String.raw`0=42+(i_0-42)e^{-s/20},\qquad s=20\ln\left(\frac{42-i_0}{42}\right)=18.18\ \mathrm{ms}`)],
        'The current starts negative and increases monotonically toward a positive value. It must cross zero once.',
        [[20,'One time constant removes a fraction of the departure from equilibrium. The zero lies at a different fraction.']]),
      decide('Which energy account is possible 10 ms into the return?',[
        ['The resistor supplies mechanical energy as the force pushes left.','An ordinary positive resistor absorbs i²R for either current direction.'],
        ['The magnetic force still opposes motion, so the drive supplies both field energy and heat.','Check the current direction before the first zero. A leftward force now acts along the velocity.'],
        ['Stored field energy supplies both mechanical work and resistor heat.','The force and velocity both point left while the current magnitude falls. Energy leaves the inductor by both paths.']
      ],2,'Compare the signs of force and velocity at 10 ms. Then use the signed power identity from the loop equation.',
        [t('At 10 ms the current is about −21.2 mA. The bar gains mechanical power from the field while the resistor heats. Decreasing stored magnetic energy accounts for both.')],
        'At the zero crossing the resistor power and magnetic force are both zero even though the bar keeps moving.')
    ],
    defend:'What would happen to the assisting interval if the series inductance were made much smaller at fixed resistance? Explain which predicted time and energy scales would change.',
    review:[
      t('As L shrinks, the first leg approaches its steady current before reversal. The ratio inside the logarithm stays finite.'),
      t('The delay scales with L/R in that limit and approaches zero. Stored energy also vanishes with L for bounded current. Sustained assistance would require an additional source.')
    ]
  },
  rubric:[
    'Did I use one consistent loop direction for magnetic flux, induced emf and the force on the bar?',
    'Did I reconcile the mechanical input with both resistor heating and the change in field energy?',
    'Did I preserve current continuity at reversal and explain the small-inductance limit of the assisting interval?'
  ]
} satisfies StudyCase
