import {text as t,section,example,numerical,decide} from '../../instruction'
import {drawing,paper,motion,ink,wash,red,circle,arrow,label,path} from '../../figures/Ink'
import {shigley,type Study} from './study'

export default {
  goal:"Relate ball bearing rating life to operating hours without mistaking a percentile for a guarantee.",
  reading:shigley("11–3",580,581,"Track whether the life unit is entire revolutions or millions of revolutions. Keep the population reliability attached to the rating."),
  lesson:section("What does a bearing rating promise?",
    t("A short qualification run can detect a badly seated bearing. It cannot show how many units from the same population will survive years of operation. For a specified population and conditions, L₁₀ is the life associated with 90% survival."),
    t("Use an ideal radial ball bearing with constant equivalent dynamic load P and basic dynamic rating C referenced to one million revolutions. At constant n rpm, its basic rating life in hours is","L_{10,h}=\\frac{10^6}{60n}\\left(\\frac{C}{P}\\right)^3"),
    t("This model describes continuous rotation under the stated rating conditions. Check the actual reversal amplitudes, lubrication and installation before using a catalog rating for a reciprocating scanner shaft.")),
  worked:example("A shorter test at higher speed",
    "Two identical rotating fixtures have the same equivalent load. One runs at 300 rpm and the other at 450 rpm. In the basic load-life model, compare their rating lives in turns and in hours.",
    [t("The speed change leaves C/P unchanged. Each hour on the second rig accumulates more revolutions.","\\frac{L_{10,h,2}}{L_{10,h,1}}=\\frac{300}{450}=\\frac{2}{3}"),
     t("The model gives equal lives in revolutions and a shorter life in hours at 450 rpm.")],
    "If higher speed changes temperature or lubrication, that simple comparison may no longer hold."),
  calculation:numerical(
    "A continuous-rotation test fixture uses a ball bearing with C = 2.4 kN at one million revolutions. Its constant equivalent radial load is 0.60 kN. At 400 rpm under basic rating conditions, find L₁₀ in operating hours. Use exponent 3.",
    "Basic rating life","h",2666.6666666666665,0.1,"Find the rated number of turns first. Count how many turns occur in an hour.",
    [t("The load ratio is 4. Cubing it gives 64 million revolutions. The fixture makes 24,000 revolutions per hour.","L_{10,h}=\\frac{64(10^6)}{60(400)}=2666.67\\ {\\rm h}"),
     t("This is a population rating for the stated model.")],
    "Multiplying by 400 rev/min and 60 min/h recovers the revolutions.",
    [[160000,"That is the duration in minutes. Divide by 60 to report hours."]]),
  judgment:decide(
    "Two identical bearings are required for operation. At a specified time each has a survival probability of 0.90. What is the pair survival probability if the two life events are independent?",[
      ["0.90 because the two have equal ratings.","Equal individual probabilities do not make the failure events identical."],
      ["0.81 because both must survive.","The probability of the intersection is the product under independence."],
      ["0.99 because either bearing can carry the system.","The stated system needs both bearings."],
    ],1,"Write down the success event for the assembly.",
    [t("Independence gives 0.90 × 0.90. Common debris, heat or installation errors would require a different dependence model.")],
    "Keep individual component reliability separate from a system claim."),
  response:[
    "For example, 900 rpm for 20 minutes is 18,000 turns. Ten such runs give 180,000 turns in 3⅓ operating hours. Record each run’s speed and equivalent bearing load. Count idle time separately.",
    "A short run may reveal a mounting fault. It gives little evidence about the lower tail of a fatigue-life distribution. A scanner that repeatedly reverses over a short arc can also exercise a different contact region from continuous full rotations.",
  ],
  record:"Record the assumed duty in turns and hours. Explain which effects the simulated qualification run cannot reproduce.",
  diagram:drawing("Continuous rotation on the test fixture",
    "A single radial test bearing sees a steady equivalent 0.60 kN load. The shaft rotates at 400 rpm. The rating C is 2.4 kN.",222,<>
    {circle(155,124,81,wash)}{circle(155,124,69,paper)}{circle(155,124,46,wash)}{circle(155,124,33,paper)}
    {Array.from({length:10},(_,i)=><g key={i}>{circle(155+57.5*Math.sin(i*Math.PI/5),124+57.5*Math.cos(i*Math.PI/5),10.5,wash)}</g>)}
    {arrow(155,9,155,40)}{label(181,24,'P = 0.60 kN',red,'start')}
    {path('M134 136A24 24 0 1 1 177 134',1.5,motion,'none','5 3')}{arrow(179,126,177,134,motion)}
    {label(258,106,'400 rpm',motion,'start')}{label(258,147,'C = 2.4 kN',ink,'start')}
  </>)
} satisfies Study
