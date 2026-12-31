import drawings from '../../figures/connections/diffeq-to-circuits'
import type {Pair} from '../types'

export default {
  drawings,
  from:'diffeq', before:'03', to:'circuits', after:'06',
  title:'What voltage brings the label peeler’s current to zero?',
  setup:'A label peeler uses a linear solenoid held at a fixed gap. Model the winding by 0.400 H in series with 8.00 Ω. Current is positive from the drive into the winding. Neglect motion and temperature change.',
  compare:'In the constant-voltage test, which winding quantity must agree just before and just after the drive switches?',
  reason:'Finite voltage can change the current slope immediately, but the inductor current is continuous. Use +0.500 A on both sides of the second test’s switch. The current found at 50 ms in the pulse test belongs to a different run.',
  recall:{
    kind:'number',
    prompt:'In a pulse test the measured drive gives the current equation below, with time in seconds and current in amperes. Find the current at 50.0 ms.',
    math:'\\frac{di}{dt}+20i=15e^{-20t},\\qquad i(0)=0.100',
    label:'Pulse current', unit:'A', value:0.312697524995726, abs:0.0001,
    slips:[
      {value:0.85, feedback:'This is the product of current and integrating factor. Divide by the factor at the observation time.'},
      {value:0.036787944117144235, feedback:'That is the response to the initial current alone. Include the nonzero forcing throughout the pulse.'},
      {value:0.27590958087858175, feedback:'This includes the forcing but starts the winding at zero current.'},
    ],
    hint:'Multiply by a function that turns the entire left side into a product derivative.',
    solution:[
      {text:'The integrating factor cancels the exponential on the right.', math:'\\frac{d}{dt}(e^{20t}i)=15,\\qquad e^{20t}i=0.100+15t'},
      {text:'Recover the physical current at 0.0500 s.', math:'i(0.0500)=0.850e^{-1}=0.31270\\ \\mathrm A'},
    ],
    check:'At the requested time the forcing is less than 20i. The current has already started to fall.',
  },
  apply:{
    kind:'number',
    prompt:'In a separate test the current starts at +0.500 A. A bidirectional drive applies a constant voltage across the complete series combination of winding and added 8.00 Ω resistor. A positive voltage would sustain positive current. What voltage makes the current first reach zero after 30.0 ms?',
    label:'Applied voltage', unit:'V', value:-3.4481020855466653, abs:0.001,
    slips:[
      {value:3.4481020855466653, feedback:'A positive drive would leave a positive final current. This first-order response could never cross zero.'},
      {value:-4.865476860643484, feedback:'That treats the winding resistance as the entire series path. The added resistor changes both decay time and final current.'},
      {value:-6.666666666666667, feedback:'This would be the mean voltage across the inductance alone. Winding and series resistance also affect the decay.'},
    ],
    hint:'Treat the eventual current as unknown. Use the specified zero crossing to infer it before multiplying by total resistance.',
    solution:[
      {text:'The total resistance is 16.0 Ω and the time constant is 0.400/16 = 0.0250 s. Write the steady current as V/16 and impose the target at 30 ms.', math:'0=\\frac{V}{16}+\\left(0.500-\\frac{V}{16}\\right)e^{-0.030/0.025}'},
      {text:'Collect the terms containing the unknown voltage.', math:'V=\\frac{-8}{e^{1.2}-1}\\approx-3.448\\ \\mathrm V'},
    ],
    check:'The final current would be negative. The response starts positive and decreases monotonically, so there is just one crossing.',
  },
} satisfies Pair
