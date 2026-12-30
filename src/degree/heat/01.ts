import figures from '../figures/heat/01'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'01', title:'Heat rates, fluxes and boundary conditions',
  question:'An electronics box dissipates 18 W. Does that number determine its case temperature?',
  goals:['Distinguish a rate, a flux and a volumetric heat source.','Translate a physical interface into a thermal boundary condition.','Balance conduction, convection and radiation at a surface.'],
  needs:['Energy conservation and absolute temperature.','Temperature gradients and outward unit normals.'],workshop:'11-01',
  sections:[
    s('Define the body and the heat-flow direction',
      t('Choose the material or assembly you want to track. Mark its stored thermal energy and every path across the boundary. A heat rate is energy per time in watts. A flux is rate per area. An internal source density is rate per volume.'),
      t('Take outward heat flux as positive and include heat generated within the body separately. For a fixed solid with no other energy transfers the balance follows directly from the first law.',String.raw`\frac{dE_{\rm th}}{dt}=\int_V \dot q'''\,dV-\int_A\mathbf q''\cdot\mathbf n\,dA`),
      t('A resistor dissipating 18 W releases that heat throughout some material. At steady state the net outward heat rate must equal 18 W. The converse needs care. Equal input and output at one instant give zero net storage rate then, even if heat is redistributing within the body. During warmup some of the input raises the temperature.')),
    s('Choose a transport law for each path',
      t('Within an isotropic stationary solid, Fourier’s law relates heat flux to the negative temperature gradient. A positive gradient along x means heat travels toward decreasing x. Thermal conductivity k has units W/(m·K).',String.raw`\mathbf q''=-k\nabla T`),
      t('At a solid-fluid interface an average convection coefficient h relates outward heat rate to the difference between surface temperature and a specified fluid temperature. It depends on the fluid, geometry and motion. A change in air speed can change h.'),
      t('For a uniform gray surface surrounded by a much larger isothermal enclosure, convection and thermal radiation can act in parallel. Use absolute temperatures in the fourth powers and distinguish room air from the radiative surroundings.',String.raw`\dot Q_{\rm out}=hA(T_s-T_\infty)+\varepsilon\sigma A(T_s^4-T_{\rm sur}^4)`)),
    {title:'Can a case keep warming while it heats the air?',steps:[
      {text:'A 10 W device has a uniform 0.050 m² case. Air at 300 K removes heat with h = 10 W/(m²·K). The diffuse gray case also faces much larger black surroundings at 340 K. Take emissivity 0.75 and σ = 5.67 × 10⁻⁸ W/(m²·K⁴). Ignore all other paths.'},
      {text:'Try a case temperature of 320 K. Convection removes 10 W. The warmer surroundings deliver another 6.12 W to the case, so thermal energy is accumulating.',
        math:'\\dot Q_{\\rm rad,out}=0.75\\sigma(0.050)(320^4-340^4)\\approx-6.12\\ \\mathrm W'},
      {text:'Define a residual S as input minus both signed outward rates. Evaluate it at two nearby temperatures.',
        math:'S(327\\ \\mathrm K)\\approx+0.603\\ \\mathrm W,\\qquad S(328\\ \\mathrm K)\\approx-0.196\\ \\mathrm W'},
      {text:'The steady temperature lies between 327 and 328 K. Each outward term grows with case temperature, so this balance can have only one positive root.'}
    ]},
    s('Turn the boundary description into an equation',
      t('A prescribed-temperature boundary fixes a surface value. A prescribed-flux boundary fixes the derivative through Fourier’s law. An insulated face has zero normal derivative if conductivity is finite and positive. An exact symmetry plane also has zero normal flux.'),
      t('For a surface with negligible storage and no surface generation, outward conductive flux reaching a convecting boundary must match the heat delivered to the fluid. The normal derivative is taken looking outward from the solid.',String.raw`-k\frac{\partial T}{\partial n}=h(T_s-T_\infty)`),
      t('A steady calculation with specified flux everywhere needs a compatible net energy balance. If every boundary is perfectly insulated while heat is generated, temperature must rise. Even compatible fluxes alone fix only temperature differences unless another condition sets the level.'))
  ],
  worked:[
    ex('Convert source strength to area loading','A 40 mm by 30 mm component loses 12 W uniformly through its 40 mm by 30 mm face. All other faces are insulated. Its thickness is 5 mm. Find the outward flux and the uniform generation density consistent with steady state.',[
      t('The face area is 0.0012 m², so the flux is 12/0.0012 = 10,000 W/m².'),
      t('The volume is 0.0012 × 0.005 = 6 × 10⁻⁶ m³. The source density is 2.0 × 10⁶ W/m³.')],
      'Multiplying the source density by the thickness gives the face flux when every other face is insulated.'),
    ex('Set a convection boundary','A uniform 0.12 m² case loses 18 W only to room air at 22 °C. An estimated h is 6 W/(m²·K). Find the steady case temperature.',[
      t('The conductance hA is 0.72 W/K. The required rise is 18/0.72 = 25 K.'),
      t('The surface reaches 22 + 25 = 47 °C. Doubling h at the same heat rate would halve the rise.')],
      'A component inside the case may be hotter if the internal thermal resistance is significant.'),
    ex('Test the sign of a temperature profile','A solid has T = 310 − 200x in kelvins, with x in metres. Conductivity is 15 W/(m·K). Find outward flux at its right face and at its left face.',[
      t('The x-directed flux is −15(−200) = +3000 W/m².'),
      t('The right outward normal points along +x, giving +3000 W/m². At the left the outward flux is −3000 W/m².')],
      'Equal areas then give zero net outflow, consistent with a steady source-free slab.')
  ],
  practice:[
    num('An insulated-back panel releases 30 W uniformly through its 0.050 m² front. Find the outward heat flux.','Flux','W/m²',600,.05,'Divide rate by exposed area.',[
      t('The flux is 30/0.050 = 600 W/m².')],
      'Multiplying by the front area recovers 30 W.'),
    num('A 0.12 m² cover is at 45 °C and the surrounding air at 30 °C. Use h = 10 W/(m²·K). Find the outward convection rate.','Heat rate','W',18,.005,'Use the surface-to-air temperature difference.',[
      t('The rate is 10 × 0.12 × 15 = 18 W.')],
      'The temperature interval has the same numerical value in kelvins and degrees Celsius.',[[150,'That is the heat flux. Include the exposed area.']]),
    decide('A uniformly generating solid has every face insulated. Generation remains strictly positive and no other paths carry energy away. Which prediction is consistent?',[
      ['A steady uniform temperature equal to room temperature.','An insulated surface supplies no route to the room.'],['Thermal energy rises with time.','All the generated heat accumulates inside the body.'],['A finite steady center temperature above the insulated surface.','A gradient alone cannot remove the net generation.']],1,'Integrate the energy equation over the entire body.',[
      t('The boundary integral is zero. The positive source integral leaves a positive rate of change of stored energy.')],
      'A steady solver that reports an arbitrary finite solution needs its boundary conditions inspected.'),
    num('At a given instant a component receives 11 W of electrical input, all converted to heat. It loses 5 W by convection and 2 W by radiation. Find the signed thermal storage rate.','Storage rate','W',4,.001,'Subtract both heat losses from generation.',[
      t('Count energy entering as positive. The instantaneous storage rate is 11 − 5 − 2 = +4 W. If those rates persist for one second, thermal energy increases by 4 J.')],
      'A positive storage rate is consistent with warmup.')
  ],
  assignment:assignment('Review a proposed case temperature','A sealed instrument generates 18 W. Its exterior is idealized as a uniform 0.10 m² surface with emissivity 0.80 in a much larger isothermal enclosure. Ambient air and surrounding surfaces are both at 300 K. Use h = 7 W/(m²·K) and σ = 5.67 × 10⁻⁸ W/(m²·K⁴). A designer claims a steady 310 K case temperature. Ignore all other heat paths.',
    ['Evaluate both heat-loss terms at the proposed temperature.','State the sign of storage there. Bracket the steady temperature between two integer kelvins.','Identify one measurement needed before applying the result to a component temperature limit.'],
    [t('At 310 K convection removes 7.0 W. Radiation removes 0.8 × 5.67 × 10⁻⁸ × 0.10 × (310⁴ − 300⁴) ≈ 5.15 W.'),
     t('Only about 12.15 W leaves, so the case is still warming. At 314 K the predicted loss is about 17.15 W. At 315 K convection removes 10.50 W and radiation 7.92 W, a total of 18.42 W. The net storage rate switches from +0.85 W at 314 K to −0.42 W at 315 K. The loss increases with temperature, so the steady root lies between those temperatures.'),
     t('Measure the thermal drop from the component to the shell under load or estimate it from an independently checked resistance. Also check whether the exterior really stays close to uniform.')]),
  readings:[reading("MIT Unified Engineering · 16.1 Heat Transfer Modes","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node115.html",'Identify the mechanisms operating at a solid boundary.'),reading("MIT Unified Engineering · 16.2 Introduction to Conduction","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node116.html",'Interpret the sign in the conductive heat-flux law.'),reading("MIT Unified Engineering · 17.2 Combined Conduction and Convection","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node123.html",'Write the matching heat rates at a convecting surface.')]
} satisfies Week
