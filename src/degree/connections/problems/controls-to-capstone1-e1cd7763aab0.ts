import type {Pair} from '../types'

export default {
  from:'controls', before:'14', to:'capstone1', after:'13',
  title:'Checking reversals of a motorized aperture',
  setup:'A servo positions an aperture blade on a light box. Increasing position opens the aperture. Define signed tracking error as commanded minus actual blade position. The design team records opening and closing moves separately.',
  compare:'Which features of the error history could a single summary statistic conceal?',
  reason:'At sample 4 the delayed actuator has carried the blade 0.05 mm beyond its target. Signed errors on opposite moves can cancel. Even a mean of +0.04 mm can hide a +0.22 mm miss, so review each endpoint against ±0.16 mm.',
  recall:{
    kind:'number',
    prompt:'A simulation starts at x₀ = 0 with a constant command of 1.10 mm. At each sample clip the new speed request to ±4 mm/s. The actuator holds the clipped request from one sample ago for 0.10 s, starting with zero. Using the recurrence shown, what is the signed error at sample 4?',
    math:'c_k=\\operatorname{clip}_{[-4,4]}[5(1.10-x_k)],\\quad x_{k+1}=x_k+0.10c_{k-1},\\quad c_{-1}=0',
    label:'Signed error', unit:'mm', value:-0.05, abs:0.0001,
    slips:[
      {value:0.0875, feedback:'Applying each newly clipped request immediately would give this error. The actuator has a one-sample delay.'},
      {value:-0.275, feedback:'The delay alone produces this result if the speed request can exceed 4 mm/s. Clip before storing each request.'},
    ],
    hint:'Keep separate columns for the command just calculated and the command actually delivered. The first interval has zero speed.',
    solution:[
      {text:'Samples 0 and 1 both see zero position, so both new requests clip to +4 mm/s. The delayed actuator first moves in the second interval.', math:'x_1=0,\\qquad x_2=0.40\\ \\mathrm{mm}'},
      {text:'At sample 2 the next request is 3.50 mm/s. The previous 4 mm/s still advances the blade to 0.80 mm at sample 3.', math:'x_4=0.80+0.10(3.50)=1.15\\ \\mathrm{mm}'},
      {text:'The blade has moved just beyond the requested position.', math:'e_4=1.10-1.15=-0.05\\ \\mathrm{mm}'},
    ],
    check:'The request calculated at sample 3 is 1.50 mm/s. Its effect begins after sample 4, even though the controller has already stored it.',
  },
  apply:{
    kind:'choice',
    prompt:'A locked controller completed four reserved opening–closing pairs. Every move must end within ±0.16 mm. The four means of the two signed endpoint errors in each pair are +0.02, −0.03, +0.04 and −0.01 mm. The independent reference logs are intact. Treat readings as exact. Which review action is justified?',
    options:[
      {text:'Accept all moves because every pair mean is inside the band.', feedback:'A small signed mean can hide a large positive error canceled by a negative one. Each move must pass.'},
      {text:'Reject the controller because some pairs have negative means.', feedback:'A negative sign indicates the direction of error. The prescribed band permits errors of either sign.'},
      {text:'Audit each endpoint in the reserved logs against the original band.', feedback:'The original records can answer the per-move question without retuning or collecting a substitute trial.'},
      {text:'Retune the gains from the means and score the same reserved logs.', feedback:'Those logs describe the original controller. Selecting new gains from them would also consume their independence.'},
    ],
    correct:2,
    hint:'Construct two different pairs with the same mean. Must both pairs obey the same per-move limit?',
    solution:[
      {text:'A pair with errors +0.04 and +0.04 mm passes. A different pair can have that same mean while one move exceeds the limit.', math:'(+0.22-0.14)/2=+0.04\\ \\mathrm{mm}'},
      {text:'The means cannot decide the per-move criterion. Apply the original limit to every opening and closing error in the reserved logs, keeping the controller fixed.'},
    ],
    check:'The largest absolute individual error would settle this decision for the recorded moves. A mean of signed errors can conceal opposite excursions.',
  },
} satisfies Pair
