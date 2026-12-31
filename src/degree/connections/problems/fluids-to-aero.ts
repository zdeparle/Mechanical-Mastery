import drawings from '../../figures/connections/fluids-to-aero'
import type {Pair} from '../types'

export default {
  drawings,
  from:'fluids', before:'06', to:'aero', after:'10',
  title:'What did the louver’s wake probe smooth away?',
  setup:'A tunnel balance measures the downstream force of air on a ventilation louver. Take +x downstream and air density 1.20 kg/m³. Treat the flow as steady with ambient static pressure on all control surfaces. Neglect gravity and shear on the outer control surfaces.',
  compare:'Why can replacing a wake profile by its mean speed change the force you infer?',
  reason:'Velocity determines both the mass crossing each strip and its momentum per kilogram. Averaging the velocity before squaring discards the variation that contributes to momentum flow.',
  recall:{
    kind:'choice',
    prompt:'In a calibration rig 0.450 kg/s enters at 24.0 m/s along +x. The louver splits it equally between two exits at +60° and −60° from +x, each at 16.0 m/s. What is the x component of the force on the louver?',
    options:[
      {text:'−7.20 N.', feedback:'This is the force the louver applies to the air. The balance senses the reaction.'},
      {text:'+10.80 N.', feedback:'That would stop all downstream momentum. Both exits still carry some of it.'},
      {text:'+7.20 N.', feedback:'Each exit carries a positive downstream component. The loss of downstream air momentum gives a positive louver load.'},
      {text:'+3.60 N.', feedback:'This would use the full exit speed along x. Project the exit velocities before subtracting.'},
    ],
    correct:2,
    hint:'The sideways components cancel. Check whether the streamwise components add or cancel, then distinguish force on air from force on hardware.',
    solution:[
      {text:'At both exits the streamwise speed is 16 cos 60° = 8 m/s. The two half-flows add back to the inlet mass flow.'},
      {text:'The net force on air is negative. Reverse its sign to find the force on the louver.', math:'F_{x,\\rm air}=0.450(8-24)=-7.20\\ \\mathrm N'},
    ],
    check:'A louver that turned both jets exactly sideways would receive the entire incoming x momentum rate, a larger downstream force.',
  },
  apply:{
    kind:'number',
    prompt:'In a separate two-dimensional test the upstream speed is 22.0 m/s. Two equal-width wake strips together span 0.0800 m and have mean speed 18.0 m/s. Each speed is uniform, positive and below 22.0 m/s. Using the mean in both strips overstates the drag by 0.384 N per meter of span. Assume matched mass flow and no other corrections. Find the faster speed minus the slower speed.',
    label:'Wake speed difference', unit:'m/s', value:4, abs:0.01,
    slips:[
      {value:2, feedback:'That is the deviation on either side of the mean. The requested difference runs from the lower speed to the higher one.'},
      {value:5.656854249492381, feedback:'That uses one strip’s width with the combined drag error. Both strips contribute.'},
    ],
    hint:'Represent the speeds as 18 ± d. Average the two momentum-deficit terms and look for what disappears on averaging velocity first.',
    solution:[
      {text:'Each strip contributes density times width times u(22 − u). The two linear deviations cancel, leaving a quadratic deficit relative to the uniform estimate.', math:'\\frac{(18+d)(4-d)+(18-d)(4+d)}{2}=72-d^2'},
      {text:'The overestimate is density times the full width times d². The speed difference spans both deviations.', math:'d=\\sqrt{\\frac{0.384}{1.20(0.0800)}}=2.00\\ \\mathrm{m/s},\\qquad 2d=4.00\\ \\mathrm{m/s}'},
    ],
    check:'The two speeds are 16 and 20 m/s. They give 6.528 N/m against 6.912 N/m with the mean speed.',
  },
} satisfies Pair
