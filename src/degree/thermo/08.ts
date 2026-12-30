import figures from '../figures/thermo/08'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'08', title:'Mixing, heat exchangers and transient filling',
  question:'Why can an insulated receiver fill with gas hotter than the supply, even when there is no heater?',
  goals:['Use mass and energy balances for mixing streams with consistent reference states.','Compare a whole exchanger boundary with one around a single stream.','Derive the ideal filling temperature of an initially evacuated tank.'],
  needs:['Enthalpy and control-volume storage.','Ideal-gas specific heats and conservation of mass.'],workshop:'09-03',
  sections:[
    s('Decide whether the streams actually mix',
      t('A mixing chamber combines streams into one outlet. For the same fluid at steady state with negligible speed and height changes, no shaft work and no external heat, mass balance sets the outlet rate. Energy balance then sets its specific enthalpy.',String.raw`\dot m_3=\dot m_1+\dot m_2,\qquad h_3=\frac{\dot m_1h_1+\dot m_2h_2}{\dot m_3}`),
      t('If the streams are the same single-phase incompressible liquid with a common constant cp and negligible pressure contribution, the enthalpy average becomes a mass-weighted temperature average. Celsius works for that linear average because the weights sum to one.'),
      t('If steam condenses into water, a temperature average misses latent energy. Use compatible enthalpy data and determine the outlet phase from the resulting enthalpy and pressure. For different substances, account for composition and any enthalpy of mixing.')),
    s('Move the boundary across the exchanger wall',
      t('In the surface heat exchangers studied here, a wall separates the two streams. Direct-contact exchangers require a different mass balance. Each stream conserves its own mass. An insulated boundary around both sees no external heat transfer. Heat crossing the internal wall leaves one stream and enters the other.'),
      t('At steady state with no shaft, negligible kinetic and potential changes and no heat leaking outside, the positive energy lost by the hot side equals the positive energy gained by the cold side.',String.raw`\dot m_h(h_{h,i}-h_{h,o})=\dot m_c(h_{c,o}-h_{c,i})`),
      t('A first-law match alone does not verify the proposed temperatures. Check local temperature differences at both ends for a passive single-phase exchanger. A counterflow cold outlet can exceed the hot outlet because the two leave at opposite ends.')),
    {title:'Could both outlet thermometers be right?',steps:[
      {text:'Two single-phase streams exchange heat steadily through a wall. Their heat capacity rates are 2.0 kW/K hot and 1.5 kW/K cold. The hot fluid cools from 110 to 50 °C. The cold fluid enters at 10 °C. Neglect heat leaks, work and pressure effects. Which piping layout fits?'},
      {text:'Energy conservation predicts the cold outlet. It comes out warmer than the hot outlet.',
        math:'\\dot Q=2.0(110-50)=120\\ \\mathrm{kW},\\qquad T_{c,o}=10+\\frac{120}{1.5}=90\\,^\\circ\\mathrm C'},
      {text:'For parallel flow the two outlets share an end. The temperature difference there would be 50 − 90 = −40 K. A passive exchanger cannot sustain that crossing.'},
      {text:'For counterflow, pair each outlet with the other stream’s inlet. Both ends keep the hot side warmer. The temperatures pass this check, though the available surface area still matters.',
        math:'\\Delta T_1=110-90=20\\ \\mathrm K,\\qquad\\Delta T_2=50-10=40\\ \\mathrm K'}
    ]},
    s('Fill a receiver one kilogram at a time',
      t('Take a rigid fixed-volume tank with one inlet, no exit and no shaft. Integrate the energy balance between settled states. Neglect stream kinetic and potential energy. Take all nonflow work and wall energy storage as negligible. If the inlet enthalpy stays constant throughout filling, the incoming energy is that enthalpy times the added mass. With varying inlet enthalpy use the mass-weighted integral ∫hᵢₙ dmᵢₙ.',String.raw`m_2u_2-m_1u_1=Q+(m_2-m_1)h_{\rm in}`),
      t('Start from a vacuum and insulate the tank. Each admitted kilogram brings its internal energy plus the upstream pressure work. The settled gas therefore has u₂ = hin. Subtract the supply internal energy uᵢₙ from both sides. For a fixed-composition ideal gas with constant heat capacities the left side is cv(T₂ − Tin) and the right side is hin − uin = RTin. Thus T₂ = (1 + R/cv)Tin = (cp/cv)Tin.'),
      t('This prediction applies immediately after the ideal filling and settling process. Heat exchange with the tank metal, inlet temperature variation and subsequent cooling can all alter an observed final temperature. Include the wall in the energy balance if its heat capacity matters.'))
  ],
  worked:[
    ex('Mix a liquid stream','A mixer combines 0.25 kg/s at 90 °C with 0.75 kg/s at 30 °C. Assume the same liquid, constant cp, negligible pressure effects and no heat loss. Find the steady exit temperature.',[
      t('The combined rate is 1.00 kg/s. Weight the temperatures by their mass rates.'),
      t('The result is (0.25 × 90 + 0.75 × 30)/1.00 = 45 °C.')],
      'The temperature is closer to that of the larger stream.'),
    ex('Close a two-stream balance','An insulated exchanger cools oil at 0.50 kg/s from 120 to 70 °C. Take oil cp = 2.0 kJ/(kg·K). Water enters at 20 °C at 0.40 kg/s, cp = 4.18 kJ/(kg·K). Use constant properties. Find the water exit.',[
      t('Oil releases 0.50 × 2.0 × 50 = 50 kW. Water gains the same rate.'),
      t('The water temperature increases by 50/(0.40 × 4.18) = 29.90 K. Its outlet is 49.90 °C.')],
      'A boundary around the water alone sees a 50 kW heat input.'),
    ex('Allow for gas already in the tank','An insulated rigid receiver starts with 1 kg of ideal gas at 300 K and ends with 3 kg. The entering gas is at 300 K and k = 1.40 is constant. Neglect wall storage and mechanical terms. Find the settled temperature.',[
      t('After canceling the common internal-energy reference and dividing by cv, write 3T₂ − 1 × 300 = 2 × 1.40 × 300.'),
      t('The final temperature is (300 + 840)/3 = 380 K.')],
      'It lies between the initial 300 K and the 420 K predicted for an evacuated receiver.')
  ],
  practice:[
    num('A steady insulated mixer combines liquid water at 0.30 kg/s and 80 °C with liquid water at 0.70 kg/s and 20 °C. No phase change occurs. Take constant cp, negligible pressure, speed and elevation changes and no work. Find outlet temperature.','Outlet temperature','°C',38,.02,'Use the flow rates as weights.',[
      t('The exit is (0.30 × 80 + 0.70 × 20)/(0.30 + 0.70) = 38 °C.')],
      'An equal-weight average would overstate the hot contribution.',[[50,'The rates are different. Weight each stream by its share of the outlet.']]),
    num('A liquid cools by 50 K at 0.40 kg/s in an insulated two-stream exchanger. Its cp is 4.0 kJ/(kg·K). Neglect work and energy storage. Find the heat rate gained by the other stream.','Heat rate gained','kW',80,.02,'Multiply heat capacity rate by temperature drop.',[
      t('With negligible changes in speed and elevation, take the hot-stream enthalpy drop as cp times its temperature drop. The hot stream releases 0.40 × 4.0 × 50 = 80 kW. With no loss to the room, the other stream gains 80 kW.')],
      'No heat has to cross the outer shell.'),
    decide('An insulated counterflow exchanger has a cold outlet warmer than the hot outlet. What should be checked first?',[
      ['Reject both outlets and rerun the balances.','An energy balance uses inlet and outlet rates on both sides.'],['Check both end differences and energy rates.','The outlets occur at opposite ends. A positive local driving difference can still exist.'],['Set both outlets equal and solve again.','A separating wall does not force the streams to equilibrate.']],1,'Place arrows on the two streams and pair the temperatures that share an end.',[
      t('Compare hot inlet with cold outlet and hot outlet with cold inlet. Then verify the heat rates and conditions throughout the exchanger.')],
      'End checks are especially useful for constant-property sensible heat transfer.'),
    num('An initially evacuated rigid tank is filled adiabatically with a constant-property ideal gas supplied at 290 K. Take k = 1.40, negligible wall energy and negligible kinetic and potential contributions. Find settled temperature.','Tank temperature','K',406,.05,'Use u₂ = hin for this initially empty receiver.',[
      t('For an initially empty, rigid tank with no shaft or electrical input, the final internal energy equals the enthalpy carried in. Constant specific heats give cv T₂ = cp T₁, so T₂ = 1.40 × 290 = 406 K.')],
      'The upstream pressure work accounts for the rise.',[[290,'Incoming gas carries flow work as well as internal energy.']])
  ],
  assignment:assignment('Measure what the shell is hiding','A steady exchanger cools 0.60 kg/s of liquid with cp = 2.0 kJ/(kg·K) from 100 to 50 °C. The cold side carries 0.40 kg/s at cp = 4.0 kJ/(kg·K) from 15 to 48 °C. Assume negligible work, kinetic and potential effects. Treat properties as constant.',
    ['Compute the heat imbalance and its direction at the outer boundary.','If the shell were perfectly insulated and all readings except the cold outlet temperature were correct, what value would the balance require there?','Test that inferred outlet against parallel and counterflow end temperatures. Give a way to separate heat loss from sensor bias.'],
    [t('The hot side loses 60 kW and the cold side gains 52.8 kW. If steady readings are exact, 7.2 kW leaves the outer boundary.'),
     t('With an insulated shell, the cold outlet would be 15 + 60/1.6 = 52.5 °C. Keep the inferred value separate from the measurement record.'),
     t('Parallel flow would put 52.5 °C beside 50 °C at the same outlet end, inconsistent with the simple passive model. For counterflow the paired end differences are 100 − 52.5 = 47.5 K and 50 − 15 = 35 K. These permit the direction of heat transfer. Sufficient area and conductance still have to be established. Check the two probes together at known temperatures and repeat with independent shell heat-loss measurements.')]),
  readings:[reading("Engineering thermodynamics · 5.2 Mass and energy conservation equations in a control volume","https://pressbooks.bccampus.ca/thermo1/chapter/5-2-steady-flow-and-transient-flow/",'Identify what is stored when a fixed control volume fills.'),reading("Engineering thermodynamics · 5.3 Applications of the mass and energy conservation equations in steady flow devices","https://pressbooks.bccampus.ca/thermo1/chapter/5-5-application-of-the-mass-and-energy-conservation-equations-in-steady-flow-devices/",'Compare the mixing chamber with the separate channels of an exchanger.')]
} satisfies Week
