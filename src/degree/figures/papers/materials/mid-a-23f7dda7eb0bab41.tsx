import {drawing, ink, paper, wash, red, gray, motion, inside, path, rect, circle, label, axis, arrow, span, type Drawing} from '../../Ink'

const xy=(x:number,y:number,r:number,t:number)=> <g>{arrow(x,y,r,y,gray,true,1.3)}{arrow(x,y,x,t,gray,true,1.3)}{label(r+14,y+5,'x',gray)}{label(x-15,t+6,'y',gray)}</g>
const reading=(x:number,y:number,known=true)=>known?circle(x,y,4.3,inside,inside):path('M'+x+' '+(y-6)+'l6 6 -6 6 -6 -6Z',2,red,paper)
const coupling=(x:number,y:number)=><g>{rect(x,y-25,38,50,wash,ink,4)}{circle(x+19,y,8)}{axis(x+8,y,x+30,y)}</g>
const layers=(x:number,y:number,a:number,b:number,c:number)=><g>{rect(x,y,a,c,wash)}{rect(x+a,y,b,c,paper)}{path('M'+(x+a)+' '+y+'v'+c,2.15,inside)}</g>

export default {
  1:drawing("Link and end fittings",
    "The 800 mm straight link carries 12 kN in tension. The two end fittings contribute 0.18 mm of travel together at this load. The drawing is schematic and only the axial length is dimensioned.", 203, <>
    {rect(110,74,200,30,wash)}{coupling(72,89)}{coupling(310,89)}
    {arrow(72,89,12,89)}{arrow(348,89,408,89)}
    {label(41,68,'12 kN',red)}{label(378,68,'12 kN',red)}{span(110,310,39,62,'800 mm')}
    {path('M91 118V144H329V118',1.25,inside)}
    {label(210,170,'Fittings together 0.18 mm',inside)}
  </>),
  2:drawing("Scattering geometry",
    "The incoming ray runs horizontally to the right. The outgoing ray makes the measured angle 2θ of 60.0 degrees with its forward continuation. Parallel strokes represent the indexed planes with spacing schematic.", 243, <>
    {path('M83 211.258L368 46.713 M83 229.258L368 64.713 M83 193.258L368 28.713',1.4,gray)}
    {path('M185 152.368H395',1.25,ink,'none','6 4')}
    {arrow(20,152.368,185,152.368,inside,true)}{arrow(185,152.368,255,31.124,inside,true)}
    {path('M256 152.368A71 71 0 0 0 220.5 90.88',1.8,red)}
    {label(83,133,'0.150 nm',inside)}{label(337,131,'2θ = 60.0°',red)}{label(323,196,'(220)')}
    {path('M319 173L277 117.252',1.15,gray)}
  </>),
  4:drawing("Load and crystal directions",
    "All three directions lie in the cubic x-y plane. The load points along [1, 2, 0], the plane normal along [1, 1, 0], and positive slip along [1, −1, 0]. Arrow lengths are arbitrary.", 262, <>
    {xy(85,144,379,17)}
    {arrow(85,144,139,36,red)}{arrow(85,144,156,73,inside,true)}{arrow(85,144,165,224,motion,true)}
    {label(237,34,'Load [1, 2, 0]',red)}{label(259,79,'Normal [1, 1, 0]',inside)}{label(264,230,'Slip [1, −1, 0]',motion)}
  </>),
  5:drawing("Two diffusion layers",
    "Left and right face concentrations are 10 and 2 mol/m³. The 1.0 mm layer has twice the diffusivity of the 2.0 mm layer. The unknown concentration is at their common interface.", 238, <>
    {layers(90,72,80,160,83)}{span(90,170,43,67,'1.0 mm')}{span(170,330,43,67,'2.0 mm')}
    {label(46,107,'10')}{label(46,132,'mol/m³')}{label(374,107,'2')}{label(374,132,'mol/m³')}
    {label(130,119,'2.0')}{label(250,119,'1.0')}
    {path('M170 157V175',1.3,inside)}{label(170,192,'Interface',inside)}{label(210,222,'Diffusivity in 10⁻¹⁰ m²/s',gray)}
  </>),
  7:drawing("End-quench stations",
    "The bar is measured from its cooled left end. At 8 mm the reported hardness is 52 HRC. At 20 mm the reported hardness is 40 HRC. The bar section is schematic.", 194, <>
    {rect(68,73,320,44,wash)}{path('M68 71V119',4,inside)}
    {path('M68 119V138 M172 52V138 M328 52V138',1.25,gray,'none','5 4')}{reading(172,95)}{reading(328,95)}
    {label(70,37,'Cooled',inside)}{label(172,37,'52 HRC')}{label(328,37,'40 HRC')}
    {label(68,158,'0')}{label(172,158,'8 mm')}{label(328,158,'20 mm')}
  </>),
  11:drawing("Two diffusion depths",
    "Depth is measured rightward from the exposed surface. The earlier observation lies 0.30 mm in and has η = 0.50. The later target lies 0.90 mm in and has η = 0.75.", 205, <>
    {rect(56,53,332,98,wash,wash)}{path('M56 53V151 M56 53H388 M56 151H388',1.8)}
    {path('M147 53V151 M329 53V151',1.25,gray,'none','5 4')}
    {label(64,31,'Surface')}{label(147,97,'η = 0.50',inside)}{label(329,97,'η = 0.75',inside)}
    {label(147,131,'2.00 h')}{label(329,131,'Target')}{label(56,181,'0')}{label(147,181,'0.30 mm')}{label(329,181,'0.90 mm')}
  </>),
  12:drawing("Alloy mass partition",
    "Widths represent masses. Alpha contains 1.40 kg of alloy and has 14.0% B by mass. The remaining 0.60 kg is beta with an unknown assay. The overall assay is 32.0% B by mass.", 171, <>
    {layers(35,55,245,105,77)}{label(156,88,'α · 1.40 kg')}{label(156,115,'14.0% B')}{label(332,83,'β')}{label(332,113,'0.60 kg')}{label(210,32,'By mass · 32.0% B overall')}
  </>),
} satisfies Record<number,Drawing>
