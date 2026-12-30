import {drawing, ink, paper, wash, gray, inside, path, rect, circle, label, arrow, type Drawing} from '../../Ink'

const surface=(x:number,b:number,y:number)=> <g>{path('M'+x+' '+y+'H'+b,1.5,inside)}{[x+20,b-50].map(k=><g key={k}>{path('M'+k+' '+(y+5)+'h28m-19 5h10',1.2,inside)}</g>)}</g>
const dot=(x:number,y:number)=>circle(x,y,3,ink)
const bodyCell=(x:number,y:number)=><g transform={'translate('+x+' '+y+')'}>{path('M0 126L54 110H146 M54 110V18',1.2,gray,'none','4 4')}{path('M0 34H92V126H0Z M0 34L54 18H146V110L92 126 M92 34L146 18',1.65)}{path('M0 126L146 18',2.15,inside)}{[[0,34],[92,34],[0,126],[92,126],[54,18],[146,18],[54,110],[146,110]].map(([a,b],i)=><g key={i}>{circle(a,b,6,paper,i===6?gray:ink,1.8)}</g>)}{circle(73,72,5.5,inside,inside)}</g>

export default {
  1:drawing("One exchange cycle",
    "Start with 10.0 L. Withdraw 2.0 L of the current mixture, then add 2.0 L of 0.040 mol/L feed and mix. This same exchange cycle happens twice.", 197, <>
    {rect(134,89,152,57,wash,wash)}{path('M134 62V147H286V62',2)}{surface(134,286,89)}
    {arrow(139,119,42,119,inside,true)}{label(78,76,'1. Remove')}{label(78,99,'2.0 L')}
    {path('M364 60H221',2,inside)}{arrow(221,60,221,109,inside,true)}
    {label(319,24,'2. Add 2.0 L')}{label(319,48,'0.040 mol/L',inside)}
    {label(210,132,'10.0 L')}{label(209,179,'3. Mix')}
  </>),
  2:drawing("Two readings and a later query",
    "The record has concentrations of 6.0 mmol/L at 15 minutes and 2.4 mmol/L at 55 minutes. The later request is at 75 minutes. Recording starts after aging has already begun.", 203, <>
    {arrow(63,152,390,152,gray,true,1.4)}{arrow(63,152,63,18,gray,true,1.4)}
    {path('M63 50H120V152 M63 111.2H272V152 M348 45V152',1.25,gray,'none','5 5')}
    {circle(120,50,5,inside,inside)}{circle(272,111.2,5,inside,inside)}
    {label(33,56,'6.0')}{label(33,117,'2.4')}{label(63,179,'0')}{label(120,179,'15')}{label(272,179,'55')}{label(348,179,'75')}{label(390,179,'min')}{label(117,25,'mmol/L',inside)}{label(348,27,'Query')}
  </>),
  3:drawing("Gas at two volumes",
    "The initial state is at equilibrium in volume V. The second state has the same temperature and double the volume before any appreciable reaction.", 183, <>
    {rect(39,45,91,77,wash)}{rect(207,45,182,77,wash)}
    {label(84,89,'V')}{label(298,89,'2V')}{arrow(140,83,197,83,gray,true)}
    {label(210,25,'Same T')}{label(84,152,'Equilibrium')}{label(298,152,'Before reaction')}
  </>),
  9:drawing("Central atom in the proposed ion",
    "X has a lone pair, a single bond to one oxygen and double bonds to the other two. Outer lone pairs are omitted to emphasize the specified bonds. The bracket charge applies to the whole ion.", 200, <>
    {path('M210 100V36 M210 100L144 149 M210 100L276 149',1.9)}
    {path('M210 110L149 156 M210 110L271 156',1.9)}
    {[ [210,35],[143,154],[277,154] ].map(([x,y],i)=><g key={i}>{circle(x,y,15)}{label(x,y+5,'O')}</g>)}
    {circle(210,104,16,wash,inside)}{label(210,109,'X',inside)}{dot(205,131)}{dot(215,131)}
    {path('M112 14H101V183H112 M308 14H319V183H308',1.6)}{label(337,28,'−')}
  </>),
  13:drawing("Cooling at fixed volume",
    "Initially the total pressure is 120 kPa and water contributes 18 kPa. The rigid vessel cools from 330 to 300 K. The tabulated equilibrium pressure of water at 300 K is 3.50 kPa.", 220, <>
    {rect(24,54,150,93,wash,ink,7)}{rect(246,54,150,93,wash,ink,7)}
    {label(99,37,'330 K')}{label(321,37,'300 K')}{arrow(182,100,236,100,gray,true)}
    {label(99,87,'Total 120 kPa')}{label(99,120,'Water 18 kPa')}{label(321,105,'Total ?')}
    {label(321,176,'Vapor pressure')}{label(321,199,'3.50 kPa',inside)}
  </>),
  17:drawing("Heating and melting stages",
    "A 0.400 kg sample starts at 270 K as a solid, melts fully at 290 K and ends as a liquid at 305 K. The source delivers 80.0 kJ overall. The stages are labels without energy scales.", 176, <>
    {[70,210,350].map((x,i)=><g key={i}>{rect(x-52,56,104,75,wash,ink,5)}{label(x,86,['Solid','Melting','Liquid'][i])}{label(x,114,['270 K','290 K','305 K'][i])}</g>)}
    {arrow(123,93,158,93,inside,true)}{arrow(263,93,298,93,inside,true)}{label(210,31,'Source total 80.0 kJ',inside)}
  </>),
  18:drawing("Two separate acid additions",
    "The starting concentrations apply to each of HA and A⁻ in its own solution. P has 20 mL at 0.20 mol/L each, Q has 60 mL at 0.10 mol/L each. A separate 5.0 mmol of H⁺ goes to each.", 240, <>
    {[114,306].map((x,i)=><g key={x}>{rect(x-71,163-i*54,142,27+i*54,wash,wash)}{path('M'+(x-72)+' 90v101h144V90',1.8)}{surface(x-71,x+71,163-i*54)}
    {label(x,25,'5.0 mmol H⁺',inside)}{arrow(x,38,x,82,inside,true)}{label(x,i?163:146,i?'Q · 60 mL':'P · 20 mL')}{label(x,219,i?'0.10 mol/L each':'0.20 mol/L each')}</g>)}
  </>),
  19:drawing("Total current history",
    "The measured total current rises linearly from 2.0 mA at time zero to 8.0 mA at 600 seconds. No charge fraction is applied to this trace.", 191, <>
    {arrow(87,140,385,140,gray,true,1.25)}{arrow(87,140,87,15,gray,true,1.25)}
    {path('M87 36H342V140',1.2,gray,'none','4 5')}{path('M87 114L342 36',2.6,inside)}{circle(87,114,4,inside,inside)}{circle(342,36,4,inside,inside)}
    {label(43,42,'8.0 mA')}{label(43,120,'2.0 mA')}{label(87,168,'0')}{label(342,168,'600 s')}
  </>),
  20:drawing("Sites in one body-centered cell",
    "An oblique view shows sites at the eight corners and at the body center. The marked diagonal runs from one corner through the center to the opposite corner. Dots indicate sites, without a scale for atomic radii.", 189, <>
    {bodyCell(73,26)}
    {path('M187 67.67L237 43H254',1.25,inside)}{label(323,49,'Body diagonal',inside)}
    {label(316,104,'Cell sites')}{label(316,129,'Radii NTS',gray)}
  </>),
} satisfies Record<number,Drawing>
