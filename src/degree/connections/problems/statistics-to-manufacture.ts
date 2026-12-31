import drawings from '../../figures/connections/statistics-to-manufacture'
import type {Pair} from '../types'

export default {
  drawings,
  from:'statistics', before:'06', to:'manufacture', after:'12',
  title:'Sampling ceramic spacers from kiln trays',
  setup:'Each spacer’s thickness deviation is the sum of a tray effect and an individual effect. Both have zero baseline mean. The tray effect has standard deviation 6 μm and is shared by every spacer on a tray. Individual effects have standard deviation 8 μm. Effects on different trays are independent. All individual effects are independent of one another and of the tray effects.',
  compare:'Why can two plans with the same sample size give different control limits?',
  reason:'All 16 readings on one tray share its full 6 μm tray variation. Sampling 16 independent trays reduces that contribution to 1.5 μm in the mean. That lowers the upper signal threshold from about 18.97 to 7.50 μm, so only the second plan flags +14 μm.',
  recall:{
    kind:'number',
    prompt:'Four spacers are sampled from one randomly chosen tray. Across repeated samples from new trays, what is the standard deviation of the four-spacer mean?',
    label:'Standard deviation of mean', unit:'μm', value:7.211102550927978, abs:0.005,
    slips:[
      {value:5, feedback:'This divides the variance of a single reading, 6² + 8², by four. On one tray only the independent 8 μm component averages down.'},
      {value:4, feedback:'This is the standard error conditional on a fixed tray effect. New trays also shift the mean.'},
    ],
    hint:'Write the tray term separately from the average of the individual effects. How many copies of the same tray effect remain after averaging?',
    solution:[
      {text:'The four tray contributions are identical. Their mean retains the full tray variance. The four individual contributions are independent.', math:'\\mathrm{Var}(\\bar X)=6^2+\\frac{8^2}{4}=52\\ \\mathrm{\\mu m^2}'},
      {text:'Return to the units of the original readings.', math:'\\sigma_{\\bar X}=\\sqrt{52}=7.211\\ \\mathrm{\\mu m}'},
    ],
    check:'Even an arbitrarily large sample from one tray retains a 6 μm standard deviation across trays.',
  },
  apply:{
    kind:'choice',
    prompt:'A chart signals when the sample mean exceeds the baseline mean by more than three standard deviations of that mean. Compare two plans for 16 spacers, all from one tray or one from each of 16 independent trays. Under which plan would an observed mean deviation of +14 μm signal?',
    options:[
      {text:'Only the independent-tray plan signals.', feedback:'Sampling many trays narrows the distribution of the mean, putting +14 μm beyond its upper control limit.'},
      {text:'Only the single-tray plan signals.', feedback:'A shared tray effect widens the single-tray limits. The same mean deviation then spans fewer standard deviations.'},
      {text:'Both sampling plans signal.', feedback:'Both plans would have equally tight limits if there were no tray variation. The common tray component remains in one plan.'},
      {text:'Neither sampling plan signals.', feedback:'The individual standard deviation is too large for this comparison. Sixteen independent trays give a much smaller standard error.'},
    ],
    correct:0,
    hint:'Construct one upper limit per sampling plan. The two plans have identical individual variability but different covariance between readings.',
    solution:[
      {text:'From one tray, the full shared term survives. The observed deviation is below this limit.', math:'U_1=3\\sqrt{6^2+8^2/16}=18.97\\ \\mathrm{\\mu m}'},
      {text:'With independent trays both contributions average down. The same observed mean exceeds this limit.', math:'U_{16}=3\\sqrt{(6^2+8^2)/16}=7.50\\ \\mathrm{\\mu m}'},
    ],
    check:'The observed deviation spans more standard deviations when the sample covers independent trays. A chart signal alone gives no verdict on an individual spacer’s specification.',
  },
} satisfies Pair
