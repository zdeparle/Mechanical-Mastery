import drawings from '../../figures/cases/aero/14'
import type {StudyCase} from '../types'
import {text as t,numerical as num,decide} from '../../instruction'

export default {
  drawings,
  title:'How much work does a kilometer cost?',
  weeks:['02','07','12','14'],
  setup:'A model uses less power at one speed and crosses the course faster at another. What two quantities would you combine to rank settings by the energy spent over a marked distance?',
  main:{
    brief:'Study a simulated aircraft in steady, level flight at fixed weight 180 N, area 1.50 m² and air density 1.20 kg/m³. Thrust balances drag along the velocity, lift balances weight and the useful aerodynamic power is drag times airspeed V. Ignore changes of mass, acceleration, climb and propulsion losses. In the tested range 0.32 ≤ CL ≤ 1.00, use the quadratic polar below. A tunnel team will report both the least energy per kilometer in still air and the lowest useful power within this range.',
    math:String.raw`C_D=0.020+0.050 C_L^2,\qquad q=\tfrac12\rho V^2,\quad L=qSC_L,\quad D=qSC_D`,
    tasks:[
      num('Find the airspeed giving the smallest useful work per still-air kilometer.','Range speed','m/s',17.7827941,.0006,'Divide power by speed. Express drag as one term growing with V² and a second falling as its reciprocal.',[
        t('The lift coefficient is 200/V² with speed in m/s. Substituting it gives D = 0.018V² + 1800/V² in newtons.'),
        t('At minimum drag the two contributions are equal. V⁴ = 100000, so V ≈ 17.78279 m/s. Its lift coefficient 0.63246 lies inside the interval.')],
        'A still-air kilometer at constant speed takes 1000/V seconds.',[[Math.pow(1800/.054,.25),'This is close to the unconstrained minimum of power. Divide by progress speed to compare work per distance.']]),
      num('How much useful work does the best still-air kilometer require?','Minimum work','kJ',11.38419958,.0006,'Compute both drag contributions and multiply their sum by 1000 m.',[
        t('Each term is √(0.018 × 1800) N. Twice that force times 1000 m gives approximately 11.3842 kJ.')],
        'One newton sustained over one kilometer requires one kilojoule.',[[5.69209979,'The two drag contributions are equal here. Both require work.'],[202.442877,'That numerical value describes watts at the chosen speed. Include the duration of the kilometer.']]),
      num('Which allowed airspeed minimizes useful power, irrespective of distance?','Endurance speed','m/s',Math.sqrt(200),.0006,'Find the stationary point of DV. Check its required lift coefficient against the tested interval.',[
        t('The derivative of 0.018V³ + 1800/V is 0.054V² − 1800/V². Its zero requires V ≈ 13.512 m/s and a lift coefficient of about 1.095.'),
        t('All permitted speeds exceed that root. Power increases throughout the allowed interval, so select V = √200 ≈ 14.1421 m/s.')],
        'At this endpoint the required power is about 178.19 W.',[[Math.pow(1800/.054,.25),'Check the lift coefficient at the unconstrained optimum.'],[17.7827941,'This is the minimum of drag. Power also depends on speed.']]),
      decide('What does the lower speed boundary establish?',[
        ['It locates physical stall exactly.','No separated-flow evidence is given.'],
        ['It bounds this comparison by the supplied range of the polar.','Extrapolating the quadratic would require additional data.'],
        ['It makes useful power independent of the selected speed.','The derivative remains positive throughout the permitted interval.']],1,'What observation, if any, identified onset of separation?',[
          t('The assigned envelope supports a constrained optimum. It does not locate the actual stall point.')],
        'An additional test could extend or shorten the credible range.')
    ],
    defend:'Derive both objectives with units. Give the admissible speeds and a derivative or inequality argument that each chosen point is a global minimum on that interval.',
    review:[
      t('The lift limits give √200 ≤ V ≤ 25 in m/s. For a fixed distance in still air the motion time exactly cancels the factor of V in power.'),
      t('The product of the two positive drag contributions stays constant. Their sum is least when they are equal, at an interior speed.'),
      t('For power the second derivative is positive and the stationary point falls below the allowed interval. The left endpoint minimizes power, even though drag is still falling there.')
    ]},
  transfer:{
    brief:'A uniform headwind of 6.00 m/s blows directly opposite the ground course. Fly the same 1.000 km ground distance using a constant airspeed in the same tested interval. Assume the wind changes only ground progress. Keep P = DV as the useful propulsive power in the air frame.',
    tasks:[
      num('Find the airspeed minimizing useful work for the new ground kilometer. A numerical solution is acceptable.','Headwind optimum','m/s',19.85125902,.001,'The time is distance divided by V − 6. Differentiate the quotient of power and ground speed, or bracket its minimum.',[
        t('Use P = 0.018V³ + 1800/V. The stationary equation is (V − 6)P′ − P = 0.'),
        t('Its left side changes sign between 19.85 and 19.86 m/s. Bisection gives about 19.85126 m/s.')],
        'In still air the equation reduces to V² times the drag derivative equal to zero.',[[17.7827941,'Keeping the still-air answer drops the extra time lost to the headwind.']]),
      num('At the revised optimum, give the useful work for the ground kilometer.','Headwind work','kJ',16.71222657,.0006,'Use the new airspeed in the polar, then the ground speed in the duration.',[
        t('Useful work in kJ is numerically P/(V − 6) for a 1000 m ground course. This gives 16.71223 kJ.')],
        'At 20 m/s, 234 W for 1000/14 s would require a slightly larger 16.71429 kJ.'),
      decide('How can the new choice use more power than the former range setting and still save energy in the same headwind?',[
        ['The wind reduces the weight that lift must support.','The vertical force balance is unchanged.'],
        ['Ground speed replaces airspeed in dynamic pressure.','The wing responds to the flow relative to it.'],
        ['The shorter duration more than offsets the larger power demand.','Energy depends on both power and time.']],2,'Compare the two work values in the same wind.',[
          t('The old speed in the new wind requires about 17.1812 kJ per ground kilometer. The revised speed saves roughly 0.469 kJ.')],
        'Both headwind cases cost more work than the still-air optimum.')
    ],
    defend:'Show why your stationary point is unique on the permitted interval. Explain why adding exactly 6 m/s to the still-air optimum lacks an optimality argument.',
    review:[
      t('Let H = (V − 6)P′ − P. Its derivative is (V − 6)P″, positive throughout the allowed interval since P″ = 0.108V + 3600/V³. The root separates falling from rising work per distance.'),
      t('Adding the headwind to the old speed restores the old ground speed but changes the drag and power. Minimizing the quotient requires balancing both changes.')
    ]},
  rubric:['Did I distinguish useful power from work over a fixed distance?','Did I keep the optimum inside the measured lift range?','Did I use the correct speed in each of dynamic pressure, power and course time?']
} satisfies StudyCase
