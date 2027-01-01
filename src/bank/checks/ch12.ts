import {calc,fmt,table,vector} from '../author'
import type {Checks} from './attach'

const cutter='https://web.mae.ufl.edu/designlab/Advanced%20Manufacturing/Helical_Machining_Guidebook.pdf#page=18'
const uncertainty='https://physics.nist.gov/cuu/Uncertainty/combination.html'
const stack='https://faculty.washington.edu/fscholz/DATAFILES/Rtolerancing/TOLSTACK.pdf#page=7'

export default {
  '12-01-exit':({b})=>{
    const initial=b?31:12,gap=b?80:84,loss=b?2.5:3.5,rise=gap/loss
    return calc(
      `At ${initial} °C a guide shoe clears a fixed stop by ${gap} μm. A warmup test shows that the gap closes by ${loss} μm per kelvin of temperature rise. At what temperature does the shoe first touch the stop?`,
      '°C',initial+rise,[
        [rise,'That is the change in temperature needed to close the gap. Locate the start of the warmup on the Celsius scale.','reference'],
        [initial+gap*loss,'A loss rate gives micrometers per kelvin. Divide the original gap by that rate to obtain kelvins.','inversion']],
      'At first touch the loss of clearance equals the full starting gap.',
      'A temperature rise of one kelvin increases a Celsius reading by one degree. Add the required rise to the starting temperature.',
      `Closing ${gap} μm at ${loss} μm/K takes ${rise} K of warming. First contact occurs at ${initial} + ${rise} = ${initial+rise} °C. Contact forces beyond this point need a separate model.`,
      {label:'First contact',assumptions:'The guide warms uniformly. The given gap loss per kelvin stays constant up to contact. There is no wear, external displacement or deformation before contact.',
        source:'https://openstax.org/books/university-physics-volume-2/pages/1-3-thermal-expansion'})
  },
  '12-02-apply':({b})=>{
    const slot=b?90:54,pin=b?5:12,left=b?32:14,right=b?51:27
    const span=b?.06:.04,shoulder=b?.02:.015,a=b?.04:.025,c=b?.05:.035
    const gap=slot-pin-left-right,stack=shoulder+a+c,tolerance=span+stack
    return vector(
      'A pin collar and two spacers sit end to end along a latch slot. The remaining length is free play. Report its nominal value and the largest possible deviation to either side of that nominal value.',
      [['Nominal free play','mm',gap],['One-sided deviation','mm',tolerance,{min:0}]],[
        [[gap,Math.abs(span-stack)],'The longest parts can fit in the shortest slot. The minus signs in the nominal chain do not cancel the worst deviations.','sign'],
        [[gap,2*tolerance],'This width runs from minimum to maximum. The second entry spans from nominal to one extreme only.','range'],
        [[gap-tolerance,tolerance],'The minimum free play comes from the tightest stack. Use all basic dimensions for the nominal value.','reference']],
      'Subtract the collar and both spacers from the slot. Repeat with the shortest allowed slot and the longest allowed parts.',
      'Every tolerance can act to reduce free play. Add the four positive allowances to find the one-sided deviation.',
      `Nominal free play is ${slot} − ${pin} − ${left} − ${right} = ${gap} mm. The worst deviation is ${span} + ${shoulder} + ${a} + ${c} = ${fmt(tolerance)} mm. Free play lies between ${fmt(gap-tolerance)} and ${fmt(gap+tolerance)} mm.`,
      {figure:table(['Feature','Basic size (mm)','± limit (mm)'],[['Slot',slot,span],['Collar',pin,shoulder],['Left spacer',left,a],['Right spacer',right,c]],'Full axial dimensions at one reference temperature.'),
        assumptions:'Rigid, aligned parts without compression. The dimensional limits are hard bounds. Each dimension can reach either extreme with the others.'})
  },
  '12-02-exit':({b})=>{
    const a=b?12:20,c=b?35:21,result=Math.hypot(a,c)
    return calc(
      `Two probes report distances from the same fixed datum to opposite faces. Their difference estimates thickness. The independent standard uncertainties of the two readings are ${a} μm and ${c} μm. Find the standard uncertainty of the estimated thickness.`,
      'μm',result,[
        [a+c,'Adding the individual uncertainties treats them as aligned limits. Here the independent variances add.','uncertainty'],
        [c-a,'A minus sign in the thickness equation becomes positive when its sensitivity coefficient is squared.','sign'],
        [a*a+c*c,'This is the variance in square micrometers. Standard uncertainty uses the original length unit.','shape']],
      'The thickness has sensitivity coefficients +1 and −1 to the two readings.',
      'Add the two squared standard uncertainties and take the square root.',
      `The variance is ${a}² + (−${c})² = ${a*a+c*c} μm² because the sensors are independent. Its square root gives ${result} μm of standard uncertainty. A probability model would be needed to attach a coverage probability to any interval.`,
      {label:'Standard uncertainty',min:0,assumptions:'Model the readings as independent estimates with the given standard uncertainties. The datum is exact for this exercise. No coverage factor is requested.',source:uncertainty})
  },
  '12-03-exit':({b})=>{
    const depth=b?21:17,small=b?5:3,fits=b?7.5:4.5
    return calc(
      `A straight-sided channel has a closed end ${depth} mm below the top face. The shop has two cylindrical cutters and no corner relief is permitted. What is the smallest inside corner radius the shop can produce in plan view at the floor?`,
      'mm',fits/2,[
        [0,'A round tool cannot reach a sharp inside intersection while staying within both walls.','tool-access'],
        [fits,'The corner follows the radius of the cutting edge. The list specifies diameters.','radius'],
        [small/2,'The narrow cutter would leave this radius where it could reach. Its usable length falls short of the floor.','constraint']],
      'Check which tools can cut at the required depth.',
      'For a tool that reaches, the tightest unrelieved inside radius equals half its diameter.',
      `The ${small} mm tool stops short of the required ${depth} mm depth. The ${fits} mm cutter reaches the floor and leaves a minimum radius of ${fits}/2 = ${fits/2} mm.`,
      {label:'Minimum radius',min:0,source:cutter,figure:table(['Diameter (mm)','Usable reach (mm)'],[[small,depth-3],[fits,depth+4]],'Tool access from the top only.'),
        assumptions:'Ideal round cutters with parallel sides. The channel is wider than either cutter. Ignore deflection, tool wear and tolerance. The listed reach includes holder clearance.'})
  },
  '12-03-apply':({b})=>{
    const nominal=b?52:28,tol=b?.22:.18,width=b?42.8:19.6,offset=b?.32:.28
    const half=(nominal-tol-width)/2,wall=half-offset
    return calc(
      `A shop cuts a longitudinal groove in a blank of width ${nominal} ± ${tol} mm. The groove may be as wide as ${width} mm, and its center can shift by ${offset} mm to either side of the actual blank center. What is the thinnest side wall allowed by these limits?`,
      'mm',wall,[
        [half,'That wall is centered. Move the groove toward the side being inspected.','alignment'],
        [half-offset/2,'The two walls share the width remaining after cutting. Moving the groove then takes the full shift from one wall.','multiplicity'],
        [wall+tol/2,'The groove can reach maximum width in a blank at minimum width. Use both limits together.','extremes']],
      'Start with the narrowest blank and the widest cut, temporarily centered.',
      'Split the remaining width equally. Then shift the entire groove toward one wall.',
      `The total remaining width is ${fmt(nominal-tol)} − ${width} = ${fmt(2*half)} mm. Each centered wall would measure ${fmt(half)} mm. A center shift of ${offset} mm leaves ${fmt(wall)} mm on the thin side.`,
      {label:'Minimum wall',min:0,assumptions:'The groove and blank sides are straight and parallel. Treat the stated width limits and center shift as independent geometric bounds.',source:stack})
  },
  '12-03-debug':({b})=>{
    const finished=b?63:42,stock=b?.45:.35,tol=b?.18:.22,offset=b?.16:.10
    const width=finished+2*(stock+offset)+tol
    return calc(
      `A blank must finish at ${finished} mm wide. Each face needs at least ${stock} mm of stock. Rough width varies by ±${tol} mm, and the finish centerline can lie ${offset} mm off the blank center. Correct the order sheet by giving the smallest nominal rough width that always works.`,
      'mm',width,[
        [width-tol,'That width meets the removal requirement for a nominal blank. The supplier may deliver less total width.','extremes'],
        [width-stock,'Both machined faces need finishing stock, including the one that loses material to the center shift.','multiplicity'],
        [width+tol,'The supplier quotes the variation of the total width. Reserve it once, after accounting for the two sides.','range']],
      'Look at the thinner side of the narrowest blank with the finish center shifted as far as permitted.',
      'The per-side allowance is half the difference between minimum rough width and finished width, less the center shift. Require that to cover the finishing stock.',
      `Each side needs ${stock} + ${offset} = ${fmt(stock+offset)} mm before the possible shift. Minimum rough width must be ${fmt(width-tol)} mm. Add ${tol} mm of total width tolerance to order a nominal ${fmt(width)} mm blank.`,
      {label:'Nominal blank width',min:0,assumptions:'Finished width is exact for this calculation. Both faces are parallel. Center error can occur in either direction together with any allowed rough width.',source:stack,rel:0,abs:.001})
  },
  '12-04-exit':({b})=>{
    const predicted=b?431:251,measured=b?405:268,x=b?6:3,y=b?8:4
    const difference=Math.abs(predicted-measured),scale=Math.hypot(x,y)
    return calc(
      'A model predicts the travel of a miniature actuator. An independent measurement checks the prediction. Express their absolute difference in units of the combined standard uncertainty of that difference.',
      '',difference/scale,[
        [difference/(x+y),'A sum of uncertainty magnitudes would describe aligned limits. The comparison uses independent standard uncertainties.','uncertainty'],
        [scale,'This gives the combined uncertainty in micrometers. The requested result compares the discrepancy with that scale.','reference'],
        [difference,'That difference still has length units. Divide it by the standard uncertainty of the difference.','reference']],
      'Find the size of the residual and its uncertainty separately.',
      'Divide the absolute difference in travel by the root of the sum of the two uncertainty squares.',
      `The readings differ by ${difference} μm. The combined standard uncertainty is √(${x}² + ${y}²) = ${scale} μm. The scaled discrepancy is ${difference}/${scale} = ${fmt(difference/scale)}. A pass decision would require an acceptance criterion.`,
      {label:'Scaled discrepancy',min:0,figure:table(['Source','Travel (μm)','Standard uncertainty (μm)'],[['Prediction',predicted,x],['Measurement',measured,y]],'Separate estimates with independent errors.'),
        assumptions:'Treat the reported standard uncertainties as independent. Neither entry is a hard limit. Use the same units for both displacement readings.',source:uncertainty})
  },
} satisfies Checks
