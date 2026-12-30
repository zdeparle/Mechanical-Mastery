import {text as t,section,example,numerical,decide} from '../../instruction'
import {drawing,axis,paper,ink,gray,red,rect,arrow,span,label,hatch,path} from '../../figures/Ink'
import {shigley,type Study} from './study'

export default {
  goal:"Convert angular windup into an error at the pulley rim.",
  reading:shigley("4–2",175,175,"Read the expression for angular displacement of a round bar. Keep torque, length and the polar second moment in one unit system."),
  lesson:section("How much travel hides in shaft twist?",
    t("A motor encoder can lead the driven pulley under load even when every belt tooth stays in mesh. Mark the ends of the shaft before applying torque. The angular offset is the elastic twist between those marks."),
    t("For a uniform round shaft of length L with elastic shear modulus G and polar second moment J, let θ be in radians. A rigid pulley of pitch radius r converts the twist into arc travel along its pitch line.","\\theta=\\frac{TL}{GJ},\\qquad \\Delta x=r\\theta"),
    t("The sign reverses with torque. Calibrating out one constant angular offset will not remove windup when the cable load changes over the scan.")),
  worked:example("Choose where to read angle",
    "A shaft twists by 0.9 mrad under drive torque. The output pulley has a 32 mm pitch radius. Find the travel error if the controller reads the input end only.",
    [t("The milliradian is one thousandth of a radian. Use arc length at the pitch radius.","\\Delta x=32(0.0009)=0.0288\\ {\\rm mm}"),
     t("The missed travel is 28.8 μm.")],
    "A second encoder after the shaft could reveal this term while missing belt stretch."),
  calculation:numerical(
    "A uniform shaft carries a steady 0.64 N·m torque over a 200 mm length. Use G = 80,000 N/mm² and J = 1,000 mm⁴. A rigid 25 mm pitch radius pulley drives a taut belt. For small linear elastic twist and no slip, how far does the pulley rim lag the input prediction?",
    "Rim lag","μm",40,0.01,"Use N·mm for torque. Multiply the twist in radians by the pitch radius.",
    [t("The torque is 640 N·mm. The angular lag across the shaft is","\\theta=\\frac{640(200)}{80000(1000)}=0.0016\\ {\\rm rad}"),
     t("At 25 mm radius, the missed arc is 0.040 mm or 40 μm.")],
    "A pitch radius half as large would give half the lag at this same torque.",
    [[0.04,"That number is in millimeters. Give the corresponding micrometers or type 0.04 mm."]]),
  judgment:decide(
    "A second encoder is added directly to the pulley. The two shaft encoders agree after compensating elastic twist, but the head still lags under load. Where should the next independent measurement be taken?",[
      ["At the motor current command.","The current command does not measure belt or clamp displacement."],
      ["At the head relative to the bed.","This closes the measurement chain across the belt and the carriage clamp."],
      ["On a duplicate readout of the motor encoder.","That leaves the same unobserved load path."],
    ],1,"Follow the load path beyond the last angular sensor.",
    [t("Two rotary encoders can agree on the shaft behavior and still leave the belt, clamp or supporting structure unmeasured. A bed-referenced head measurement spans those elements.")],
    "Vary torque in both directions to tell a fixed scale offset from compliance."),
  response:[
    "Put one angular reference on each end of the loaded shaft. Their difference measures twist. With the angles in radians, multiplying that difference by the pitch radius gives the corresponding change in rim position.",
    "To isolate belt stretch, compare motion at the driven rim with motion at the carriage along the belt path and check for slip. To isolate frame motion, compare the pulley housing with the independent base. Reusing total carriage lag as one of these components would count part of the loss twice.",
  ],
  record:"Mark the beginning and end of every compliance term on the drive sketch. Identify the sensor pair that could measure each one.",
  diagram:drawing("Encoder upstream of the flexible shaft",
    "An encoder measures the left shaft end. A 200 mm shaft transmits torque to a pulley on the right. The pulley radius is 25 mm and the belt leaves its upper edge.",218,<>
    {rect(43,98,284,22)}{rect(23,81,66,57,paper,ink,4)}{label(56,115,'Input')}
    {rect(311,53,43,110)}{hatch(316,52,33,16)}{hatch(316,149,33,16)}
    {axis(94,109,386,109)}{path('M313 48H405',4)}
    {path('M127 141 C150 142 151 74 124 75 C108 76 108 89 108 94',2,red)}
    {arrow(108,85,108,95)}{label(170,67,'0.64 N·m',red)}
    {path('M370 53h24 M370 109h24 M382 53V109 M379 61l3 -8 3 8 M379 101l3 8 3 -8',1,gray)}
    {label(330,31,'r = 25 mm')}{span(89,311,195,139,'200 mm')}
  </>)
} satisfies Study
