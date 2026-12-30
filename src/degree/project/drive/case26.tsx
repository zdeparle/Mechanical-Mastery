import {text as t,section,example,numerical,decide} from '../../instruction'
import {drawing,wash,gray,red,rect,label,path} from '../../figures/Ink'
import {shigley,type Study} from './study'

export default {
  goal:"Include worm-drive losses in a comparison of two scan station layouts.",
  reading:shigley("15–7",818,819,"Relate sliding at the mesh to heat rejection from the gearbox. Compare input power with useful output at the same duty."),
  lesson:section("A quiet right-angle drive adds a heat source",
    t("A right-angle worm reducer can clear a technician’s sightline to the sheet. It can also move a heat source closer to the optical path. A quiet short demonstration is poor evidence for the temperature at the end of a production block."),
    t("At steady speed let the reducer deliver mechanical power Pₒ with efficiency η. If the entire loss becomes heat in the housing, the rate of heat generation during the powered interval is","\\dot Q=P_{\\rm in}-P_o=P_o\\left(\\frac1\\eta-1\\right)"),
    t("Weight each operating state by its duration for an average heat load. Sheet temperature also depends on mounting, transient storage and airflow. Keep a reading at the sheet separate from a housing measurement.")),
  worked:example("The compact layout near the reader",
    "Two reducers each deliver 12 W. One has efficiency 0.80 and the other 0.60 at this duty. Compare the loss rates under the steady model.",
    [t("Equal output means different input powers. Subtract 12 W from each input.","\\dot Q_A=12/0.8-12=3\\ {\\rm W},\\quad\\dot Q_B=8\\ {\\rm W}"),
     t("The lower-efficiency unit releases 5 W more heat during operation.")],
    "Multiplying the efficiency difference by output power would miss the unequal inputs."),
  calculation:numerical(
    "A trial right-angle reducer delivers 18 W at efficiency 0.75 for 12 s of each 30 s scan cycle. Its losses are zero for the rest of the cycle. Treat all reducer loss as local heat. What is the mean heat generation rate over a complete cycle?",
    "Mean heat rate","W",2.4,0.001,"Find input power during motion, subtract output and apply the duty fraction.",
    [t("Input during motion is 24 W. Each powered interval deposits (24 − 18) × 12 = 72 J.","\\bar{\\dot Q}=\\frac{72\\ {\\rm J}}{30\\ {\\rm s}}=2.4\\ {\\rm W}"),
     t("The instantaneous loss is 6 W while the reducer is running.")],
    "Twelve seconds of 6 W and thirty seconds of 2.4 W give the same energy.",
    [[6,"That is the loss rate during motion. The requested mean includes the idle interval."]]),
  judgment:decide(
    "Technicians prefer the compact layout and its casing passes the housing temperature limit. Can the team close the scanner’s separate sheet-heating requirement?",[
      ["Only after establishing a bound on the sheet rise for the specified operating sequence.","The exposed surface has a separate thermal path and a separate limit."],
      ["Yes, the casing and sheet must reach the same temperature.","Conduction, airflow and radiation do not force the two temperatures to agree."],
      ["Yes, user preference establishes the acceptable temperature.","A preference cannot replace an independent limit."],
    ],0,"Where is the controlled temperature defined?",
    [t("Measure or bound the sheet hot spot over the repeated sequence, including the idle interval and sensor response. A casing limit can hold while a sheet limit is exceeded.")],
    "A successful workflow trial cannot close a missing thermal check."),
  response:[
    "The right-angle reducer may clear the technician’s sightline. I would verify that with the designated reader and all twelve marks, then run the same scan schedule with the reducer in its proposed position. An empty line of sight by itself does not meet the legibility requirement.",
    "The difference between input and output power is the steady rate of loss. It cannot by itself predict sheet temperature. For R5, measure the largest local sheet rise from its starting temperature, including repeats. If its uncertainty interval crosses 2 K, the thermal decision is still open.",
  ],
  record:"Keep the technician’s sightline and the thermal result in the same comparison. Record which measurement still controls the decision.",
  diagram:drawing("Thirty-second drive cycle",
    "Power is delivered for the first 12 seconds of each 30 second cycle. The output is 18 W when on and zero when idle. The reducer efficiency while on is 0.75.",216,<>
    {path('M69 23V154H388',1.5)}{rect(69,61,120,93,wash,gray)}
    {path('M69 61H189V154H369',2.4,red)}
    {label(58,66,'18',red,'end')}{label(44,25,'W')}
    {label(129,107,'Drive')}{label(273,108,'Idle')}
    {label(68,178,'0')}{label(189,178,'12')}{label(369,178,'30 s')}
    {label(211,205,'Output power',gray)}
  </>)
} satisfies Study
