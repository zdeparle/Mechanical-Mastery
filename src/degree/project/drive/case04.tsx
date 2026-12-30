import {text as t,section,example,numerical,decide} from '../../instruction'
import {drawing,paper,motion,ink,wash,gray,red,rect,arrow,span,label,path} from '../../figures/Ink'
import {shigley,type Study} from './study'

export default {
  goal:"Translate motor counts into carriage travel through a screw of known lead.",
  reading:shigley("8–1",422,423,"Compare pitch and lead on a screw with two starts. Trace one thread for a full revolution before translating the encoder count into travel."),
  lesson:section("How far does one encoder edge move the nut?",
    t("Trace a single helix around the feed screw. On a multi-start screw an adjacent crest may belong to a different helix. Its distance from the first crest is the pitch p. A nut restrained against rotation moves by the lead ℓ in one full turn."),
    t("With z starts, the lead is zp. At n revolutions per second the nut advances at ℓn. An ideal encoder on the screw supplies C counts per turn.","\\ell=zp,\\qquad v=\\ell n,\\qquad \\Delta x=\\ell/C"),
    t("A counter sees rotation. It cannot see axial play in the nut, twist between the encoder and the thread, or a lead error. Compare actual travel against an independent length reference.")),
  worked:example("The lead after a supplier change",
    "The original screw has one start and a 4 mm pitch. The replacement has two starts and a 3 mm pitch. The motor stays at 10 rev/s with no reduction. Compare the forward speeds.",
    [t("Use the advance per turn in each case. A smaller pitch can accompany a larger lead.","v_1=4(10)=40,\\quad v_2=2(3)(10)=60\\ {\\rm mm/s}"),
     t("The shaft still turns at 10 rev/s. Each turn now advances the nut 6 mm instead of 4 mm, so the carriage moves 50% faster at the same shaft speed.")],
    "Travel after ten complete turns is a useful check on the count scale."),
  calculation:numerical(
    "A two-start screw with 3 mm pitch drives the scanner directly. Its encoder records 2,400 counts per screw revolution. Assume rigid parts, zero backlash and a nut locked against rotation. How much forward travel corresponds to one count?",
    "Travel per count","μm",2.5,0.0001,"Track the same helix through one complete turn.",
    [t("Two starts give a 6 mm lead. The specification already counts the encoder edges.","\\Delta x=\\frac{6\\ {\\rm mm}}{2400}=0.0025\\ {\\rm mm}=2.5\\ \\mu{\\rm m}"),
     t("A thousand counts would advance this nut by 2.5 mm.")],
    "After 2,400 counts the nut should have moved 6 mm.",
    [[1.25,"That result uses one pitch where the motion requires a full lead."]]),
  judgment:decide(
    "The screw encoder reports an immediate reversal. A reference on the nut stays still for the first few counts. What observation would best distinguish lost motion from a constant scale error?",[
      ["Measure slope during a single long forward move.","This measures scale, but can miss a reversal gap."],
      ["Read the same screw encoder with a second display.","Both displays share the same mechanical blind spot."],
      ["Approach several target counts from both directions and measure actual displacement.","A direction-dependent offset at equal counts is evidence the count scale alone cannot explain."],
    ],2,"Choose a test that changes the side of contact.",
    [t("At the same indicated angle, a single-valued scale law predicts one displacement. A difference between directions suggests hysteresis, including play or frictional deflection.")],
    "Use several positions so a local lead error cannot dominate the comparison."),
  response:[
    "My encoder sits on the motor shaft, ahead of the coupling. A count then records motor angle. Travel inferred from that count assumes the intended drive ratio and screw lead, a coupling that transmits each turn and a nut that follows the thread.",
    "Put a scale beside the carriage and compare the same five motor turns in both directions. A wrong lead changes the travel per turn in either run. A period of motor rotation with little carriage motion just after reversal points to lost motion downstream of the encoder.",
  ],
  record:"Mark the encoder location on the drive drawing. Name the part of the motion chain that it leaves unobserved.",
  diagram:drawing("Two interleaved threads",
    "The encoder is directly coupled to a two-start screw. A nut is guided horizontally. An inset unrolled view distinguishes successive crests at 3 mm pitch and one full turn of a single thread.",233,<>
    {rect(18,57,72,43,paper,ink,3)}{label(54,83,'Count')}
    {rect(90,70,24,16)}{rect(114,64,268,28,paper)}
    {Array.from({length:12},(_,i)=><g key={i}>{path('M'+(116+20*i)+' 92l22 -28',2,i%2?gray:red)}</g>)}
    {rect(221,49,74,58,wash,ink,2)}{label(258,84,'Nut')}
    {rect(177,108,161,7)}{arrow(216,33,307,33,motion)}{label(261,20,'Travel',motion)}
    {path('M44 161H376 M44 206H376',1,gray)}
    {path('M55 206L155 161 M155 206L255 161 M255 206L355 161',2,red)}
    {path('M105 206L205 161 M205 206L305 161',1.6,gray,'none','6 3')}
    {span(155,205,146,158,'3 mm')}{label(285,227,'Unrolled threads',gray)}
  </>)
} satisfies Study
