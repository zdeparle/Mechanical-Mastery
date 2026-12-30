import {text as t,section,example,numerical,decide} from '../../instruction'
import {drawing,axis,paper,motion,ink,wash,gray,red,circle,rect,arrow,label,hatch,path} from '../../figures/Ink'
import {shigley,type Study} from './study'

export default {
  goal:"Turn a scanning duty into a force, speed and power specification.",
  reading:shigley("1–18",34,35,"Begin at the driven member. Find which facts a designer must have before choosing a motor or reduction ratio."),
  lesson:section("What must the drive deliver at the carriage?",
    t("A motor can draw current while a jammed bridge stands still. The head feels a force but receives no mechanical work until it moves. A drive specification needs both the force at the head and the speed at which it must act."),
    t("At steady speed on a horizontal guide, the forward force balances drag. Over travel x the drive does work Fx. Dividing by the elapsed time gives the carriage power. Efficiency η relates that delivered power to the mechanical input to the transmission.","P_{\\rm head}=Fv,\\qquad P_{\\rm in}=\\frac{Fv}{\\eta}"),
    t("Put both quantities on a duty chart. The largest force can occur just after reversal, while the largest power may occur on the fast return. A motor chosen from average power alone can stall on the first ramp.")),
  worked:example("Two legs of a scan",
    "At constant speed, a scan pulls 14 N at 50 mm/s. A return pulls 8 N at 160 mm/s. Which leg demands more power at the carriage?",
    [t("Convert both speeds to metres per second. Use the magnitudes because the traction and velocity reverse together.","P_s=14(0.050)=0.70\\ {\\rm W},\\quad P_r=8(0.160)=1.28\\ {\\rm W}"),
     t("The return requires more power. The outward leg still demands the larger force.")],
    "A signed drag force would give negative power. Here we are calculating what the drive supplies."),
  calculation:numerical(
    "A level bridge moves right at a constant 75 mm/s against 22 N of total drag. The transmission delivers 80% of its shaft input to the bridge. What mechanical input power must the motor deliver during this interval? Ignore acceleration.",
    "Shaft power","W",2.0625,0.001,"Draw the power boundary around the transmission. Which side loses energy?",
    [t("At the load the required power is 22 × 0.075 = 1.65 W. Only 0.80 of the shaft input reaches the load.","P_{\\rm shaft}=\\frac{1.65}{0.80}=2.0625\\ {\\rm W}"),
     t("The transmission dissipates 0.4125 W at this operating point.")],
    "Multiply the input by 0.80 to recover 1.65 W at the head.",
    [[1.65,"That is the power delivered after transmission losses."]]),
  judgment:decide(
    "The chosen motor meets the steady traverse rating. At each reversal the drive current reaches its limit before the carriage gets up to speed. Which addition to the specification addresses that observation?",[
      ["The average watts over an entire shift.","Averaging hides the short interval in question."],
      ["Peak torque and its duration over the acceleration ramp.","Current limits can constrain torque even at very low speed."],
      ["The number of pixels acquired per sheet.","Pixel count alone gives neither mass nor acceleration."],
    ],1,"Which input can reach a limit near zero shaft speed?",
    [t("A short ramp must supply the rate of change of momentum as well as drag. Reflect the moving inertia through the actual ratio, include the rotating parts and compare the time trace to the available torque.")],
    "Name the duration whenever you quote a peak rating."),
  response:[
    "My drawing has three measurement points. Voltage times current at the controller input gives electrical power on a DC supply. Torque times angular speed at the motor shaft gives shaft power. Pull times carriage speed gives the rate of work at the carriage.",
    "At a reversal, the carriage can be stationary while the motor still has to supply torque. Before choosing a ratio I would ask for the acceleration history, reflected inertia, peak current duration and how often the move repeats. A steady power reading misses all four.",
  ],
  record:"State where each power is measured. Add the missing reversal data you would ask for before freezing the ratio.",
  diagram:drawing("Power boundary at the moving head",
    "A transmission drives a carriage to the right at 75 mm/s. Drag is 22 N to the left. The shaft input is upstream of a transmission with efficiency 0.80.",194,<>
    {rect(33,119,353,12)}{hatch(48,131,35,10)}{hatch(336,131,35,10)}
    {rect(43,66,110,50,paper,ink,4)}{label(98,96,'η = 0.80')}
    {path('M13 86H43V96H13 M153 86H276V96H153',1.5,ink,wash)}
    {axis(9,91,41,91)}{axis(155,91,270,91)}{rect(270,59,87,55,wash,ink,3)}{circle(285,114,5)}{circle(341,114,5)}
    {label(314,91,'Head')}{arrow(258,42,357,42,motion)}{label(309,28,'75 mm/s',motion)}
    {arrow(270,72,182,72)}{label(219,59,'22 N',red)}
    {path('M25 96 V155 H54',1,gray)}{label(60,161,'Shaft input',gray,'start')}
    {label(310,161,'Guide',gray)}
  </>)
} satisfies Study
