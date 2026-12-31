import drawings from '../../figures/connections/fluids-to-heat'
import type {Pair} from '../types'

export default {
  drawings,
  from:'fluids', before:'09', to:'heat', after:'07',
  title:'How much cooling should the scale panel deliver?',
  setup:'A wind tunnel uses a geometrically similar model of a flat solar panel. Every model length is 0.600 times its full-scale counterpart. A gas stream flows from the leading edge along one exposed face. Assume smooth surfaces and laminar flow.',
  compare:'If the two flows are similar, why can the heat rates still differ?',
  reason:'Equal Nusselt numbers fix hL/k. The model’s mean coefficient is 1.20 times the full-scale value. Its larger temperature difference then gives 1.50 times the heat flux. Only 36% of the area remains, leaving 54% of the full heat rate.',
  recall:{
    kind:'number',
    prompt:'At full scale the streamwise length is 0.400 m, the gas speed is 8.00 m/s and kinematic viscosity is 1.60 × 10⁻⁵ m²/s. The tunnel runs at 10.0 m/s with model gas density 1.50 kg/m³. What dynamic viscosity matches the full-panel Reynolds number?',
    label:'Model dynamic viscosity', unit:'μPa·s', value:18, abs:0.01,
    slips:[
      {value:12, feedback:'This is the numerical kinematic viscosity in mm²/s. Multiply the SI kinematic value by model gas density to get dynamic viscosity.'},
      {value:30, feedback:'This uses the full panel length in the model balance. Shorten the model length before solving for viscosity.'},
    ],
    hint:'Use the kinematic form of Reynolds number at full scale. Use density and dynamic viscosity for the model.',
    solution:[
      {text:'The full-scale Reynolds number fixes the target. The model length is 0.600 × 0.400 = 0.240 m.', math:'Re_L=\\frac{8(0.400)}{1.60\\times10^{-5}}=200000'},
      {text:'Solve for the dynamic viscosity of the model gas.', math:'\\mu_m=\\frac{\\rho_m U_m L_m}{Re_L}=\\frac{1.50(10.0)(0.240)}{200000}=18.0\\ \\mathrm{\\mu Pa\\,s}'},
    ],
    check:'The corresponding model kinematic viscosity is 12.0 × 10⁻⁶ m²/s. It falls to 75% of full scale, matching the change in speed times length.',
  },
  apply:{
    kind:'number',
    prompt:'A second test matches both Reynolds and Prandtl numbers, giving equal mean Nusselt numbers. Model gas conductivity is 0.720 times the full value. The uniform surface exceeds the gas temperature by 25 K on the model and 20 K at full scale. If the full face loses 80.0 W by convection, what does the model face lose?',
    label:'Model convection', unit:'W', value:43.2, abs:0.05,
    slips:[
      {value:36, feedback:'Equal dimensionless transfer does not make the two coefficients equal. Conductivity and length change differently.'},
      {value:34.56, feedback:'This uses equal temperature differences. The model’s surface is farther above its gas temperature.'},
      {value:120, feedback:'This transfers the heat flux ratio directly to total power. Include the area change.'},
    ],
    hint:'Equal Nusselt numbers constrain the product of coefficient and length divided by conductivity. Scale the exposed area separately.',
    solution:[
      {text:'Match the mean Nusselt numbers for the two exposed faces.', math:'\\frac{\\bar h_m}{\\bar h_f}=\\frac{k_m}{k_f}\\frac{L_f}{L_m}=\\frac{0.720}{0.600}=1.20'},
      {text:'Both face dimensions shrink. Apply the coefficient, area and temperature ratios to the full heat rate.', math:'\\dot Q_m=80(1.20)(0.600)^2\\frac{25}{20}=43.2\\ \\mathrm W'},
    ],
    check:'Heat flux rises by a factor of 1.50. The area shrinks to 36%, so the total falls to 54%.',
  },
} satisfies Pair
