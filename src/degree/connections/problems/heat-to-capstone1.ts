import drawings from '../../figures/connections/heat-to-capstone1'
import type {Pair} from '../types'

export default {
  drawings,
  from:'heat', before:'05', to:'capstone1', after:'10',
  title:'Heat buildup in an optical label reader',
  setup:'An optical reader uses a pulsed light source on a small backing plate. Treat the plate as a single thermal mass with heat capacity 18 J/K. During each test the ambient temperature and the conductance from plate to ambient are constant. Ignore other heat paths.',
  compare:'What does a single cooling curve tell you about the next exposure in a long sequence?',
  reason:'For a given mount, the cooling curve tells you what fraction of the last temperature rise survives a pause. The new mount has its own 20 s time constant. After 14 s it retains exp(−14/20), nearly half the previous peak. That residual warmth raises later peaks above the first.',
  recall:{
    kind:'number',
    prompt:'The source switches off. The plate is initially 18 K above ambient and is 6 K above ambient after 27 s. Assuming no residual heat input, estimate the plate’s thermal conductance to ambient.',
    label:'Thermal conductance', unit:'W/K', value:0.7324081924454064, abs:0.0005,
    slips:[
      {value:0.6666666666666666, feedback:'This treats 27 s as one time constant. The observed decay fraction differs from 1/e.'},
      {value:0.4444444444444444, feedback:'This divides the mean heat loss rate by the initial excess. The temperature driving heat loss falls throughout the interval.'},
    ],
    hint:'Work with the excess temperature. A fixed conductance removes a constant fraction of that excess per unit time in the differential model.',
    solution:[
      {text:'The energy balance gives exponential decay of the excess θ with conductance G.', math:'\\frac{\\theta(27)}{\\theta(0)}=e^{-27G/18}=\\frac13'},
      {text:'Take natural logarithms and solve for G.', math:'G=\\frac{18}{27}\\ln 3=0.7324\\ \\mathrm{W/K}'},
    ],
    check:'Another 27 s without input would reduce the excess from 6 K to 2 K. This prediction depends on the same airflow and thermal contact.',
  },
  apply:{
    kind:'number',
    prompt:'With a new mount the conductance is 0.90 W/K. Each cycle deposits 18 W in the plate for 6 s, followed by 14 s with no input. What is the peak rise above ambient after many identical cycles? Include heat loss during each pulse.',
    label:'Periodic peak rise', unit:'ΔK', value:8.20039075452937, abs:0.003,
    slips:[
      {value:5.183635586365643, feedback:'This is the first pulse from ambient. The next pulse begins with residual warmth.'},
      {value:6, feedback:'The duty-averaged heat rate fixes the mean temperature. The peak occurs just as the source switches off.'},
    ],
    hint:'Start immediately after a pulse. Cool for 14 s and then heat for 6 s toward the powered equilibrium. At periodic operation the next peak equals the starting peak.',
    solution:[
      {text:'The time constant is 20 s and continuous operation would give a 20 K rise. A peak p falls to p exp(−14/20) before the next pulse.', math:'\\tau=18/0.90=20\\ \\mathrm s'},
      {text:'The next six seconds move the temperature toward the powered equilibrium. Set that final rise equal to p.', math:'p=20(1-e^{-6/20})+p e^{-(14+6)/20}'},
      {text:'Solve for the repeated peak.', math:'p=\\frac{20(1-e^{-0.3})}{1-e^{-1}}\\approx8.2004\\ \\mathrm K'},
    ],
    check:'Mean heat input is 5.4 W, giving a 6 K mean rise. The peak must be higher than that mean and lower than the 20 K continuously powered limit.',
  },
} satisfies Pair
