import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: "01", start: 0, pause: 2,
    why: "Timestamp equals occurrence plus latency. The raw current stamp is later, but the two admissible opposite delay endpoints shift it ahead of the displacement event.",
    quantities: [[180-16,164],[170-2,168],[(180-16)-(170-2),-4]],
  },
  {
    week: "02", start: 2, pause: 1,
    why: "Global balance alone permits multiple splits. For pure shear the principal stresses are the shear magnitude, its negative and zero. Their pair differences give the stated equivalent stress.",
    quantities: [[14000*.8/50,224],[224*Math.sqrt(3),387.97938,.001]],
  },
  {
    week: "03", start: 1, pause: 0,
    why: "Equating squared intensities holds stress squared times half-length constant. This applies only while the same infinite-sheet factor is appropriate.",
    quantities: [[Math.sqrt(.01/.005),Math.SQRT2],[2*5*(120/60)**2,40],[60*Math.sqrt(.02*Math.PI),120*Math.sqrt(.005*Math.PI)]],
  },
  {
    week: "04", start: 0, pause: 2,
    why: "The derivative of projected area with extension is the single front length. At fixed force the potential energy change per advance is proportional to the compliance derivative.",
    quantities: [[.01*.001,.00001],[.5*5000**2*4e-6/.01,5000],[5000/2500,2]],
  },
  {
    week: "05", start: 2, pause: 1,
    why: "A straight log–log segment has equal stress ratios on either side of its midpoint. The inverse local log slope gives the signed fractional sensitivity of life to stress.",
    quantities: [[Math.sqrt(400*200),282.84271,.00001],[Math.log(100)/Math.log(.5),-6.64385619]],
  },
  {
    week: "06", start: 1, pause: 0,
    why: "A shared stress offset cancels in every half-range while remaining in every mean. Linear accumulation weights each occurrence by reciprocal life at the correct mean.",
    quantities: [[((20+30)+(60+30))/2-40,30],[(1/20000)/(1/500000),25],[100/20,5]],
  },
  {
    week: "07", start: 2, pause: 1,
    why: "The reciprocal growth rate gives cycles per length. Constant geometry and stress range make it proportional to depth to the minus three-halves, largest at the start.",
    quantities: [[(6/2)**1.5,5.19615,.00001],[3**3,27]],
  },
  {
    week: "08", start: 0, pause: 2,
    why: "A fixed inaccessible subgroup survives any number of identical coverage passes. Among 1000 expected cases the first miss group comprises 100 inaccessible and 45 accessible flaws.",
    quantities: [[.1/(.1+.9*.05),.68965517],[1000*.9*.05,45]],
  },
  {
    week: "09", start: 1, pause: 0,
    why: "The depth integral over the entire area must equal volume. One quarter of the area at four times the average meets that constraint.",
    quantities: [[6/1200,.005],[.04*150,6],[.04*600,24]],
  },
  {
    week: "10", start: 2, pause: 1,
    why: "The independent censoring factors contribute exposure without a hazard event. For nested survival events conditional probability divides the later survival by the earlier one, yielding the exponential over the increment.",
    quantities: [[100+250+400+200+500,1450],[Math.exp(-350*3/1450)/Math.exp(-250*3/1450),.8131,.0001]],
  },
  {
    week: "11", start: 1, pause: 2,
    why: "A constant hazard integrates to a line through the origin, inconsistent with the measured cumulative-hazard ratio. Conditional survival falls as the increment in cumulative hazard grows.",
    quantities: [[1/.25,4],[.6**2-.5**2,.11],[.1**2,.01]],
  },
  {
    week: "12", start: 0, pause: 1,
    why: "With a perfect conditional channel the total loss probability equals that of the shared path. Halving the shared risk preserves the conditional channel model and redistributes probability between complementary branches.",
    quantities: [[.01+.99*0,.01],[.005+.995*.02**2,.005398]],
  },
  {
    week: "13", start: 2, pause: 0,
    why: "One loss branch has no trigger. The other has a trigger and no recovery. Setting recovery given a trigger to one leaves fault probability times the complement of detection probability.",
    quantities: [[100*.01*(1-.95*1),.05],[100*(1-.95),5]],
  },
  {
    week: "14", start: 1, pause: 2,
    why: "Both miss likelihoods are nonzero. Weighting the larger history sevenfold produces equal unnormalized probabilities for a miss, yielding posterior probability one half each.",
    quantities: [[(1-.3)/(1-.9),7],[.7/(.7+7*.1),.5]],
  },
] satisfies Evidence[]
