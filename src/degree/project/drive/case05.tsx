import {text as t,section,example,numerical,decide} from '../../instruction'
import {drawing,paper,motion,ink,gray,rect,arrow,label,path,hub} from '../../figures/Ink'
import {shigley,type Study} from './study'

export default {
  goal:"Compare a belt and a feed screw by the travel each produces per motor turn.",
  reading:shigley("17–4",908,908,"Locate the pitch line in a toothed belt. Compare its length with a measurement on the outside of the belt."),
  lesson:section("Set speed at the belt pitch line",
    t("A return pulley guides the belt. The drive pulley advances it. When the two straight spans move in opposite directions, a head clamped to the upper span travels with that one span."),
    t("Let p be tooth pitch and N the number of pulley teeth. One revolution advances N pitches. For pulley speed n in revolutions per minute, ideal belt speed is","v=\\frac{Npn}{60}"),
    t("With pitch in mm the result is in mm/s. To compare the belt and screw at the same motor torque T, let s be carriage travel per motor turn after gearing. In a lossless drive at steady speed, one turn gives Fs = 2πT. Use metres for s and N·m for T.")),
  worked:example("Match travel without changing the software",
    "A belt pulley advances 80 mm per turn. The controller expects 5 mm per motor turn. What ideal reduction would keep its travel scale?",
    [t("Write motor revolutions per pulley revolution as i. The carriage advances 80/i mm per motor turn.","\\frac{80}{i}=5,\\qquad i=16"),
     t("The motor must turn 16 times for one pulley revolution.")],
    "Slowing the command alone does not correct the displacement per count."),
  calculation:numerical(
    "A carriage is fixed to one straight span of a timing belt. The drive pulley has 24 teeth at 5 mm pitch. The return pulley is free. With no tooth jump or elastic change, what drive pulley speed gives 100 mm/s of travel?",
    "Pulley speed","rpm",50,0.01,"One full pulley turn feeds as many pitches as there are teeth.",
    [t("A turn advances 24 × 5 = 120 mm along each run. Use just the span carrying the carriage.","n=\\frac{60(100)}{120}=50\\ {\\rm rev/min}"),
     t("The carriage covers 6,000 mm in one minute of continuous travel at this rate.")],
    "At 50 rev/min, one revolution takes 1.2 s.",
    [[25,"The head rides one span. The return span cannot double its travel."]]),
  judgment:decide(
    "The toothed belt follows the commanded tooth count. The head still falls behind as cable force rises, then returns when the force is removed. Which test most directly checks belt compliance?",[
      ["Hold the pulley angle and compare head position at several known pulls.","This measures displacement under load at a fixed drive coordinate."],
      ["Change the free pulley diameter and recount the drive teeth.","The drive pitch advance does not depend on the free pulley diameter."],
      ["Verify the motor speed on an unloaded return.","The symptom depends on force. An unloaded run can miss it."],
    ],0,"Hold the drive coordinate fixed while changing the suspected cause.",
    [t("Define the displacement between the belt clamp and a fixed scale. Include an independent check for movement of the frame and pulley mounts before attributing all of the displacement to the belt.")],
    "Keeping teeth engaged and holding exact position are distinct requirements."),
  response:[
    "Suppose two candidate drives advance 40 and 80 mm per motor turn at equal efficiency. The second moves twice as far for the same number of turns. At a fixed motor torque the available work per turn is the same, so its steady pull is half as large.",
    "I would keep the longer advance only if it still meets the peak pull requirement. At equal carriage speed it also cuts motor speed in half. Check the torque available at each actual speed before applying the comparison to a motor.",
  ],
  record:"Compare travel per motor turn and output force at the same motor torque before recommending a concept.",
  diagram:drawing("Carriage on the upper span",
    "Two toothed pulleys carry a continuous belt. A clamp moves to the right with the upper span. The drive has 24 teeth at 5 mm pitch. The idler is free.",210,<>
    {hub(83,110,42)}{hub(337,110,42)}
    {path('M83 65H337a45 45 0 1 1 0 90H83a45 45 0 1 1 0 -90Z',4)}
    {Array.from({length:23},(_,i)=><g key={i}>{path('M'+(89+i*11)+' 68v5 M'+(89+i*11)+' 152v-5',3,gray)}</g>)}
    {rect(166,42,88,31,paper,ink,3)}{label(210,62,'Clamp')}
    {arrow(164,26,273,26,motion)}{label(328,31,'100 mm/s',motion)}
    {arrow(252,135,168,135,motion)}
    {label(82,183,'Drive · 24T')}{label(82,202,'p = 5 mm',gray)}
    {label(338,183,'Idler')}
  </>)
} satisfies Study
