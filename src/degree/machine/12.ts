import figures from '../figures/machine/12'
import type {Week} from '../types'

export default {
  figures,
  id:'12', title:'Tolerance allocation and robust choices',
  question:'If a production run fits well on average, can an arbitrary replacement part still be installed under the worst allowed conditions?',
  goals:['Write a signed functional dimension from design datums.','Choose an interval or statistical stack and state what it guarantees.','Allocate tolerance where it changes the assembly result most effectively.'],
  needs:['Independent and correlated variation','First derivatives and sensitivity','Geometry of mating parts'],
  workshop:'12-02',
  sections:[
    {title:'Close a loop at the function',steps:[
        {text:'Name the required output first. A gear face clearance may equal a housing depth minus a spacer thickness, a bearing width and a shoulder offset. Move along the assembly from a single reference and write a sign beside each dimension. The equation should remain meaningful when the gap is negative.'},
        {text:'For a linear chain each sensitivity aᵢ is the change in functional output y caused by one unit of input change. A duplicated dimension measured on the same feature can cancel. Two nominally identical parts selected independently must keep separate error variables.',math:String.raw`y=y_0+\sum_i a_i\Delta x_i`},
        {text:'For two-sided bounds with half-width tᵢ and all combinations permitted, choose the sign of each deviation to drive y to one extreme. This gives an exact symmetric interval for the stated linear model.',math:String.raw`t_y=\sum_i|a_i|t_i,\qquad y\in[y_0-t_y,y_0+t_y]`},
        {text:'For unilateral dimensions compute minima and maxima directly. A shifted process mean can matter more than a small change in width. Include operating temperature, wear and assembly deformation on the correct side of the loop.'},
      ]},
    {title:'Decide whether a population model is appropriate',steps:[
        {text:'With independent centered process errors of known standard deviations, add variances multiplied by squared sensitivities. Correlation adds cross terms. The sign of each sensitivity matters in those terms.',math:String.raw`\sigma_y^2=\sum_i a_i^2\sigma_i^2+2\sum_{i<j}a_i a_j\operatorname{Cov}(x_i,x_j)`},
        {text:'A drawing tolerance alone supplies no measured standard deviation. Converting a half-width to three standard deviations is an additional process assumption. Even an accurate spread estimate needs a distribution and mean to predict a fraction of nonconforming parts.'},
        {text:'For a nonlinear relation such as spring rate, derivatives give a local approximation. Compare its prediction with direct calculations at relevant extremes. A unilateral contact, a stop or a switch of load path can invalidate a single linearization.'},
      ]},
    {title:'Spend precision where it buys functional margin',steps:[
        {text:'Tightening a bounded input by Δtᵢ reduces the worst-case assembly half-width by |aᵢ|Δtᵢ. For a statistical objective the effect depends instead on the reduction in variance and any shared error sources. Rank proposed process changes against the stated requirement and their actual cost.'},
        {text:'Changing the nominal dimension shifts both output limits without changing their separation. A shim chosen after measurement can center an individual assembly but introduces selection, stocking and service requirements. State whether parts must interchange freely.'},
        {text:'An inspection result with its own bounded error is another interval. A reading close to the limit may be inconclusive. Decide in advance how to handle the uncertain zone and specify a more precise follow-up when justified.'},
      ]},
  ],
  worked:[
    {title:'Center a gap before tightening tolerances',prompt:'An assembly gap must stay between 0.10 and 0.40 mm. Its nominal value is 0.30 mm with independent bounded contributions of ±0.06, ±0.04 and ±0.03 mm at unit sensitivity. Can a nominal adjustment alone meet the specification?',
      steps:[
        {text:'The maximum stack half-width is 0.13 mm. Present bounds are 0.17 to 0.43 mm. Only the high end fails.'},
        {text:'To hold the entire interval, nominal gap must be at least 0.10 + 0.13 = 0.23 mm and at most 0.40 − 0.13 = 0.27 mm. Choosing 0.25 mm centers it with a 0.05 mm reduction.'},
        {text:'The resulting bounds are 0.12 to 0.38 mm. Both sides have 0.02 mm reserve.'},
      ],check:'The 0.26 mm stack width is narrower than the 0.30 mm permitted range. If it were wider, no simple shift could solve the problem.'},
    {title:'Test a statistical claim',prompt:'Two independent spacer thicknesses are subtracted from a housing depth. Their standard deviations are 0.012 and 0.016 mm. Depth standard deviation is 0.015 mm and depth is independent of both spacers. Find gap standard deviation and the effect of a fixed +0.04 mm depth bias.',
      steps:[
        {text:'Add the squared standard deviations. The signs on the two subtracted terms disappear on squaring.'},
        {text:'Variance is 0.012² + 0.016² + 0.015² = 0.000625 mm². The gap standard deviation is 0.025 mm.'},
        {text:'A constant positive depth shift increases the mean gap by 0.04 mm and leaves the spread unchanged.'},
      ],check:'The bias is 1.6 times the calculated standard deviation. Reporting spread alone could miss a significant change in the rejection rate.'},
    {
      title:"Do the spacer bins cover every measured pocket?",
      prompt:"A cartridge needs axial gap g = pocket depth minus spacer thickness between 0.170 and 0.230 mm inclusive. Pocket readings range continuously from 8.200 to 8.300 mm with error bounded by ±0.005 mm. Spacers come in nominal thicknesses 8.000, 8.050 and 8.100 mm, each within ±0.005 mm. Any combination of errors within these bounds is possible. Can a technician always choose a guaranteed fit from the reading alone?",
      steps:[
        {text:"Let y be the indicated depth and s the nominal spacer size. Both unknown errors can close the gap together or open it together.",math:"g\\in[y-s-0.010,\\ y-s+0.010]\\ \\mathrm{mm}"},
        {text:"To contain the entire interval inside the drawing limits, each bin can cover only a 0.040 mm range of readings.",math:"0.180\\le y-s\\le0.220,\\qquad s+0.180\\le y\\le s+0.220"},
        {text:"The 0.050 mm pitch leaves gaps. At y = 8.225 mm the first two spacers give possible gaps of 0.215 to 0.235 mm and 0.165 to 0.185 mm. Both intervals cross a limit. A thicker spacer only reduces the gap further."},
        {text:"Keep both endpoint sizes. To leave no gaps, adjacent sizes must differ by at most 0.040 mm. Spanning 0.100 mm therefore takes at least three spacings, or four sizes. Equal spacing works.",math:"N=1+\\left\\lceil\\frac{0.100}{0.040}\\right\\rceil=4"},
      ],
      check:"Check the midpoint between adjacent bins. With four evenly spaced sizes the largest nominal gap error is 0.01667 mm. Adding 0.010 mm of uncertainty still leaves the total below 0.030 mm.",
    },
  ],
  practice:[
    {kind:'number',label:'Assembly half-width',unit:'mm',value:0.105,abs:0.0005,slips:[
        {value:0.08,feedback:'The sensitivity to B has magnitude two. A single B deviation appears twice.'},
      ],prompt:'A functional offset is y = A − 2B + C. The same feature B enters twice. Allowed half-widths of A, B and C are 0.030, 0.025 and 0.025 mm. Find the worst-case half-width.',hint:'Compute the contribution of one maximum error in B to the final offset.',
      solution:[
        {text:'To maximize the offset, increase A and C while decreasing B.'},
        {text:'The resulting deviation is 0.030 + 2(0.025) + 0.025 = 0.105 mm.'},
      ],check:'Taking the opposite corners gives −0.105 mm, so the full width is 0.210 mm.'},
    {kind:'number',label:'Gap standard deviation',unit:'μm',value:13,abs:0.02,slips:[
        {value:17,feedback:'The sum would describe a bound if these were independent half-width limits. Here they describe process spreads.'},
      ],prompt:'A gap equals depth minus a spacer. Measured standard deviations are 5 and 12 μm with independent errors. Find gap standard deviation.',hint:'Subtracting dimensions does not make their independent variances subtract.',
      solution:[
        {text:'Gap variance is 5² + 12² = 169 μm².'},
        {text:'Its square root is 13 μm.'},
      ],check:'The result exceeds each separate spread and is less than their arithmetic sum.'},
    {kind:'choice',correct:0,options:[
        {text:'Evidence for centering, distributions, spread and dependence.',feedback:'These ingredients determine whether the statistical yield calculation applies.'},
        {text:'Material grades and finish names for the parts.',feedback:'A material name cannot establish process spread or dependence.'},
        {text:'No more evidence if each drawing tolerance is symmetric.',feedback:'A process can drift or be asymmetric within symmetric limits.'},
      ],prompt:'A supplier reports only drawing limits. An analysis treats each half-width as three standard deviations of an independent normal distribution and promises a yield. What evidence is missing?',hint:'Separate conditions imposed on a part from observations of a process.',
      solution:[
        {text:'Limits define acceptable dimensions. They can support a bounded calculation if conforming parts are guaranteed.'},
        {text:'Yield requires a model of how often combinations occur, including shifts and shared causes.'},
      ],check:'Measurements over batches and time can reveal clustering that a single pooled sample hides.'},
    {kind:'number',label:'Maximum spacer half-width',unit:'mm',value:0.035,abs:0,context:'length limit',slips:[
        {value:0.07,feedback:'This is the remaining contribution at the gap. The spacer change has twice that effect.'},
      ],prompt:'A gap must lie in 0.18 to 0.42 mm and is centered at 0.30 mm. Other contributors use 0.050 mm of worst-case half-width. A chosen spacer dimension has sensitivity −2. Find the largest allowable half-width on that dimension.',hint:'Divide the remaining assembly variation by the magnitude of the spacer sensitivity.',
      solution:[
        {text:'The gap permits 0.120 mm to either side. Subtracting the other contributions leaves 0.070 mm.'},
        {text:'The spacer half-width may reach 0.070/2 = 0.035 mm.'},
      ],check:'At the bound, 0.050 + 2(0.035) = 0.120 mm, reaching both output limits.'},
  ],
  assignment:{title:'Allocate precision to a serviceable cartridge',brief:'A cartridge needs an operating axial gap from 0.15 to 0.35 mm after any permitted replacement. At assembly the nominal gap is 0.28 mm. Three unit-sensitivity dimensions have independent bounds ±0.060, ±0.035 and ±0.025 mm. Operating growth closes the gap by 0.010 to 0.050 mm. Option A halves the first half-width for two cost points, B reduces the second to 0.010 mm for one point and C reduces the third to 0.005 mm for two points. Options may be combined. Nominal geometry stays fixed.',
    deliverables:['Calculate the cold and operating gap intervals and the assembly half-width allowed after accounting for operating growth.','Choose the least-cost option set satisfying arbitrary interchangeability. Show why cheaper combinations fail.','A production check reads an assembled cold gap with bounded error ±0.008 mm. Determine which readings guarantee the operating limits and explain why a check on one cartridge does not cover later replacements.'],
    review:[
        {text:'Growth is centered at 0.030 mm with a ±0.020 mm range. Operating gap is centered at 0.25 mm. The cold dimensional half-width is 0.060 + 0.035 + 0.025 = 0.120 mm, giving 0.160 to 0.400 mm. Subtract the greatest closure from the smallest cold gap and the least closure from the largest. Operating bounds are 0.110 to 0.390 mm. The dimensional budget is 0.080 mm.'},
        {text:'At least 0.040 mm must be removed from the dimensional stack. No individual option removes enough. A and B remove 0.055 mm, while B and C remove 0.045 mm. Both cost three points and meet the requirement. At two points or less the available packages are A, B or C alone, or no change. Their largest reduction is only 0.030 mm.'},
        {text:'The true cold gap must be at least 0.200 and at most 0.360 mm to survive every allowed growth. A reading from 0.208 to 0.352 mm places the entire measurement interval inside those bounds.'},
        {text:'The two least-cost packages reserve 0.015 and 0.005 mm respectively at either operating limit. A post-assembly reading describes only the installed parts. Interchangeability needs control of the replacement dimensions too.'},
      ]},
  readings:[
    {title:'University of Washington, tolerance stack analysis methods',url:'https://faculty.washington.edu/fscholz/DATAFILES/Rtolerancing/TOLSTACK.pdf',lookFor:'Compare arithmetic tolerance accumulation with statistical propagation.'},
    {title:'MIT 2.875, variation in mechanical assembly',url:'https://ocw.mit.edu/courses/2-875-mechanical-assembly-and-its-role-in-product-development-fall-2004/290ff5175c9d657c882a3be78ed8453d_cls9_assy_var04b.pdf',lookFor:'Connect process variation to the functional feature in a mechanical assembly.'},
    {title:'NIST Technical Note 1297, combined standard uncertainty',url:'https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-5-combined-standard-uncertainty',lookFor:'Check the sensitivity and covariance terms of the linear model.'},
  ],
} satisfies Week
