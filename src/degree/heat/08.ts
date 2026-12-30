import figures from '../figures/heat/08'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'08', title:'Internal flow and thermal development',
  question:'A coolant tube has a constant wall temperature. Why does each additional metre remove less heat than the previous one?',
  goals:['Identify bulk mean temperature from the energy carried by a stream.','Select a convection coefficient that matches regime and wall condition.','Solve the stream balance for prescribed wall temperature or heat flux.'],
  needs:['Fully developed pipe flow and Reynolds number.','Steady energy conservation and separable differential equations.'],workshop:'11-02',
  sections:[
    s('Average temperature by transported energy',
      t('In a pipe, temperature can vary from the wall to the centerline. The bulk temperature Tm is the uniform temperature that would carry the same thermal energy rate in the flowing stream. Assume constant specific heat and no phase change.',String.raw`T_m=\frac{1}{\dot m}\int_A \rho u T\,dA,\qquad \dot m=\int_A\rho u\,dA`),
      t('At the same density and temperature, fluid near a no-slip wall contributes less to the enthalpy flow than the same area in a fast core. Even at different temperatures, the local weight in the bulk temperature is proportional to mass flux ρu. A direct arithmetic average of traverse temperatures generally differs from the bulk value.'),
      t('A thermally developed profile has a fixed normalized shape, (Ts − T)/(Ts − Tm), along the tube. The bulk temperature itself can still change. Hydrodynamic development concerns the velocity profile and can end at a different location.')),
    s('Match the boundary condition to the correlation',
      t('Use inside diameter D and the fluid conductivity kf. Consider steady circular-tube flow with fully developed laminar velocity and thermal profiles, constant fluid properties, negligible viscous heating and negligible axial heat conduction. Changing the wall condition changes the normalized temperature profile and its Nusselt number.',String.raw`Nu_D=\frac{hD}{k_f}=\begin{cases}3.66& T_s\ \text{constant}\\4.36& q_s''\ \text{uniform}\end{cases}`),
      t('For smooth, long, fully developed turbulent tube flow with modest property variation, a common estimate is Dittus–Boelter. In these comparisons require Re above 10,000, 0.7 ≤ Pr ≤ 160 and L/D ≥ 10. Use mean bulk properties with n = 0.4 for heating the fluid or 0.3 for cooling it.',String.raw`Nu_D=0.023Re_D^{0.8}Pr^n`),
      t('These formulas describe different flow and thermal conditions. Avoid silently carrying a constant developed value through a short heated entry or applying a turbulent fit in transition. Evaluate the thermal development length and local property variation first.')),
    s('Integrate the moving energy balance',
      t('A length dx with wetted perimeter P transfers hP(Ts − Tm)dx into the fluid. With constant wall temperature, h and heat-capacity rate C = ṁcp, set g = Tm − Ts. The balance becomes dg/dx = −(hP/C)g. Over a distance C/(hP) the gap falls to 1/e of its original magnitude.',String.raw`C\frac{dT_m}{dx}=hP(T_s-T_m),\qquad \frac{T_{m,o}-T_s}{T_{m,i}-T_s}=\exp\left(-\frac{hPL}{C}\right)`),
      t('At uniform imposed wall flux into the fluid, heat added per unit length is fixed. The bulk temperature now changes linearly. The local wall temperature follows from Ts − Tm = q″s/h.',String.raw`T_{m,o}=T_{m,i}+\frac{q_s'' PL}{\dot m c_p}`),
      t('The integrated rate is always ṁcp(Tm,o − Tm,i) in this sensible-heat model. Use it to check the sign and compare it with the power supplied across the wall.')),
    {title:'Where should a tube heater switch to a wall-temperature limit?',steps:[
      {text:'A liquid enters a 2.50 m heated tube at 25 °C. Heat capacity rate is 100 W/K, heated perimeter 0.10 m and effective h = 1000 W/(m²·K) throughout. Apply 8000 W/m² until the wall reaches 45 °C, then hold the wall there. Assume steady single-phase flow with no other gains or losses.'},
      {text:'During uniform-flux heating the wall runs 8 K above the bulk. Bulk temperature rises 8 K per meter, so the wall first reaches its limit when the liquid is at 37 °C.',
        math:'T_m(x)=25+\\frac{8000(0.10)}{100}x,\\qquad x_{\\rm switch}=1.50\\ \\mathrm m'},
      {text:'Start a new balance from that bulk temperature. The last meter has fixed wall temperature, so the remaining gap decays exponentially.',
        math:'T_{m,o}=45-(45-37)e^{-1000(0.10)(1)/100}\\approx42.06\\,^\\circ\\mathrm C'},
      {text:'Continuing the original heat flux would predict a 45 °C bulk outlet and a 53 °C wall. The extra heating would violate the wall limit.'}
    ]}
  ],
  worked:[
    ex('Weight a traverse','Two equal-area regions of constant density carry fluid at 2 and 6 m/s, with temperatures 70 and 30 °C. Approximate each region by its uniform readings. Find bulk temperature.',[
      t('Flux weights are 2 and 6. Compute (2 × 70 + 6 × 30)/(2 + 6) = 40 °C.'),
      t('The arithmetic mean would be 50 °C. It gives too much influence to the slower, warmer region.')],
      'The energy-weighted result is closer to the faster stream’s temperature.'),
    ex('Choose a developed coefficient','A 12 mm inside diameter tube carries fully developed laminar flow with kf = 0.60 W/(m·K). Find h for prescribed heat flux and for prescribed surface temperature.',[
      t('Uniform heat flux gives h = 4.36 × 0.60/0.012 = 218 W/(m²·K).'),
      t('The uniform temperature case gives 3.66 × 0.60/0.012 = 183 W/(m²·K).')],
      'The flow regime and geometry are identical. Only the thermal boundary condition changed.'),
    ex('Find how much tube is useful','Bulk inlet temperature is 20 °C and the tube wall stays at 80 °C. With C = 120 W/K and hP = 30 W/(m·K), find the length needed for an exit at 65 °C.',[
      t('The remaining temperature gap is 15/60 = 0.25. The e-folding length C/(hP) is 4 m.'),
      t('Length is 4 ln 4 = 5.545 m. Heating rate is 120 × 45 = 5400 W.')],
      'A finite passive tube can approach the prescribed wall temperature from below.')
  ],
  practice:[
    num('A circular tube of inside diameter 10 mm has an isothermal wall. Use fully developed laminar flow with kf = 0.60 W/(m·K). Find h.','Coefficient','W/(m²·K)',219.6,.05,'Select the constant-temperature Nusselt value.',[
      t('For laminar flow developed in both velocity and temperature, a circular tube at uniform wall temperature has Nu = 3.66 under the constant-property model. Hence h = 3.66 × 0.60/0.010 = 219.6 W/(m²·K).')],
      'The Nusselt number uses inside diameter.',[[261.6,'The 4.36 value belongs to uniform wall heat flux.']]),
    num('A steady single-phase stream receives 1.6 kW through its wall. With ṁ = 0.050 kg/s and cp = 4000 J/(kg·K), find its bulk temperature rise.','Rise','ΔK',8,.001,'Divide the heat rate by ṁcp.',[
      t('The heat-capacity rate is 200 W/K. The rise is 1600/200 = 8 K.')],
      'No convection coefficient is needed when the net heat rate is already given.'),
    num('Fluid enters at 80 °C. The wall remains at 40 °C. The ratio hPL/(ṁcp) is 1.0. Find bulk exit temperature with constant properties.','Exit temperature','°C',40+40/Math.E,.01,'The difference from wall temperature decays by a factor exp(−1).',[
      t('The exit is 40 + (80 − 40)/e ≈ 54.72 °C.')],
      'The stream has cooled but remains warmer than the wall.'),
    decide('A tube has fully developed laminar velocity and well-established thermal profiles under a positive constant wall flux. Which quantity is expected to grow linearly along the tube at constant properties?',[
      ['The bulk fluid temperature.','Every metre adds the same energy rate to a fixed mass rate.'],['The developed Nusselt number.','A fixed profile shape gives a constant developed value.'],['The volume flow.','Mass conservation at fixed density fixes the flow.']],0,'Balance the net heat added in a segment of length dx.',[
      t('The derivative dTm/dx is q″s P/(ṁcp), constant for this tube.')],
      'The surface temperature can rise along with the fluid while the local difference remains constant.')
  ],
  assignment:assignment('Interpret a jacketed test line','A fluid enters a 3.0 m tube at 15 °C. A jacket maintains the inner wall at 75 °C. The flow is 0.040 kg/s with cp = 4000 J/(kg·K). At the exit the bulk temperature is 45 °C. Use constant properties, no other heat transfer and an effective uniform h. The inside diameter is 20 mm.',
    ['Infer the total conductance hPL and average h.','Predict the outlet from a second identical 3.0 m section in series and find the total rate.','A colleague doubles the original temperature rise. Explain the error and identify a condition that would instead make the linear model valid.'],
    [t('The first section halves the gap to the wall. Thus hPL = 160 ln 2 ≈ 110.90 W/K and h = 160 ln 2/(π × 0.020 × 3) ≈ 588.36 W/(m²·K).'),
     t('The second section halves the remaining 30 K gap to 15 K. The final bulk temperature is 60 °C and total heat rate is 160 × 45 = 7200 W.'),
     t('Driving temperature difference falls as the stream warms. Doubling the first rise would predict a 75 °C outlet, the exact wall temperature. Uniform imposed heat flux at constant capacity rate would instead give a linear rise.')]),
  readings:[reading("Portland State · Internal flow and thermal development","https://web.pdx.edu/~yongkang/main/class/Internal%20Flow.pdf",'Compare the entrance lengths, wall conditions and developed Nusselt numbers.'),reading("F-Chart · Laminar pipe flow boundary conditions","https://www.fchartsoftware.com/ees/heat_transfer_library/internal_flow/hs1024.htm",'Check the two limiting boundary conditions for a laminar circular passage.'),reading("MIT Unified Engineering · 18.5 Heat Exchangers","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node131.html",'Trace the origin of the exponential wall-to-stream temperature gap.')]
} satisfies Week
