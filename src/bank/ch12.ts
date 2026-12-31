import {withChecks} from './checks/attach'
import variations from './checks/variations12'
import reviews from './checks/reviews12'
import checks from './checks/ch12'

import { fitLimits } from '../rigs/physics'
import { book, twoApplications, examRetake, calc, fmt, many, match, one, order, plot, table, vector } from './author'
import type { Chapter, Family } from './author'

const fitsRef='https://www.tce.edu/sites/default/files/PDF/Mech-Assembly-Engineering.pdf#page=24'
const stackRef='https://faculty.washington.edu/fscholz/DATAFILES/Rtolerancing/TOLSTACK.pdf#page=7'
const thermal='https://openstax.org/books/university-physics-volume-2/pages/1-3-thermal-expansion'
const uncertainty='https://physics.nist.gov/cuu/Uncertainty/combination.html'
const biasRef='https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc58.htm'
const printer='https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135'
const cutter='https://web.mae.ufl.edu/designlab/Advanced%20Manufacturing/Helical_Machining_Guidebook.pdf#page=18'
const verification='https://www.grc.nasa.gov/www/wind/valid/tutorial/overview.html'
const fitRule='Clearance is the full opening minus the full mating size. A negative result means geometric interference before deformation. Each stated limit can occur together with either limit of its mate. Use straight, aligned parts at 20 °C unless specified.'
const microns={rel:0,abs:.05}
const toHalfMicron={rel:0,abs:.0005}

// The inspection card displays millimeters to three decimal places. Take
// the difference in the instrument's original whole micrometers so that
// coincident readings are exactly zero, including at a millimeter boundary.
export function diameterCard(bore:number,pin:number){
  if(![bore,pin].every(n=>Number.isSafeInteger(n)&&n>0))throw RangeError('Expected positive whole micrometers.')
  return {opening:(bore/1000).toFixed(3),pin:(pin/1000).toFixed(3),clearance:bore-pin}
}

// Keep the original three-record sequence available at every historical
// seed. Live review always uses the issued snapshot, including its feedback.
export const clearanceV1:Family=({pick})=>{
  const bore=pick(20000,25000,30000),x=pick(15,25,35)
  const reading=diameterCard(bore,bore+x)
  return calc(
    `A bore measures ${reading.opening} mm and a pin measures ${reading.pin} mm. Give their signed diametral clearance in micrometers.`,
    'μm',reading.clearance,[
      [x,'The pin is larger than the hole. Use the convention opening minus pin.','sign'],
      [-x/2,'The question asks for the diameter difference. Halving gives the radial interference.','radius'],
      [-x/1000,'The drawing values use millimeters. One millimeter contains a thousand micrometers.','prefix']],
    'Compare the outside diameter with the space available in the bore.',
    'Subtract the pin diameter from the bore diameter, then multiply by 1000.',
    `The opening is ${x/1000} mm smaller than the pin. The signed diametral clearance is −${x} μm.`,
    {label:'Clearance',...microns})
}

const fits=book(fitsRef,fitRule,{
  diagnostic:context=>{
    const sample=context.pick(0,0,0,1,2,0)
    if(!sample)return clearanceV1(context)
    const {opening,pin,clearance}=sample===1?diameterCard(42031,42000):diameterCard(37020,36973)
    return calc(
      `A bore measures ${opening} mm and a pin measures ${pin} mm. Give their signed diametral clearance in micrometers.`,
      'μm',clearance,[
        [-clearance,'The bore is larger than the pin. Which diameter provides the available space?','sign'],
        [clearance/2,'That is the radial gap on either side of a centered pin. Report the full difference in diameters.','radius'],
        [clearance/1000,'The difference on the inspection card is in millimeters. Each millimeter contains one thousand micrometers.','prefix']],
      'Read the last three decimal places on the two diameters. Watch for a change in the whole millimeters.',
      'Subtract the pin diameter from the bore diameter. Convert that difference into micrometers.',
      `The opening exceeds the pin by ${opening} − ${pin} = ${clearance/1000} mm. The signed diametral clearance is +${clearance} μm.`,
      {label:'Clearance',version:2,setup:'primary',...microns})
  },
  concept:({b})=>match(
    `Sort three proposed ${b?'shaft and bushing':'lug and slot'} pairs by their complete clearance intervals.`,
    [[`${b?10:15} to 40 μm`,'Always clear'],[`−${b?20:15} to +25 μm`,'Depends on the pair'],['−35 to −5 μm','Always interfere']],
    'An interval crossing zero includes both a sliding and an interfering pair.',
    'Locate zero relative to each interval.',
    'A strictly positive lower bound gives clearance throughout. A strictly negative upper bound means even the loosest pair interferes.',
    'The all-positive interval stays open. The interval crossing zero admits both possibilities. The all-negative interval always places material inside the mating profile.'),
  apply:({pick})=>{
    const width=pick(30,40,25), gap=pick(.08,.12,.09), tx=pick(.03,.05,.02), ty=pick(.07,.09,.08)
    const {min,max}=fitLimits(width/1000,tx/1000,(width-gap)/1000,ty/1000,20)
    // The drawing gives both widths and both deviations in whole
    // micrometers. Remove cancellation noise from the SI calculation.
    const least=Math.round(min*1e6),most=Math.round(max*1e6)
    return vector(
      `A slot is ${width.toFixed(2)} ± ${tx} mm. Its tongue is ${(width-gap).toFixed(2)} ± ${ty} mm. Find the tightest and loosest signed clearances in micrometers.`,
      [['Tightest','μm',least,microns],['Loosest','μm',most,microns]],[
        [[1000*(gap+tx-ty),1000*(gap-tx+ty)],'Pair the smallest opening with the largest tongue. The two limiting errors can act in opposite directions.','extremes'],
        [[gap*1000,gap*1000],'Both readings here use nominal geometry. Test what happens when the allowed deviations line up.','nominal'],
        [[most,least],'The lowest signed clearance belongs in the tightest field.','reference']],
      'Choose one pair that takes up as much space as possible, then reverse both size choices.',
      `Nominal gap is ${1000*gap} μm. Each end moves away from that value by ${fmt(1000*(tx+ty))} μm.`,
      `The smallest slot with the widest tongue gives ${fmt(min*1e6)} μm. The opposite combination gives ${fmt(max*1e6)} μm. Some allowed pairs can bind.`,
      {source:stackRef})
  },
  debug:({pick})=>{
    const d=pick(12,16,20), limit=pick(.025,.04,.05)
    return calc(
      `A drawing gives ${d.toFixed(3)} mm with a lower deviation of zero and an upper deviation of +${limit} mm. A spreadsheet models this as ±${limit} mm around ${d.toFixed(3)}. What midpoint, in mm, preserves the original limits when a symmetric tolerance is used?`,
      'mm',d+limit/2,[
        [d,'This is the lower end of the permitted interval. Symmetric variation around it would allow undersize parts.','reference'],
        [d+limit,'This is the upper limit. Center the interval between both ends.','extremes']],
      'Write the smallest and largest permitted dimensions as two absolute values.',
      'The midpoint is half their sum. A centered ± bound then covers half their difference.',
      `The allowed interval is ${d} to ${fmt(d+limit,8)} mm. Its midpoint is ${fmt(d+limit/2,8)} mm with a half-width of ${fmt(limit/2)} mm.`,
      {purpose:'interpretation',label:'Midpoint',min:0,abs:.00005,rel:0})
  },
  exit:({pick})=>{
    const S=pick(20,25,30), ts=pick(.02,.03,.01), td=pick(.05,.05,.035), required=pick(.06,.04,.08)
    const nominal=S-ts-td-required
    return calc(
      `The slot is ${S} ± ${ts} mm. A printed tongue can run ±${td} mm from its nominal width. Choose the largest nominal tongue width that leaves at least ${required} mm clearance for every allowed pair.`,
      'mm',nominal,[
        [S-required,'This reserves the functional gap but leaves no room for variation of either part.','nominal'],
        [S-required-ts,'A tongue at the upper end of its range is wider than the nominal value. Reserve that increase too.','extremes'],
        [nominal+2*ts,'Use the smaller of the two opening limits to protect the tight pair.','sign']],
      'Start with the narrowest allowed slot and leave the required space unused.',
      'The maximum tongue width must fit in that remainder. Subtract its positive deviation to get the nominal size.',
      `The slot can shrink to ${fmt(S-ts)} mm. The tongue must stay at or below ${fmt(S-ts-required)} mm. Its nominal width can be at most ${fmt(nominal)} mm.`,
      {label:'Maximum nominal',min:0,source:stackRef,...toHalfMicron})
  },
  transfer:twoApplications(({pick})=>{
    const S=pick(40,50,60), D=S-.1,T=pick(70,60,55), alpha=75
    const {nominal,opening,width}=fitLimits(S/1000,0,D/1000,0,T,alpha*1e-6)
    const gap=nominal*1e6
    return calc(
      `At 20 °C a ${S} mm frame opening surrounds a ${D.toFixed(2)} mm guide. The frame expands by 23 μm/(m·K), the guide by 75 μm/(m·K). Find signed clearance in micrometers when both reach ${T} °C.`,
      'μm',gap,[
        [100,'Both parts warm by the same amount but their lengths and expansion rates differ.','thermal'],
        [100-(T-20)*D*alpha/1000,'The opening expands with the surrounding material. Include the frame contribution.','boundary'],
        [100+(T-20)*(S*23+D*alpha)/1000,'A wider opening adds clearance. A wider guide consumes clearance.','sign'],
        [100+T*(S*23-D*alpha)/1000,'The drawing dimensions apply at 20 °C. Use the rise from that condition for each part.','reference']],
      'Treat the opening as though it were filled by a plug of frame material while the frame expands.',
      'Calculate each final width as original width times (1 + αΔT), then subtract guide from opening. Keep extra digits.',
      `The frame opens to ${fmt(opening*1000,9)} mm. The guide grows to ${fmt(width*1000,9)} mm. Their difference is ${fmt(gap,7)} μm, a small interference in this free-expansion model.`,
      {label:'Hot clearance',source:thermal,...microns,assumptions:fitRule+' Both parts expand freely and uniformly with constant coefficients. Ignore contact forces and thermal gradients.'})
  }, ({pick})=>{
    const D1=pick(12,20,16), extra=pick(.04,.06,.08), offset=pick(.06,.1,.08), D2=D1+extra
    const maximum=(D1+D2)/2-offset
    return calc(
      `A straight pin must pass through two plates with parallel round bores of ${D1.toFixed(3)} and ${D2.toFixed(3)} mm. Their axes are offset by ${offset} mm. The pin axis can shift sideways but must stay parallel to both bores. What is the largest pin diameter that fits?`,
      'mm',maximum,[
        [D1,'A pin filling the smaller bore cannot shift sideways. Compare the offset with the remaining radial room in the larger bore.','alignment'],
        [D1-2*offset,'This centers the pin in the larger bore. Sharing the offset across both bores permits a larger pin.','constraint'],
        [D1-offset,'That would fit two equal bores. The larger bore gives extra room to share the offset.','geometry']],
      'Look down the pin axis. The pin center must lie inside two allowable disks, one for each bore.',
      'With pin diameter d, the allowed center offsets are (D₁ − d)/2 and (D₂ − d)/2. Their sum must reach the distance between the bore centers.',
      `At the largest diameter the two allowed center offsets add to ${offset} mm. Solving gives d = (${D1} + ${fmt(D2,6)})/2 − ${offset} = ${fmt(maximum,6)} mm. This leaves ${fmt((D1-maximum)/2)} mm of radial room in the smaller bore and ${fmt((D2-maximum)/2)} mm in the larger.`,
      {label:'Pin diameter',min:0,...toHalfMicron,assumptions:'Rigid circular profiles in a common transverse view. Plates stay fixed, the pin can translate, and tangency counts as a geometric fit. No chamfers, tilt or deformation.'})
  }),
  test1:({b,pick})=>{
    if(pick(false,true)) {
      const increment=pick(5,10,15)
      if(b)return one(
        'A drawing uses one basic diameter for the bore and shaft. The inspection card lists diameter deviations. Which clearance statement follows from the full limits?',
        'Zero clearance occurs at the tightest pair. No pair has negative clearance.',
        [['Every pair has strictly positive clearance.','Compare the smallest bore deviation with the largest shaft deviation. Their equality matters for a strict guarantee.','extremes'],
         ['Some permissible shaft sizes exceed the smallest bore.','A shaft larger than that bore would require a deviation above the listed upper limit.','sign'],
         ['The unknown basic diameter prevents comparing the limits.','Both deviations refer to the same basic size, which cancels in their difference.','reference']],
        'Inspect the largest shaft at the smallest bore first.',
        'Subtract the shaft deviation from the bore deviation at both clearance extremes. Check whether either difference is negative.',
        `Minimum clearance is 45 − 45 = 0 μm and maximum clearance is 70 − ${45-increment} = ${25+increment} μm. Contact at the limit is possible even though interference is excluded by these dimensions.`,
        {purpose:'interpretation',figure:table(['Part','Lower (μm)','Upper (μm)'],[['Bore',45,70],['Shaft',45-increment,45]],'Deviation limits relative to a shared basic diameter.')})
      const lower=65+increment, upper=lower+10
      return one(
        `A bore ranges from 20.015 to 20.065 mm. A matching shaft ranges from ${(20+lower/1000).toFixed(3)} to ${(20+upper/1000).toFixed(3)} mm. What follows from the size limits alone before deformation?`,
        'Every permitted pair has interference.',
        [['Some combinations have positive clearance.','Try the widest bore and smallest shaft. Even that combination must have a gap for any positive clearance to be possible.','extremes'],
         ['Every permitted pair has positive clearance.','The larger dimension is on the shaft. Check the order of the subtraction for a signed clearance.','sign'],
         ['Only the tightest combination has interference.','Test the loosest combination too. Compare the smallest shaft with the largest bore.','extremes']],
        'Find the most favorable dimensions for a loose fit.',
        'Maximum clearance equals largest bore minus smallest shaft. Compare that result with zero.',
        `Even the largest bore is ${increment} μm smaller than the smallest shaft. The clearance range is ${15-upper} to ${65-lower} μm. Both ends are negative.`,
        {purpose:'interpretation'})
    }
    const shift=pick(0,5,10), A=20+shift, B=30+shift
    if (b) return one(
      'The inspection card gives diameter deviations from one shared basic size. Which conclusion holds for every permissible combination?',
      'Every permitted pair clears.',[
        ['Some pairs clear and others interfere.','The largest shaft and smallest hole make the tightest pair. Compare their deviations directly.','extremes'],
        ['Every permitted pair interferes.','The hole has the larger positive deviation. Check the subtraction order for clearance.','sign'],
        ['The basic diameter is needed before the fit can be classified.','Both dimensions include the same basic diameter. Write both in full and subtract.','reference']],
      'Identify the smallest hole and largest shaft.',
      'Express each diameter as the shared basic size plus the tabulated deviation.',
      `The tightest clearance is 45 − ${B} = ${45-B} μm and the loosest is 70 − ${A} = ${70-A} μm. Even the tightest permitted fit has positive clearance before deformation.`,
      {purpose:'interpretation',figure:table(['Part','Lower (μm)','Upper (μm)'],[['Hole',45,70],['Shaft',A,B]],'Both rows use the same diameter reference.')})
    return one(
      `A hole ranges from 20.015 to 20.065 mm. A shaft ranges from ${(20+A/1000).toFixed(3)} to ${(20+B/1000).toFixed(3)} mm. Which conclusion holds before deformation?`,
      'Some pairs clear and others interfere.',[
        ['Every permitted pair clears.','The widest shaft exceeds the smallest opening. Check that combination first.','extremes'],
        ['Every permitted pair interferes.','The largest opening leaves room around the smallest shaft.','extremes'],
        ['The assembly can only touch at one limiting pair.','The negative extreme extends past zero into interference.','sign']],
      'Compare extreme mating sizes on opposite ends of the two intervals.',
      `Compute the two differences 15 − ${B} and 65 − ${A} in micrometers.`,
      `The full interval runs from ${15-B} to +${65-A} μm. Zero lies inside, so these size limits alone cannot guarantee a sliding fit.`,
      {purpose:'interpretation'})
  },
  test2:({b,pick})=>{
    const rate=b?3:2, start=pick(90,120,150), stop=20+start/rate
    return calc(
      b?'At what temperature would the guide first touch the frame if the simulated clearance trend remains linear?':
        `At 20 °C a slide has ${start} μm total clearance. It loses 2 μm for each kelvin of warming. At what temperature does it first touch?`,
      '°C',stop,[
        [stop-20,'That is the required temperature rise. Give the actual temperature at contact.','reference'],
        [20+start*rate,'Clearance divided by clearance lost per kelvin gives the temperature rise.','inversion']],
      'Locate zero clearance on the temperature axis.',
      'Divide the starting clearance by its loss per kelvin. Add the resulting temperature rise to the initial temperature.',
      `The gap closes at ${rate} μm/K. A ${start/rate} K rise consumes ${start} μm, so contact begins at ${stop} °C.`,
      {label:'Contact temperature',min:-273.15,source:thermal,...(b?{figure:plot('Temperature (°C)','Clearance (μm)',[[20,start],[30,start-30],[40,start-60]],'Free expansion before contact.')}:{})})
  },
  mixed:({pick})=>{
    const gap=pick(80,120,140), offset=pick(25,40,45)
    return calc(
      `A round shaft has ${gap} μm diametral clearance. Its center is displaced ${offset} μm from the bore center. Find the smallest remaining radial gap.`,
      'μm',gap/2-offset,[
        [gap-offset,'With coincident centers the diametral clearance is shared between opposite sides. Start from the radial gap.','radius'],
        [gap/2+offset,'That is the gap on the far side. The offset closes the near side.','sign'],
        [gap/2,'That would be the uniform gap before the shaft moved off center.','reference']],
      'Look along the line through the two centers.',
      'The centered radial gap is half the diametral clearance. The offset consumes part of it on the near side.',
      `At the center position each side has ${gap/2} μm. Moving ${offset} μm toward one side leaves ${gap/2-offset} μm there.`,
      {label:'Nearest gap',...microns,assumptions:'Circular profiles with parallel axes at the stated offset. No elastic deformation or form error.'})
  },
  exam:({pick})=>{
    const C=pick(100,120,90), a=pick(12,8,10), b=pick(6,10,8)
    return calc(
      `A bare bore and pin have ${C} μm diametral clearance. A uniform layer ${a} μm thick coats the bore surface. Another ${b} μm layer coats the pin. Find the final diametral clearance.`,
      'μm',C-2*(a+b),[
        [C-a-b,'Each radial layer appears on both sides of its diameter.','radius'],
        [C-2*a+2*b,'Coating the pin makes its outside larger. That also reduces clearance.','sign'],
        [C-2*a,'The pin coating also occupies part of the original gap.','boundary']],
      'Take a diametral section and count the new layers crossed by a line through the center.',
      'The bore loses twice its coating thickness in diameter. The pin gains twice its coating thickness.',
      `The opening shrinks by ${2*a} μm and the pin grows by ${2*b} μm. Clearance becomes ${C} − ${2*a} − ${2*b} = ${C-2*(a+b)} μm.`,
      {label:'Finished clearance',...microns})
  },
})


const dimensions=book(stackRef,'Treat ± dimensions as hard bounds, each capable of reaching either end with the others. Use a single axis and one reference temperature. An inspection reading applies to the specific assembly measured.',{
  diagnostic:({pick})=>{
    const d=pick(12,16,20), t=pick(.04,.03,.05)
    return calc(
      `A spacer is marked ${d.toFixed(2)} ± ${t} mm. How wide is the full allowed interval in micrometers?`,
      'μm',2000*t,[
        [1000*t,'The printed ± value describes the distance from nominal to one end. The interval extends to both sides.','range'],
        [2*t,'That is the full width in millimeters. Convert to micrometers.','prefix']],
      'Mark both the lower and upper limits on a line.',
      'Subtract the lower limit from the upper limit. The nominal size cancels.',
      `The limits are ${fmt(d-t)} and ${fmt(d+t)} mm. The distance between them is ${fmt(2*t)} mm = ${fmt(2000*t)} μm.`,
      {min:0,label:'Interval width',...microns})
  },
  concept:twoApplications(({b})=>one(
    `A ${b?'rail':'spacer'} drawing defines the free gap as G = frame width − left pad − right pad − slide width. Which combination gives the smallest gap?`,
    'Narrow frame, both pads thick, wide slide',
    [['All four dimensions at their lower limits','Thinner pads and a narrower slide release space even though the frame shrinks.','extremes'],
     ['All four dimensions at their upper limits','A larger frame gives back some space. Choose the frame limit that consumes it.','extremes'],
     ['Wide frame, thin pads, narrow slide','This maximizes the free space. Reverse the size choices for the tight case.','sign']],
    'Grow one component at a time and ask which way the free space moves.',
    'The frame adds to the gap. Every subtracted width consumes it.',
    'The worst tight stack joins the smallest frame to the thickest pads and widest slide. Each deviation then drives the gap in the same direction.'), ()=>one(
    'A stack of three spacers fills a fixed opening. All three thickness tolerances are hard independent bounds. Which arrangement produces the largest empty gap?',
    'All three at minimum thickness.',
    [['One thin, one thick and one nominal.','Opposite deviations can cancel. The largest gap requires the smallest total spacer thickness.','cancellation'],
     ['All three at maximum thickness.','Thicker parts occupy more of the opening. Check the sign of each term in the gap.','sign'],
     ['All three nominal because thickness errors average out.','A worst-case bound includes simultaneous deviations in one direction.','worst-case']],
    'Write the opening as occupied length plus empty gap.',
    'Increasing any spacer thickness decreases the empty gap by that same amount.',
    'The opening is fixed. Choosing the smallest permitted value for each spacer minimizes occupied length and maximizes the free gap.')),
  apply:({pick})=>{
    const n=pick(3,4,5), d=pick(7,6,4), limit=pick(.015,.02,.01), frame=n*d+.3
    const worst=.3-.04-n*limit
    return calc(
      `A ${fmt(frame)} ± 0.04 mm pocket contains ${n} spacers in series. Each is ${d.toFixed(3)} ± ${limit} mm. Find the smallest possible endplay.`,
      'mm',worst,[
        [.3-.04-limit,'Every spacer can be thick in the same build. Count the bound once per spacer.','multiplicity'],
        [.3-.04+limit*n,'Thicker spacers take up more length. They reduce the remaining space.','sign'],
        [.3-Math.hypot(.04,Math.sqrt(n)*limit),'A statistical combination cannot guarantee every allowed pairing. The dimensions here are hard limits.','uncertainty'],
        [.3-.04,'This would fit a nominal spacer stack in the smallest pocket. Opposite deviations can cancel, but every spacer could also be thick at once.','cancellation']],
      'The smallest pocket and all the thick spacers can occur together.',
      'Subtract the sum of the individual half-widths from the nominal endplay.',
      `Nominal endplay is 0.30 mm. The stack can consume 0.04 + ${n} × ${limit} = ${fmt(.04+n*limit)} mm, leaving ${fmt(worst)} mm.`,
      {label:'Minimum endplay',...toHalfMicron})
  },
  debug:({pick})=>{
    const reading=pick(.18,.24,.19), bias=pick(.025,.015,.03), bound=pick(.01,.012,.008)
    const estimate=reading-bias
    return vector(
      `A gap indicator reads ${reading} mm. On a reference it reads ${bias} mm too high. After correcting that bias the remaining error is bounded by ±${bound} mm. Recover the lower and upper possible gap.`,
      [['Lower','mm',estimate-bound,toHalfMicron],['Upper','mm',estimate+bound,toHalfMicron]],[
        [[reading+bias-bound,reading+bias+bound],'The instrument overreads. Move the center downward before applying the residual bound.','bias'],
        [[estimate,estimate],'The bias correction centers the result. It leaves a nonzero residual error bound.','uncertainty'],
        [[reading-bound,reading+bound],'A known overread shifts the whole interval. Apply the correction before reporting limits.','bias']],
      'A positive indication error means the gap is smaller than the pointer suggests.',
      'Subtract the known bias once. Use the residual bound symmetrically around the corrected center.',
      `The corrected estimate is ${fmt(estimate)} mm. With ±${bound} mm residual error, the possible gap spans ${fmt(estimate-bound)} to ${fmt(estimate+bound)} mm.`,
      {source:biasRef,purpose:'interpretation'})
  },
  exit:({pick})=>{
    const budget=pick(90,100,120), frame=pick(15,20,25), slide=pick(35,34,45), pad=(budget-frame-slide)/2
    return calc(
      `The clearance stack can vary by at most ±${budget} μm. The frame uses ±${frame} μm and the slide ±${slide} μm. Two identical pad callouts share the remaining budget. Find the largest ± deviation per pad.`,
      'μm',pad,[
        [2*pad,'This is the allowance left for both pads. Each occurs once in the stack.','multiplicity'],
        [budget/2,'This allocates the entire budget to the pads while ignoring the frame and slide.','boundary'],
        [pad/2,'All values here are already half-widths. Divide only for the two pad positions.','range']],
      'Reserve the frame and slide allowances before distributing the remainder.',
      `Solve ${frame} + ${slide} + 2t ≤ ${budget}, all in μm.`,
      `The two pads may contribute at most ${2*pad} μm together. A common ±${pad} μm specification reaches the limit exactly.`,
      {min:0,label:'Pad half-width',...microns})
  },
  transfer:twoApplications(({pick})=>{
    const A=pick(15,20,24), B=pick(26,32,40), shared=pick(10,15,20), local=pick(3,5,4)
    return calc(
      `A stage reads two edges at ${A} and ${B} mm without resetting. Both positions share one unknown zero shift bounded by ±${shared} μm. Each also has its own reading error bounded by ±${local} μm. Find the worst absolute error in edge spacing.`,
      'μm',2*local,[
        [2*(shared+local),'Both readings contain exactly the same zero shift. Write the difference before applying bounds.','correlation'],
        [local,'The local errors can have opposite signs, making their effects add in a difference.','extremes'],
        [Math.sqrt(2)*local,'A root-sum-square estimate would require statistical assumptions. The task asks for a hard maximum.','uncertainty']],
      'Give the shared offset one symbol and use that same symbol in both readings.',
      'In (B + z + e₂) − (A + z + e₁), the z terms cancel. Bound e₂ − e₁.',
      `The indicated spacing is ${B-A} mm. The common zero shift disappears on subtraction. Local errors of +${local} and −${local} μm leave a maximum spacing error of ${2*local} μm.`,
      {label:'Maximum error',min:0,...microns,assumptions:'The common zero shift does not drift between readings. Separate local errors may reach either bound. Ignore scale and cosine error.'})
  }, ({pick})=>{
    const lo=pick(80,120,90), hi=pick(160,200,145), err=pick(10,15,8)
    return vector(
      `A latch gap must lie between ${lo} and ${hi} μm, inclusive. The corrected gauge reading can differ from the actual gap by up to ${err} μm either way. Give the widest interval of readings that guarantees compliance.`,
      [['Lowest reading','μm',lo+err,microns],['Highest reading','μm',hi-err,microns]],[
        [[lo-err,hi+err],'Widening the interval admits readings that could hide a gap beyond either limit. Check the actual sizes compatible with each reading.','uncertainty'],
        [[lo,hi],'At either drawing limit, an error of the unfavorable sign could conceal a violation.','measurement'],
        [[lo+2*err,hi-2*err],'This leaves extra room. The bound applies once to each reading. Find the widest interval that still protects both limits.','double-count']],
      'Start at the smallest reading you might accept. How much smaller could the actual gap be?',
      `Subtract ${err} μm from the low reading and add ${err} μm to the high reading. Both actual endpoints must stay inside the drawing limits.`,
      `The lower reading must reach ${lo+err} μm. The upper reading may reach ${hi-err} μm. At these endpoints the possible actual sizes just touch the specification limits. Readings outside this interval may require a more precise check.`,
      {source:stackRef,assumptions:'Hard symmetric error bound after calibration. The actual gap is fixed. A reading passes only if every compatible gap meets the requirements.'})
  }),
  test1:({b,pick})=>{
    const length=b?48:60, x=pick(12,18,15), y=pick(28,20,26), dx=b?.02:.03, dy=b?.04:.025
    const value=length-x-y, bound=.05+dx+dy
    return vector(
      b?'Use the dimension chain to find the nominal gap and its worst-case ± deviation. Both inserts sit end to end.':
        `Two blocks of ${x} ± 0.030 mm and ${y} ± 0.025 mm sit end to end in a 60 ± 0.050 mm opening. Find nominal gap and worst-case ± deviation.`,
      [['Nominal gap','mm',value,toHalfMicron],['± deviation','mm',bound,{min:0,...toHalfMicron}]],[
        [[value,Math.abs(.05-dx-dy)],'Plus and minus signs set the nominal chain. The worst deviations can all reduce free space together.','sign'],
        [[value,2*bound],'The full interval spans both sides of the nominal gap. Report its half-width.','range'],
        [[value-bound,bound],'The first field asks for the nominal gap. The tight limit is the nominal value minus the combined bound.','reference']],
      'Write a signed chain for the nominal sizes, then a separate sum for the maximum errors.',
      `Nominal gap = ${length} − ${x} − ${y}. The ± bound adds all three callout magnitudes.`,
      `The nominal gap is ${value} mm and the worst-case deviation is ±${fmt(bound)} mm. The tight build leaves ${fmt(value-bound)} mm.`,
      {...(b?{figure:table(['Part','Nominal (mm)','± (mm)'],[['Opening',length,.05],['Insert A',x,dx],['Insert B',y,dy]],'A single opening with two inserts and the remaining gap.')}:{})})
  },
  test2:({b,pick})=>{
    const a=pick(3,6,5), z=b?12:4
    return calc(
      b?'Find the combined standard uncertainty of the gap, frame reading minus slide reading. The readings are uncorrelated.':
        `A gap equals one measured length minus another. Their independent standard uncertainties are ${a} and 4 μm. Find the standard uncertainty of the gap.`,
      'μm',Math.hypot(a,z),[
        [a+z,'This addition is useful for hard bounds. Uncorrelated standard uncertainties combine through variances.','uncertainty'],
        [Math.abs(a-z),'Subtracting the measurements leaves both contributions to the variance positive.','sign'],
        [a*a+z*z,'This sum has squared length units. Take its square root for a standard uncertainty.','shape']],
      'The two measurement sensitivities are +1 and −1.',
      'Square both standard uncertainties, add the squares and take the square root.',
      `u = √(${a}² + ${z}²) ≈ ${fmt(Math.hypot(a,z))} μm. This characterizes spread under the stated assumptions and cannot guarantee a hard limit.`,
      {source:uncertainty,label:'Standard uncertainty',min:0,assumptions:'Uncorrelated standard uncertainties with unit sensitivity magnitudes. The inputs describe estimated standard deviations.',...(b?{figure:table(['Reading','Standard uncertainty'],[['Frame',a+' μm'],['Slide','12 μm']],'Two corrected indications with no common error term.')}:{})})
  },
  mixed:twoApplications(({b})=>one(
    `A finished ${b?'carriage':'gauge block'} misses its upper limit by 0.04 mm. Repeating the measurement ten times gives the same indication to 0.001 mm. Which check would best expose a constant instrument offset?`,
    'Measure a calibrated reference of similar size in the same setup.',
    [['Take a hundred more readings of the same part.','A repeatable bias can persist through every reading.','bias'],
     ['Report the mean with two extra decimal places.','Extra digits change presentation. They do not establish accuracy.','resolution'],
     ['Change the drawing limit to the repeated value.','The specification describes function. The question concerns the measurement system.','boundary']],
    'A repeatable error is invisible when the true size is unknown.',
    'Compare the indication against a reference whose dimension and uncertainty are already known.',
    'A nearby calibrated reference tests local bias under the same conditions. Repetition on one unknown part shows repeatability but cannot isolate a constant offset.',
    {source:biasRef,purpose:'model'}), ()=>one(
    'A gauge reads a calibrated reference accurately on average. Individual readings scatter when the operator removes and reseats the part. Which next comparison best isolates the extra variation from reseating?',
    'Compare repeated readings with and without reseating the same part.',
    [['Average all seated and reseated readings together.','One pooled average conceals the variation within each condition.','spread'],
     ['Switch to a different part for every reading.','True part differences would be mixed with the setup variation.','confounding'],
     ['Subtract one common offset from every reading.','A constant correction shifts the center but leaves the spread unchanged.','bias']],
    'Keep the part, gauge and operator fixed. Change only the suspect action.',
    'Compare the spread within a fixed setup with the spread across independent reseatings.',
    'A wider spread after reseating points to an additional setup contribution. The two groups separate this effect from ordinary repeated readings. More trials may be needed to estimate it reliably.',
    {purpose:'model',source:biasRef})),
  exam:examRetake(({pick})=>{
    const x=pick(.112,.117,.12), r=pick(.018,.025,.03)
    return one(
      `An exercise accepts a gap only when its full error interval lies in 0.100–0.300 mm. A corrected indication is ${x.toFixed(3)} mm with a hard bound of ±${r} mm. Which decision is supported?`,
      'Hold the assembly for a more precise measurement.',[
        ['Accept because the corrected indication lies inside the limits.','Check the smallest gap compatible with the measurement.','uncertainty'],
        ['Reject as certainly undersize.','Some possible values are above the lower limit. The reading cannot prove a definite failure.','certainty'],
        ['Accept because the entire interval lies below 0.300 mm.','The lower requirement matters as well as the upper limit.','constraint']],
      'Draw the possible measurement interval against both acceptance limits.',
      'Compare the corrected indication minus the error bound with 0.100 mm.',
      `The possible interval is ${fmt(x-r)} to ${fmt(x+r)} mm. It straddles the lower requirement. The rule prevents acceptance, while a conforming part remains possible.`,
      {source:biasRef,purpose:'interpretation'})
  }, ()=>one(
    'The entire possible gap must fall in 0.100–0.300 mm, with both endpoints allowed. A corrected reading of 0.282 mm has a hard error bound of ±0.018 mm. What decision follows under this rule?',
    'Accept. The largest possible gap just reaches the upper limit.',
    [['Reject. The largest possible gap exceeds the upper limit.','Add the bound once to the corrected reading. The upper endpoint is included in the specification.','boundary'],
     ['Hold. A value exactly at the upper endpoint is forbidden.','This rule expressly includes both endpoints. A strict inequality would be a different acceptance rule.','inequality'],
     ['Reject. The lower bound is below the minimum gap.','Subtract 0.018 mm from the reading and compare the result with 0.100 mm.','bound']],
    'Convert the reading and bound to micrometers to avoid losing digits.',
    'The reading permits both positive and negative error within 18 μm. Compare each endpoint with its corresponding limit.',
    'The possible interval is 264–300 μm, entirely inside the inclusive range 100–300 μm. This exercise permits equality at the limit.',
    {purpose:'interpretation'})),
})


const shop=book(printer,'The dimensions and process capabilities in this exercise describe a fictional shop. Use the stated limits for this job. A dimensional check alone does not qualify a material or process.',{
  diagnostic:({pick})=>{
    const D=pick(6,8,10)
    return calc(
      `A cylindrical end mill of diameter ${D} mm cuts a rectangular pocket from above. What is the smallest geometrically possible inside corner radius in plan view, with no relief cut?`,
      'mm',D/2,[
        [0,'A rotating circular tool cannot reach a sharp internal corner without cutting beyond the walls.','tool-access'],
        [D,'The cutter center stays one radius from the wall. The stated size is the diameter.','radius']],
      'Draw the circular end of the tool tangent to both straight walls.',
      'At the corner, the remaining arc follows the tool radius.',
      `The geometric lower limit is ${D/2} mm. A larger design radius can also give the tool center room to turn without stopping.`,
      {min:0,label:'Minimum radius',source:cutter})
  },
  concept:twoApplications(({b})=>one(
    `A printed ${b?'cable guide':'carriage'} has a sliding face that must stay smooth. Support contact leaves a rough patch in this process. Which proposed change directly addresses the risk?`,
    'Reorient the part so the sliding face builds without support contact, then inspect it.',
    [['Specify a smaller dimensional tolerance but keep the support arrangement.','A tighter number on the drawing does not change the surface the supports touch.','process'],
     ['Move the roughness callout from the sliding face to a noncontact wall.','The sliding interface is still where the supports break away.','boundary'],
     ['Increase infill density alone.','Internal fill alone cannot remove marks from external support contact.','surface']],
    'Locate the surface that must carry sliding contact after support removal.',
    'Choose an orientation that moves the breakaway interface off that surface.',
    'Avoiding support contact removes this source of surface damage. Check the new orientation for layer strength, overhangs and flatness before accepting it.'), ()=>one(
    'A milled pocket must accept a square-cornered insert without changing its locating faces. The available end mill leaves rounded internal corners. Which drawing change directly creates room at the insert corners?',
    'Add local corner relief outside the locating faces.',
    [['Tighten the tolerance on overall depth.','That controls a dimension perpendicular to the corner conflict in plan view.','axis'],
     ['Choose a larger cutter at the same path limits.','A larger cutter increases the smallest possible inside radius.','tool-radius'],
     ['Polish the floor while leaving the side geometry intact.','The interference lies at the corners between the sidewalls.','location']],
    'Look straight down the tool axis. Mark where the insert would overlap the pocket material.',
    'Preserve the flat locating surfaces while removing material locally at the obstructing corners.',
    'A corner relief gives the sharp insert edge room beyond the tangent points of the cutter. The remaining flats can still locate the insert. Check available wall thickness and tool access separately.',
    {source:cutter,assumptions:'Cylindrical end mill approaching from above. The part allows local relief beyond the ends of the locating faces.'})),
  apply:({pick})=>{
    const n=pick(4,3,5), pitch=pick(.45,.5,.42), pocket=pick(20,28,30)
    return calc(
      `A centered ${pocket} mm wide pocket needs ${n} full perimeter paths on each side. In this slicer model each path occupies ${pitch} mm with no overlap. Find the minimum finished outside width.`,
      'mm',pocket+2*n*pitch,[
        [pocket+n*pitch,'There are two walls beside the pocket. Budget the path widths on both sides.','multiplicity'],
        [2*n*pitch,'This counts only the wall material. Reserve the open space for the pocket too.','boundary'],
        [pocket+2*(n-1)*pitch,'Center-to-center spacing omits the two outer half-paths in each wall. Count full occupied widths.','range']],
      'Take a cross section through both side walls and the pocket.',
      'Each wall needs n times the occupied path width. Add both walls to the pocket.',
      `Each wall needs ${fmt(n*pitch)} mm. The minimum width is ${pocket} + 2 × ${fmt(n*pitch)} = ${fmt(pocket+2*n*pitch)} mm.`,
      {min:0,label:'Finished width',...toHalfMicron})
  },
  debug:({pick})=>{
    const target=pick(50,80,60), shrink=pick(.02,.015,.025)
    return calc(
      `A print contracts by ${fmt(100*shrink)}% of its CAD width. The spreadsheet adds ${fmt(100*shrink)}% of the target instead. Find the CAD width that yields ${target.toFixed(3)} mm in this exact scale model. Give at least three decimal places.`,
      'mm',target/(1-shrink),[
        [target*(1+shrink),'This correction loses a small second-order term. Multiply your proposed width by the retained fraction to check it.','base'],
        [target*(1-shrink),'Scaling down the target would leave the part smaller still. The starting width must exceed the finished width.','inversion'],
        [target,'The process removes a fraction of the initial width. The CAD dimension needs to compensate.','nominal']],
      'Express the final width as a fraction of the CAD width.',
      `The printer retains ${fmt(1-shrink)} times the starting width. Divide the target by that fraction.`,
      `CAD width is ${target}/${fmt(1-shrink)} ≈ ${fmt(target/(1-shrink),8)} mm. Multiplying this by ${fmt(1-shrink)} returns the requested finished size.`,
      {min:0,label:'CAD width',purpose:'interpretation',...toHalfMicron})
  },
  exit:({pick})=>{
    const radius=pick(3,4,5), z=pick(18,24,30)
    return one(
      `A pocket is ${z} mm deep with ${radius} mm inside radii. The tool list gives cutter diameter and usable reach. Choose the tool that fits both limits in the geometric model.`,
      `Ø${2*radius-1} mm, reach ${z+2} mm`,[
        [`Ø${2*radius+2} mm, reach ${z+5} mm`,'This tool reaches the bottom but its radius exceeds the specified corner radius.','tool-access'],
        [`Ø${2*radius-2} mm, reach ${z-3} mm`,'The diameter fits the corner. The usable reach stops short of the bottom.','constraint']],
      'Check diameter against the corner first, then check reach against depth.',
      `A geometric candidate needs diameter ≤ ${2*radius} mm and usable reach ≥ ${z} mm.`,
      `The Ø${2*radius-1} mm tool has a ${radius-.5} mm radius and reaches 2 mm beyond the floor. The other tools fail one of these checks. Chatter and holder clearance still require review.`,
      {source:cutter,purpose:'model'})
  },
  transfer:twoApplications(({pick})=>{
    const kerf=pick(.18,.24,.15), target=pick(12,16,20)
    return calc(
      `Two parallel laser passes leave a tab between them. The cut is ${kerf} mm wide, centered on each commanded path. No automatic compensation is active. For a finished ${target} mm tab, how far apart should the path centers be?`,
      'mm',target+kerf,[
        [target-kerf,'A tab is the material retained between paths. Each pass consumes part of that retained width.','sign'],
        [target+2*kerf,'Only half of each cut enters the tab, with two cuts in total.','multiplicity'],
        [target+kerf/2,'The offset for one edge is half a kerf. The tab has two edges.','boundary']],
      'Sketch each cutter path as the centerline of a narrow removed strip.',
      'The two inner half-widths together remove one full kerf from the centerline spacing.',
      `The remaining tab is center spacing minus ${kerf} mm. Set the path centers ${fmt(target+kerf)} mm apart.`,
      {min:0,label:'Path spacing',...toHalfMicron,source:'https://maker-hub.georgefox.edu/w/images/8/81/FabCreator_Manual_2.2.0.XX.pdf#page=25'})
  }, ({pick})=>{
    const bore=pick(20,32,28), tool=pick(8,12,10), wear=pick(.04,.06,.08)
    const r=(bore-tool+wear)/2
    return calc(
      `A circular pocket needs diameter ${bore} mm. A nominal ${tool} mm end mill now measures ${(tool-wear).toFixed(2)} mm across its cutting edges. What orbital radius should the tool center follow on the finish pass?`,
      'mm',r,[
        [(bore-tool)/2,'This uses the catalog diameter. The worn edge reaches a shorter distance from the spindle center.','reference'],
        [(bore-tool)/2+wear,'A diameter change moves the cutting edge by half as much relative to the spindle axis.','diameter'],
        [(bore+tool-wear)/2,'Adding the cutter radius puts the tool outside a boss. Here the cut follows the inside of a pocket.','boundary']],
      'At the outermost cut, line up the pocket center, tool center and far cutting edge.',
      'The sum of the center-path radius and the measured cutter radius equals the finished pocket radius.',
      `The edge reaches ${fmt((tool-wear)/2)} mm beyond the tool center. Subtracting that reach from ${bore/2} mm gives an orbital radius of ${fmt(r)} mm. This increases the nominal path radius by ${fmt(wear/2)} mm.`,
      {label:'Orbital radius',min:0,...toHalfMicron,source:cutter,assumptions:'The finishing tool cuts a true cylinder with the measured diameter. Ignore runout, deflection and thermal changes. No automatic cutter compensation is active.'})
  }),
  test1:({b,pick})=>{
    const W=pick(36,42,40), P=W-pick(5,4,6), off=b?.45:.35, allowance=b?.2:.3
    return calc(
      b?'Use the worst dimensions in the job card. Find the smaller of the two remaining pocket walls.':
        `A part has outside width ${W} ± 0.30 mm. Its pocket can be as wide as ${P} mm and its center can shift by 0.35 mm. Find the smallest possible side wall.`,
      'mm',(W-allowance-P)/2-off,[
        [(W-allowance-P)/2,'This leaves the pocket centered. Shift its center toward the wall under review.','alignment'],
        [(W-allowance-P-off)/2,'The offset takes its entire value from one wall and gives it to the other. Apply it after dividing the remaining width.','multiplicity'],
        [(W-P)/2-off,'Use the narrowest permitted outside profile, even when the pocket is already at its largest.','extremes']],
      'The least material is available when the outer width is smallest and the pocket is largest.',
      'Split that remaining material between the walls, then deduct the center offset from one side.',
      `A centered pocket leaves ${fmt((W-allowance-P)/2)} mm per side at the worst widths. The offset leaves ${fmt((W-allowance-P)/2-off)} mm on the thin side.`,
      {min:0,label:'Minimum wall',...toHalfMicron,source:stackRef,...(b?{figure:table(['Outside width','Pocket maximum','Center offset'],[[W+' ± 0.20 mm',P+' mm','±0.45 mm']],'Either side may receive the full pocket center shift.')}:{})})
  },
  test2:({b,pick})=>{
    const target=pick(30,48,60), process=b?.15:.1, cut=b?.25:.2, raw=target+2*cut+process
    return calc(
      b?'The rough print will be machined on both sides. Choose the smallest nominal as-printed width that guarantees the listed cleanup stock.':
        `A finished rail must be ${target} mm wide. The finishing pass needs at least 0.20 mm of stock on each face. The centered rough blank varies by ±0.10 mm in total width. Find its smallest acceptable nominal width.`,
      'mm',raw,[
        [target+2*cut,'This leaves the right stock at nominal size. The narrowest blank would leave too little.','extremes'],
        [target+cut+process,'Machining consumes stock on both sides. The per-face requirement occurs twice.','multiplicity'],
        [target+2*(cut+process),'The variation applies once to total blank width. Only the removal allowance is per face.','range']],
      'Work backward from the required finish size to the narrowest rough blank.',
      `Reserve ${cut} mm per side. The nominal rough width must exceed that minimum width by ${process} mm.`,
      `At least ${fmt(target+2*cut)} mm of rough stock must remain at the low limit. Adding the total-width deviation gives ${fmt(raw)} mm nominal.`,
      {label:'Rough nominal',min:0,...toHalfMicron,source:stackRef,...(b?{figure:table(['Finish width','Stock per face','Blank variation'],[[target+' mm','0.25 mm','±0.15 mm total']],'Blank and final profile share a center plane.')}:{})})
  },
  mixed:twoApplications(({b})=>order(
    `The shop will use a ${b?'thin-wall bracket':'sensor carrier'} coupon to correct size for a new filament. Put this calibration and independent confirmation in order.`,
    ['Print the original coupon at the intended settings','Measure the cooled original against its drawing','Fit a scale correction from the measured discrepancy','Print a separate coupon using that correction','Check the corrected coupon against the target'],
    'A corrected coupon can test only a correction derived before that coupon was printed.',
    'Separate the first specimen used to set the process from the second specimen used to test the setting.',
    'Measure the first cooled part before fitting a correction. Use that correction to make the next part before checking it.',
    'The first print supplies the calibration data. A second print provides an independent size check at the corrected setting. Multiple builds would be needed to characterize variation.',
    {source:verification}), ()=>order(
    'A shop wants a through-pocket corner that also clears a square insert. Order this drawing-to-inspection sequence using one available cutter.',
    ['Identify the insert envelope and the flats that must locate it.','Choose relief geometry that clears this envelope while preserving those flats.','Verify that the cutter path reaches the chosen relief without cutting the locating flats away.','Machine one sample using the verified path.','Inspect the sample and check how the insert seats.'],
    'A seating test needs a real sample. The cutter path has to respect the previously chosen functional surfaces.',
    'Begin with what the mating part needs from the pocket.',
    'The path is checked against the proposed geometry before the trial cut.',
    'Define the required contacts, then give the insert corner clearance. Check the tool route before machining the sample. The seating trial checks whether the intended contacts survived the process.',
    {source:cutter})),
  exam:examRetake(({b})=>one(
    `A ${b?'printed manifold':'printed inspection housing'} contains a closed cavity. This process needs temporary support inside the cavity, removed mechanically after printing. The design has no access port. What change addresses the conflict?`,
    'Print two open halves and clean them before joining.',
    [['Increase the thickness of the outside walls.','More wall material leaves the trapped support with the same removal problem.','tool-access'],
     ['Specify a finer height for every printed layer.','The process still requires support and the finished shell still blocks access.','process'],
     ['Increase the cavity volume without adding an opening.','More internal space does not create a route for the tool or debris.','tool-access']],
    'Follow the required removal tool from outside the finished part.',
    'Make the cavity accessible during a manufacturing step that precedes final closure.',
    'Two open halves allow support removal and inspection before assembly. The joint then needs its own checks for alignment, strength and sealing.'), ()=>one(
    'A one-piece printed manifold contains a long curved passage that requires internal support. The passage has inlet and outlet ports, but a rigid cutter cannot reach the bend. Which process change directly addresses support removal?',
    'Use a qualified soluble support and flush the passage through the ports.',
    [['Increase the outer wall thickness beside the bend.','A thicker wall changes stiffness and mass. The support still lies inside the same inaccessible path.','access'],
     ['Use a shorter rigid cutter through the existing inlet.','A shorter straight tool still lacks a path around the bend.','reach'],
     ['Raise the support density and keep mechanical removal.','More internal support adds material to remove while leaving access unchanged.','support']],
    'Separate the temporary support needed during printing from the route available after printing.',
    'The two open ports permit fluid circulation around the bend even though a rigid tool cannot follow it.',
    'Compatible soluble support can be removed by flowing the specified solvent through the open passage. The process still needs inspection for residue before the passage is accepted.',
    {source:'https://help.prusa3d.com/article/water-soluble-materials-pva-bvoh_162860',assumptions:'The shop can print two compatible materials. Existing inlet and outlet ports must stay in place. Keep the manifold in one piece and verify removal before accepting the part.'})),
})


const validation=book(verification,'The data describe fictional verification and comparison exercises. Separate model predictions from the comparison records. Each stated error bound is a hard limit unless expressed as a standard uncertainty. A check applies only over the tested conditions.',{
  diagnostic:twoApplications(({b})=>one(
    `A ${b?'beam':'flow'} solver reproduces a hand solution of its governing equations. Which claim does that comparison support?`,
    'The implementation reproduces that reference case.',
    [['The equations describe the physical machine at every operating point.','Both calculations can agree while sharing the same omitted physical effect.','validation'],
     ['The input measurements have zero uncertainty.','A calculation using fixed inputs cannot establish how accurately a gauge reads.','uncertainty'],
     ['All discretization error vanishes on every mesh.','The comparison covers the tested case and numerical settings. Other resolutions still need checks.','convergence']],
    'Name the two things being compared. Neither is a reading from a machine.',
    'A hand solution tests whether the computation solves the stated equations for one known case.',
    'This comparison supplies verification evidence for the case exercised. Physical validation also needs independent observations of the real system under relevant conditions.'), ()=>one(
    'A torque model has passed its analytical checks. Which record most directly tests the model’s predictions against physical behavior on a new motor?',
    'An independent shaft test with uncertainty bounds.',
    [['A rerun on a second computer with the same inputs.','Reproducing a number checks whether the calculation is repeatable. Both computers still use the same physical assumptions.','repeatability'],
     ['Agreement after doubling the number of mesh cells.','A refined mesh addresses discretization error. It cannot tell whether important physical effects are missing.','convergence'],
     ['A second implementation of the same equations.','Independent code can expose implementation errors. Both programs could still omit the same bearing losses.','verification']],
    'Identify which record comes from the motor itself.',
    'The new decision concerns actual shaft torque under a defined motor load. Look for a measured output under matching conditions.',
    'An independent shaft test compares the prediction with a physical observation. The stated uncertainty helps judge the discrepancy over the tested load range.')),
  concept:twoApplications(({b})=>many(
    `A team adjusts two material constants until a simulation follows the first ${b?'heating ramp':'loading cycle'}. Which steps would give stronger evidence for the next prediction?`,
    ['Freeze the constants before collecting a new comparison record.','Test a separate run near the intended use conditions.','Record sensor uncertainty with each comparison.'],
    [['Tune the constants again on every comparison point.','Changing the constants after seeing the result turns that run into additional fitting data.','leakage'],
     ['Report only the condition with the smallest discrepancy.','A selected best case can hide systematic departures elsewhere.','selection']],
    'Separate the measurements used to choose model parameters from those used to check predictions.',
    'Keep the fitted model fixed, choose relevant test conditions and document the quality of the reference data.',
    'A held-out run tests a prediction made before seeing its outcome. Known sensor uncertainty helps judge the size of any disagreement.'), ()=>many(
    'A solver gives the wrong answer for a case with a known analytical solution. Which checks directly investigate the calculation itself?',
    ['Compare the implemented boundary conditions with the reference problem.','Repeat the calculation at finer resolution and compare errors with the known result.'],
    [['Adjust material constants until a bench test agrees.','A fit to a physical result can conceal an error in the numerical reference case.','calibration'],
     ['Repeat only the physical test with a second operator.','This can reveal experimental variation. It leaves the disagreement between the two calculations unresolved.','verification']],
    'Identify which pair of results disagrees before choosing a comparison.',
    'Check whether the solver and hand solution describe identical mathematical problems. Then inspect the numerical error.',
    'The analytical answer supplies a reference for the equations. Matching inputs and boundary conditions isolates implementation differences. A resolution study tests whether numerical error shrinks.')),
  apply:({pick})=>{
    const measured=pick(1.2,1.5,2), predicted=pick(1.05,1.68,1.8), residual=predicted-measured
    return vector(
      `A deflection model predicts ${predicted} mm. The comparison fixture reads ${measured} mm. Give the signed residual, prediction minus reading, and that residual as a percentage of the reading.`,
      [['Residual','mm',residual,toHalfMicron],['Relative residual','%',100*residual/measured]],[
        [[-residual,-100*residual/measured],'The convention here subtracts the fixture reading from the prediction. Preserve the same sign in both results.','sign'],
        [[residual,100*residual/predicted],'The chosen reference is the fixture measurement. Use that reading in the denominator.','reference'],
        [[residual,residual/measured],'The second field asks for percent. Scale the fractional residual by one hundred.','percent']],
      'Keep the residual signed so an overprediction and an underprediction remain distinguishable.',
      'Use r = prediction − reference and relative residual = 100r/reference.',
      `The difference is ${fmt(residual)} mm, or ${fmt(100*residual/measured)}% of the reading. The model predicts ${residual<0?'less':'more'} deflection than this fixture shows.`)
  },
  debug:twoApplications(({pick})=>{
    const prediction=pick(.22,.18,.26), ref=prediction-.05
    return one(
      `A simulation predicts ${fmt(prediction)} mm clearance at both tested temperatures. A comparison fixture gives ${fmt(prediction)} mm at 20 °C and ${fmt(ref)} mm at 50 °C, each bounded by ±0.005 mm. Which feature should be investigated first?`,
      'The model’s temperature dependence',[
        ['A constant zero shift of the comparison gauge','One fixed offset would move both readings together. The low-temperature comparison already agrees.','bias'],
        ['Extra decimal places in the predicted display','The 0.05 mm change is large relative to the stated error bound. More display digits cannot create a missing trend.','resolution'],
        ['A change of sign for every recorded gap','Both records start at the same positive gap. Reversing the sign would spoil that agreement.','sign']],
      'Look at the change from the initial reading in each record.',
      'A constant offset cancels when comparing two temperatures. The simulation has zero slope, while the fixture loses clearance.',
      'The discrepancy grows by 0.05 mm over 30 K. Even opposing endpoint errors account for at most 0.010 mm of change. Check expansion coefficients and thermal boundary conditions before assigning a cause.',
      {purpose:'interpretation'})
  }, ()=>one(
    'A displacement model agrees with a fixture at zero load. The fixture gives 0.10 mm at 50 N and 0.20 mm at 100 N. The model gives 0.12 and 0.24 mm. Which feature should be checked first?',
    'The modeled compliance and the load scale.',
    [['A constant zero offset alone.','A fixed offset would also appear at zero and would have equal size at both loaded points.','offset'],
     ['A reversal of the displacement sign.','Both predictions move in the observed direction. Reversing the sign would increase the discrepancy.','sign'],
     ['A sudden transition at 100 N.','The same fractional discrepancy is already present at 50 N.','nonlinearity']],
    'Compare the residual at each load with the size of the load.',
    'Calculate displacement per newton for each record.',
    'The fixture gives 0.002 mm/N and the model 0.0024 mm/N. The model slope is 20% higher. Check both the predicted flexibility and the applied-load calibration before attributing the difference to one cause.',
    {purpose:'interpretation'})),
  exit:({pick})=>{
    const difference=pick(45,58,35), model=pick(12,16,8), sensor=pick(8,12,9)
    return calc(
      `A predicted gap and a bench reading differ by ${difference} μm. The uncertain model inputs can move the prediction by at most ${model} μm and the measurement error is bounded by ${sensor} μm. Find the smallest discrepancy left after both effects act favorably.`,
      'μm',difference-model-sensor,[
        [difference-Math.hypot(model,sensor),'These are hard bounds. For the smallest remaining gap, allow both intervals to approach each other fully.','uncertainty'],
        [difference-Math.abs(model-sensor),'The model can move one way while the reading moves the other. Both changes can close the gap.','sign'],
        [difference+model+sensor,'This is the largest possible disagreement. Move both endpoints inward.','extremes']],
      'Place two bounded intervals around the original prediction and comparison reading.',
      'The greatest possible closure is the sum of the two bounds. Any remaining distance cannot be explained by these two contributions.',
      `The intervals can close by ${model+sensor} μm. The minimum residual gap is ${difference-model-sensor} μm. This warrants further investigation without identifying a unique cause.`,
      {label:'Unexplained difference',min:0,...microns})
  },
  transfer:twoApplications(({pick})=>{
    const load=pick(180,240,300,390,140), max=pick(2.8,3.3,4.1,5.5,2.16), min=pick(2.2,2.5,3.1,4.1,1.2), delta=pick(15,20,25,10,12)
    const slope=(max-min)/(2*delta)
    const error=pick(3,3,3,2,5)
    return calc(
      `A simulation of a flexible gripper predicts ${min} mm at ${load-delta} N and ${max} mm at ${load+delta} N. Use this centered slope near ${load} N to estimate the magnitude of displacement error from a ${error} N load error.`,
      'mm',slope*error,[
        [2*slope*error,'The two simulations are separated by twice the one-sided load perturbation. Use the full spacing.','range'],
        [slope,`That value is sensitivity per newton. Apply the ${error} N input error to estimate the displacement error.`,'rate'],
        [max-min,'The two trial loads span a much larger range than the input error. Scale the displacement difference.','reference']],
      'The two trials estimate the local change in displacement per newton.',
      `Use the difference in the two predicted displacements divided by the difference in applied loads, then multiply by ${error} N.`,
      `The centered slope is ${fmt(max-min)}/${2*delta} = ${fmt(slope)} mm/N. A ${error} N error contributes about ${fmt(error*slope)} mm near the simulated operating point.`,
      {label:'Error magnitude',min:0,source:uncertainty,assumptions:'Local linear sensitivity is a useful approximation near the center load. Hold every other model parameter fixed.'})
  }, ({pick})=>{
    const first=pick(120,170,200), bias=pick(12,9,15), check=pick(300,350,480), error=pick(20,5,28)
    return calc(
      'A team fits one constant additive correction to the model using the calibration run. With that correction frozen, what signed residual remains on the independent run? Use corrected prediction minus reference.',
      'μm',error-bias,[
        [0,'Only the calibration row was fitted. A constant correction cannot force both residuals to zero when their original differences differ.','leakage'],
        [error,'This is the second residual before applying the calibration. Carry the same correction to the independent run.','calibration'],
        [error+bias,'The model starts high on the calibration row. The correction must bring that prediction down.','sign']],
      'Calculate the change that would make the first predicted value equal the first reference.',
      'Apply that signed change to the second prediction. Then subtract the second reference.',
      `The calibration row requires a correction of −${bias} μm. Applying it to the independent prediction gives ${check+error-bias} μm. Against ${check} μm, the residual is ${error-bias} μm. Refitting on this run would consume the independent check.`,
      {label:'Independent residual',...microns,figure:table(['Run','Prediction (μm)','Reference (μm)'],[['Calibration',first+bias,first],['Independent',check+error,check]],'Two runs at different loads before applying the correction.')})
  }),
  test1:({b,pick})=>{
    const x=pick(10,14,20), u=b?2:1, v=b?3:2
    const d=b?pick(6,8,7):pick(4,3,6)
    return calc(
      b?'How many combined standard uncertainties separate the two readings? Give the magnitude. The stated standard uncertainties are independent.':
        `A model predicts ${x} μm of motion with standard uncertainty 1 μm. A reference reads ${x+d} μm with independent standard uncertainty 2 μm. Divide their absolute difference by its combined standard uncertainty.`,
      '',d/Math.hypot(u,v),[
        [d/(u+v),'Adding the uncertainty estimates treats them as aligned bounds. Here independent standard uncertainties combine through variances.','uncertainty'],
        [Math.hypot(u,v),'This is the combined standard uncertainty in micrometers. Compare the discrepancy to that scale.','reference'],
        [d,'This is the absolute difference between the two nominal values. Scale it by the combined uncertainty of the difference.','reference']],
      'First find the discrepancy in the same units as the two uncertainty entries.',
      `Divide the absolute difference by √(${u}² + ${v}²). Both contributions enter the variance with a plus sign.`,
      `The discrepancy is ${d} μm. Its combined standard uncertainty is √${u*u+v*v} ≈ ${fmt(Math.hypot(u,v))} μm. The ratio is ${fmt(d/Math.hypot(u,v))}. Deciding whether that is acceptable also requires a stated criterion.`,
      {label:'Scaled difference',source:uncertainty,min:0,...(b?{figure:table(['Source','Motion (μm)','Standard uncertainty (μm)'],[['Prediction',x,u],['Reference',x+d,v]],'Independent standard uncertainty estimates.')}:{})})
  },
  test2:({b,pick})=>{
    if(pick(false,true)) {
      const base=pick(2,4,6)
      if(b)return one(
        'A calculation uses three grids with the spacing halved each time. What should a reviewer report about the increments in predicted motion?',
        'The changes grow under refinement in this sequence.',
        [['The calculation shows first-order convergence.','First-order behavior would halve the magnitude of each successive change. Calculate both differences before choosing an order.','convergence'],
         ['A smooth increase proves agreement with the actual machine.','Every row is a calculation. A physical comparison requires an independent observation.','validation'],
         ['The finest value is exact because the grid is smallest.','The difference from the previous result has just grown. Its size gives no assurance of zero remaining error.','certainty']],
        'Use the motion differences directly. The grid spacings tell you how the refinement was carried out.',
        'Compute fine minus medium, then compare it with medium minus coarse.',
        'The changes are +0.10 and +0.20 mm. The second is larger even though the spacing halves. Check the setup and obtain further evidence before assigning a converged result.',
        {purpose:'interpretation',source:'https://www.grc.nasa.gov/www/wind/valid/tutorial/spatconv.html',
         figure:table(['Spacing (mm)','Motion (mm)'],[[4,base],[2,base+.1],[1,base+.3]],'Three runs with the same loads and geometry.')})
      return one(
        `A solver predicts ${fmt(base+.2)}, ${fmt(base-.1)} and ${fmt(base+.05)} mm as the grid spacing is halved twice. Which conclusion is justified by the signed changes?`,
        'The corrections reverse direction while their magnitude halves.',
        [['Both corrections move the prediction downward.','Compare the third result with the second one. The second correction has the opposite sign.','convergence'],
         ['The finest prediction must now match the physical part.','No experimental observation appears here. A shrinking numerical change cannot supply that comparison.','validation'],
         ['The middle result must be exact because it lies between two refinements.','The middle spacing does not identify a known solution. Compare all three calculated values before judging the trend.','certainty']],
        'Preserve the sign when subtracting neighboring predictions.',
        'Compute the first change and the second change separately before taking their magnitudes.',
        'The first correction is −0.30 mm and the second is +0.15 mm. The sequence turns back as the increments shrink. These runs alone do not establish a steady one-sided approach to a limit.',
        {purpose:'interpretation',source:'https://www.grc.nasa.gov/www/wind/valid/tutorial/spatconv.html'})
    }
    const ref=pick(2,4,6), delta=b?.06:.02, ratio=b?2:4
    const ys=[ref+ratio**2*delta,ref+ratio*delta,ref+delta]
    return one(
      b?'Each refinement halves the grid spacing. Compare successive changes in the selected output. What is supported by these runs?':
        `A solver predicts ${fmt(ys[0])}, ${fmt(ys[1])} and ${fmt(ys[2])} mm as the grid spacing is halved twice. What does this sequence support?`,
      b?'The change halves, consistent with first-order convergence here.':'The change falls by a factor of four, consistent with second-order convergence here.',[
        ['The finest prediction must equal the physical measurement.','The calculation has no independent machine reading. A convergent model can still miss a physical effect.','validation'],
        [b?'The change falls to one quarter, consistent with second-order convergence.':'Each refinement halves the output change.','Compute both successive differences before using the ratio of the grid spacings.','convergence'],
        ['The finest result has zero numerical error.','A smaller change is evidence of convergence. It does not establish an exact value.','certainty']],
      'Subtract neighboring outputs and compare the magnitudes of those two changes.',
      'For an error proportional to grid spacing raised to power p, successive changes shrink by a factor of 2ᵖ when spacing halves.',
      `The changes are ${fmt(ys[0]-ys[1])} and ${fmt(ys[1]-ys[2])} mm. Their ratio is ${ratio}. This is consistent with ${b?'first':'second'}-order behavior over the tested grids. Physical agreement still needs a comparison run.`,
      {purpose:'interpretation',source:'https://www.grc.nasa.gov/www/wind/valid/tutorial/spatconv.html',...(b?{figure:table(['Grid spacing (mm)','Predicted motion (mm)'],[[4,fmt(ys[0])],[2,fmt(ys[1])],[1,fmt(ys[2])]],'Three simulations using the same geometry and loads.')}:{})})
  },
  mixed:twoApplications(({pick})=>{
    const load=pick(125,160,200)
    return one(
      `A support model agrees with a fixture between 20 and 100 N. The team wants to predict ${load} N, where a stop could make contact. Which next comparison would be most informative?`,
      'Check loads on both sides of expected contact with the same stop geometry.',[
        ['Repeat only the 20 N case until its mean is stable.','A precise low-load reading cannot show when a separate contact begins carrying load.','extrapolation'],
        ['Remove the stop on the fixture and leave it in the model.','Changing the contact condition on one side makes the two cases physically different.','boundary'],
        ['Use a finer mesh only in the range already tested.','Refining that calculation does not test the new load path.','verification']],
      'Identify the physical change that the earlier comparisons never exercised.',
      'The load–deflection slope can change when the stop closes. Measure near that transition and beyond it.',
      'The higher load may activate a second load path. Measurements bracketing contact can test its onset and the response afterward, with separate checks on load and displacement uncertainty.',
      {purpose:'model'})
  }, ()=>one(
    'A beam model predicts tip deflection accurately over its intended load range. The next decision depends on peak stress beside a hole. Which comparison addresses the new decision most directly?',
    'Compare local strain near the hole with a prediction over the same gauge footprint.',
    [['Repeat only the previous tip-displacement test at more loads.','That expands the global response record while the local strain field remains untested.','quantity'],
     ['Choose the mesh giving the closest original tip reading.','A stable global response can coexist with an unresolved stress concentration.','convergence'],
     ['Remove the hole from both specimens.','A comparison without the hole cannot test the concentration beside it.','geometry']],
    'Identify where the new quantity matters and which observation samples that region.',
    'Match geometry, gauge location and the length over which the instrument averages strain.',
    'Local strain provides evidence near the stress concentration. Compare the same spatial average, resolve the local mesh and check the material law before using that evidence to infer peak stress.',
    {purpose:'model',assumptions:'Small elastic response with a known material model, smooth machined hole and an accessible surface for a local strain gauge.'})),
  exam:examRetake(({b})=>one(
    `A ${b?'pump casing':'bearing housing'} simulation predicts a peak at a perfectly sharp reentrant corner. Each mesh refinement increases the peak, while remote displacements stabilize. The part has a visible fillet. Which model change best supports judging local stress?`,
    'Measure the fillet, model its radius and check local mesh convergence again.',
    [['Use the largest peak obtained so far as the exact local stress.','Continued growth gives no converged peak at the ideal sharp corner.','convergence'],
     ['Validate the peak from the remote displacement alone.','A stable global displacement can coexist with unresolved local stress.','validation'],
     ['Coarsen the local mesh until the peak falls below the limit.','Selecting a mesh for its desired answer hides the unresolved concentration.','selection']],
    'Compare the local geometry in the idealization with the part that carries the load.',
    'A zero-radius corner can produce a singular elastic field. A physical radius supplies a local length scale to resolve.',
    'The radius affects the stress field precisely where the computed peak keeps growing. Model the observed geometry and refine there. A stable remote displacement cannot verify the local stress.',
    {purpose:'model',source:'https://doc.comsol.com/6.4/doc/com.comsol.help.comsol/comsol_ref_geometry.23.003.html',assumptions:'Linear elastic solid with a sharp internal corner in the original model. The machined fillet is accessible for measurement. Keep loads and supports fixed when comparing meshes.'}), ()=>one(
    'A housing has mirror symmetry about a vertical plane. Measured downward loads at mirrored pads are 400 N and 200 N. A half model with a symmetry boundary predicts equal support reactions even after refinement. Which change will let the model test the measured imbalance?',
    'Model both halves with their measured loads.',
    [['Apply 300 N to each side of the symmetric model.','Averaging preserves the total load while removing the moment from the unequal pair. The model would still enforce equal reactions.','selection'],
     ['Compare only the sum of the two reactions with 600 N.','The sum tests vertical balance. It cannot show how the two supports share the load.','observable'],
     ['Refine the half model again and retain the symmetry condition.','Refinement can converge within the imposed symmetry. It cannot permit the asymmetric response excluded by that constraint.','verification']],
    'Reflect one loaded pad across the symmetry plane. Check both its position and its force.',
    'A symmetric half model copies the same loading to both sides. The two measured forces have different magnitudes.',
    'Model the complete housing with 400 N and 200 N at the measured locations. The net 600 N load and the moment from the imbalance are both retained. Compare the two reactions separately.',
    {purpose:'model',source:'https://doc.comsol.com/6.4/doc/com.comsol.help.sme/sme_ug_solid.07.066.html',assumptions:'Static elastic housing with symmetric material and supports. Two vertical support reactions at equal nonzero offsets balance the pad loads. The pads lie on opposite sides of the symmetry plane. Ignore self-weight.'})),
})

export default withChecks({'12-01':fits,'12-02':dimensions,'12-03':shop,'12-04':validation} satisfies Chapter,checks,variations,reviews)
