import {drawing, ink, paper, wash, gray, motion, inside, path, circle, label, axis, arrow, span, type Drawing} from '../../Ink'

const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)
const xy=(x:number,y:number,r:number,t:number)=> <g>{arrow(x,y,r,y,gray,true,1.3)}{arrow(x,y,x,t,gray,true,1.3)}{label(r+14,y+5,'x',gray)}{label(x-15,t+6,'y',gray)}</g>
const space=(X:number,Y:number,k:number,x:number,y:number,z:number):[number,number]=>[X+Math.sqrt(3)*k*(y-x)/2,Y+k*((x+y)*.5-z)]
const xyz=(X:number,Y:number,k:number,x:number,y:number,z:number)=> <g>{arrow(X,Y,...space(X,Y,k,x,0,0),gray,true,1.25)}{arrow(X,Y,...space(X,Y,k,0,y,0),gray,true,1.25)}{arrow(X,Y,X,Y-k*z,gray,true,1.25)}{label(X-k*x*Math.sqrt(3)/2-12,Y+k*x/2+8,'x',gray)}{label(X+k*y*Math.sqrt(3)/2+12,Y+k*y/2+8,'y',gray)}{label(X-15,Y-k*z+6,'z',gray)}</g>

export default {
  1:drawing("Axial cut through the bore",
    "A plane through z cuts the spherical material into two shaded lobes. The bore is open from top to bottom with radius 1 cm. A dashed circle shows the original sphere of radius √5 cm.", 253, <>
    {path('M120 44A91.679 91.679 0 0 0 120 208Z M202 44A91.679 91.679 0 0 1 202 208Z',1.9,inside,wash)}
    {path('M120 44A91.679 91.679 0 0 1 202 44 M120 208A91.679 91.679 0 0 0 202 208',1.2,gray,'none','5 4')}
    {axis(161,13,161,233)}{label(145,27,'z',gray)}{span(161,202,121,139,'1 cm')}{path('M161 134H198',1,gray)}
    {label(332,69,'R = √5 cm')}{path('M232 68H279',1.2,gray)}{label(311,187,'Bore')}{path('M282 182L180 159',1.15,gray)}
  </>),
  4:drawing("Straight wire in space",
    "A segment runs from the origin to (1, 2, 2) m. The vertical z axis passes through its start. Coordinates are shown in an isometric projection. No mass element is indicated.", 258, <>
    {xyz(170,159,61,1.7,2.58,2.28)}
    {path('M170 159L222.828 128.5',4,inside)}{node(170,159)}{node(222.828,128.5)}{label(132,141,'t = 0')}{label(294,111,'(1, 2, 2) m')}
    {path('M222.828 134V250.5L117.172 189.5',1,gray,'none','4 4')}
  </>),
  6:drawing("Three sides around the field",
    "The triangle has vertices at (1, 1), (4, 1) and (1, 3). The entire perimeter is included. No edge has been moved onto a coordinate axis.", 242, <>
    {xy(67,205,357,15)}{path('M125 147H299L125 31Z',2,inside,wash)}
    {node(125,147)}{node(299,147)}{node(125,31)}
    {label(125,173,'(1, 1)')}{label(299,173,'(4, 1)')}{label(166,24,'(1, 3)')}
  </>),
  8:drawing("Saddle patch and footprint",
    "An oblique view shows the patch rising above a rectangle with x ranging from 0 to 1 and y from 0 to 2. The two bottom edges on the coordinate axes are shared by both. Dashes locate the elevated corner over its footprint.", 272, <>
    {path('M40 218H246L326 168H120Z M326 168V40',1.25,gray,'none','5 4')}
    {path('M40 218H246L326 40L120 168Z',1.8,inside,'none')}
    {[.25,.5,.75].map(t=><g key={t}>{path('M'+(40+206*t)+' 218l80 '+(-50-128*t)+' M'+(40+80*t)+' '+(218-50*t)+'l206 '+(-128*t),1.15,inside)}</g>)}
    {label(38,244,'O')}{label(244,245,'x = 1')}{label(78,160,'y = 2')}{label(216,64,'z = xy',inside)}{path('M226 71L239 105',1,inside)}{label(345,193,'Base',gray)}
  </>),
  14:drawing("Domain before the affine map",
    "The parameter region is the closed triangle in the positive u and v directions bounded by the axes and the line u + v = 1. No physical image or transformed coordinates are plotted.", 219, <>
    {arrow(106,174,349,174,gray,true,1.2)}{arrow(106,174,106,10,gray,true,1.2)}{path('M106 174H241L106 39Z',1.8,inside,wash)}
    {label(130,26,'v',gray)}{label(366,181,'u',gray)}{label(87,195,'0')}{label(242,196,'1')}{label(85,46,'1')}{label(281,95,'u + v = 1')}{path('M232 100L180 113',1,gray)}
  </>),
  18:drawing("Triangular signal region",
    "The base joins (0, 0) to (2, 0). Both sloping sides meet at (1, 1) above its midpoint. All coordinate distances use the same scale.", 220, <>
    {xy(91,162,364,16)}{path('M91 162H319L205 48Z',1.9,inside,wash)}{node(91,162)}{node(205,48)}{node(319,162)}
    {label(92,192,'(0, 0)')}{label(205,29,'(1, 1)')}{label(321,192,'(2, 0)')}
  </>),
  19:drawing("Triangular coating face",
    "An isometric view places the membrane corners at A = (0, 0, 0), B = (2, 0, 1) and C = (0, 3, 2) m. A thin dashed outline drops B and C to the xy plane.", 269, <>
    {path('M301.603 130V180L85.096 155V55',1.1,gray,'none','5 4')}{path('M301.603 180L215 230L85.096 155',1.1,gray,'none','5 4')}
    {path('M215 230L301.603 130L85.096 55Z',1.9,inside,wash)}{node(215,230)}{node(301.603,130)}{node(85.096,55)}{arrow(335,79,367,60,gray,true,1.3)}{arrow(335,79,303,60,gray,true,1.3)}{arrow(335,79,335,35,gray,true,1.3)}{label(377,59,'x',gray)}{label(292,59,'y',gray)}{label(335,24,'z',gray)}
    {label(354,121,'B (2, 0, 1)')}{label(93,34,'C (0, 3, 2)')}{label(225,256,'A (0, 0, 0)')}{label(81,231,'Units in m',gray)}
  </>),
  20:drawing("First-octant rim",
    "The three edges lie on the coordinate planes. The loop is viewed obliquely here. Traversal is specified counterclockwise when viewed from above along the negative z direction.", 259, <>
    {xyz(246,121,32,7,4.5,3.15)}{path('M79.723 217L329.138 169L246 57Z',2.3,inside,wash)}
    {path('M79.723 217L246 121L329.138 169 M246 121V57',1.1,gray,'none','4 4')}
    {label(111,61,'x + 2y + 3z = 6',inside)}{label(265,239,'CCW from +z',motion)}
  </>),
} satisfies Record<number,Drawing>
