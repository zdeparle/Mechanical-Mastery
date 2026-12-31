import type {Pair} from '../types'

export default {
  from:'linear', before:'05', to:'controls', after:'11',
  title:'A laminator monitors three heating zones',
  setup:'The three zone temperatures x₁, x₂ and x₃ are measured as signed departures from a fixed ambient temperature, in kelvins. Two ideal measurement channels return the sums y₁ = x₁ + x₂ and y₂ = x₂ + x₃.',
  compare:'What extra information does the cooling rate reveal about the unmeasured zone?',
  reason:'The two sums hide a shift of (+1, −1, +1) K across the zones. That same shift would increase the first channel’s signed slope by 2 K/s because zones 1 and 2 cool at different rates. The measured slope fixes zone 2 at +3 K and hence zone 3 at +4 K.',
  recall:{
    kind:'choice',
    prompt:'At one instant, which change in the ordered triple of departures leaves both readings unchanged? Each component is a change in kelvins.',
    options:[
      {text:'(+1, +1, −1)', feedback:'The second sum stays fixed. The first rises by 2 K.'},
      {text:'(+1, 0, −1)', feedback:'Keeping the total temperature sum fixed still lets each measured pair change.'},
      {text:'(−1, +1, +1)', feedback:'The first pair cancels. The second rises by 2 K.'},
      {text:'(+1, −1, +1)', feedback:'The middle change cancels the corresponding outer change in each row.'},
    ],
    correct:3,
    hint:'Set the change of each measured sum to zero and look for a common solution.',
    solution:[
      {text:'The two rows impose independent equations.', math:'\\Delta x_1=-\\Delta x_2,\\qquad\\Delta x_3=-\\Delta x_2'},
      {text:'With three unknown changes and two independent equations, the invisible changes form a line.', math:'\\Delta x=t(1,-1,1)^\\mathsf{T}'},
    ],
    check:'Leaving the sum of all three temperatures fixed is a different constraint from protecting both channel readings.',
  },
  apply:{
    kind:'number',
    prompt:'After heater shutdown the zones cool independently with ẋᵢ = −kᵢxᵢ and k = (1, 3, 4) s⁻¹. At one instant y₁ = 8 K, y₂ = 7 K and the exact rate of y₁ is −14 K/s. Find the temperature of zone 3 relative to ambient.',
    label:'Zone 3 departure', unit:'ΔK', value:4, abs:0.005,
    slips:[
      {value:3, feedback:'This is the middle-zone departure recovered from the first channel and its rate. Use the other reading for the requested zone.'},
      {value:5, feedback:'This is the first zone. The second channel couples zones 2 and 3.'},
    ],
    hint:'Differentiate the measured first sum. The two terms now carry different known rates.',
    solution:[
      {text:'Multiply the negative of the first channel’s measured rate by one second. This gives a new temperature sum in kelvins. Subtract the original reading to isolate the middle departure.', math:'x_1+x_2=8\\ \\mathrm K,\\quad x_1+3x_2=14\\ \\mathrm K\\quad\\Rightarrow\\quad x_2=3\\ \\mathrm K'},
      {text:'The remaining channel now determines the third zone.', math:'x_3=y_2-x_2=7-3=4\\ \\mathrm K'},
    ],
    check:'The reconstructed first zone is 5 K above ambient, giving the recorded rate of −5 − 9 = −14 K/s.',
  },
} satisfies Pair
