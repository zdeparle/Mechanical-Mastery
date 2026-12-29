import {drawing,arrow,axis,circle,hatch,label,path,rect,gray,ink,inside,red,wash,type Figures} from '../Ink'
/** All arrows run from the open hole toward its wall. Magnitudes vary as cos(theta). */
function contact(x:number,y:number,r:number,beta:number){
  const arc=beta*Math.PI/180
  return <>
    {path(`M${x+r*Math.cos(arc)} ${y-r*Math.sin(arc)}A${r} ${r} 0 0 1 ${x+r*Math.cos(arc)} ${y+r*Math.sin(arc)}`,2.7,red)}
    {[-2,-1,0,1,2].map(j=>{
      const a=j*arc/(beta===90?3:2),c=Math.cos(a),s=Math.sin(a),tail=r*(1-.62*c)
      return <g key={j}>{arrow(x+tail*c,y+tail*s,x+r*c,y+r*s,red,false,1.45)}</g>
    })}
  </>
}

export default {
  'example-1':drawing("Projected width and net section of a lug",
    "The loaded bore of radius 10 mm interrupts a 50 mm wide strip. A dashed transverse section crosses both ligaments. The resultant points along the centerline. The material is 8 mm thick.",255,<>
    {path('M72 25H232A95 95 0 0 1 232 215H72L81 200L72 185Z',1.65,ink,wash)}
    {circle(232,120,38)}
    {axis(48,120,391,120)}
    {path('M232 18V82 M232 158V221',2,inside,'none','5 3')}
    {path('M229 49H175',1,inside)}{label(169,54,'Section',inside,'end')}
    {path('M232 120L205.13 93.13 M215 96L205.13 93.13L208 103 M205 93L175 82H154',1.2)}
    {label(148,87,'10 mm',ink,'end')}
    {arrow(270,120,401,120)}{label(365,105,'12 kN',red)}
    {path('M39 25H66 M39 215H66 M44 25V215 M41 33L44 25L47 33 M41 207L44 215L47 207',1,gray)}
    <g transform="translate(28 120) rotate(-90)">{label(0,0,'50 mm')}</g>
    {label(200,243,'Thickness 8 mm · outline schematic',gray,'middle',14)}
  </>),
  'example-3':drawing("Two contact arcs in the same bore",
    "Viewed from the face, each hole has radius 10 mm. Outward radial pressure covers 90° above and below the positive x axis on the left and 45° above and below it on the right. The arrows in each bore are scaled to its own peak.",276,<>
    {[105,315].map((x,i)=><g key={x}>
      {rect(x-95,18,190,186,wash,ink,4)}{circle(x,111,74)}
      {axis(x-86,111,x+89,111)}
      {i===1?path(`M${x+52.33} 58.67L${x} 111L${x+52.33} 163.33`,1.2,gray,'none','4 3'):axis(x,30,x,193)}
      {contact(x,111,74,i?45:90)}
      {arrow(x-62,99,x-17,99,gray,true,1.35)}{label(x-43,84,'+x',gray)}
      {label(x,230,i?'β = 45°':'β = 90°')}
    </g>)}
    {label(210,260,'Arrows relative to each peak',gray,'middle',14)}
  </>),
  'problem-2':drawing("Radial pressure on the right semicircle",
    "A circular bore of radius 15 mm is loaded only on its right half. Arrows radiate outward and their lengths follow cosine of the angle from positive x. The rightward resultant is 12 kN.",253,<>
    {rect(16,15,257,225,wash,ink,4)}
    {circle(145,128,94)}
    {axis(27,128,398,128)}{axis(145,23,145,233)}
    {path('M145 128L192 46.59',1,gray,'none','4 4')}
    {path('M178 128A33 33 0 0 0 161.5 99.42',1.4,inside)}
    {label(165,121,'θ',inside)}
    {contact(145,128,94,90)}
    {label(97,119,'Free',gray)}
    {label(347,54,'p₀ cos θ',red)}
    {path('M210 61L253 49H293',1,red)}
    {label(349,119,'+x',gray)}
    {label(345,168,'Resultant',gray)}
    {label(345,191,'+12 kN',red)}
  </>),
  'assignment':drawing("Bore loading and a sharp clamp",
    "A lug 54 mm wide has a bore radius of 12 mm. Half-bore loading acts radially outward on the right and gives an 18 kN positive x resultant. The sharp fixed boundary is on the left. Outline and length are schematic.",267,<>
    {hatch(30,20,18,220)}
    {path('M48 22H236A108 108 0 0 1 236 238H48Z',1.65,ink,wash)}
    {circle(236,130,48)}
    {axis(19,130,402,130)}
    {contact(236,130,48,90)}
    {path('M236 130L202 96 M211 99L202 96L205 105 M202 96L168 82H143',1.15)}
    {label(136,87,'12 mm',ink,'end')}
    {path('M56 22H98 M56 238H98 M66 22V238 M63 30L66 22L69 30 M63 230L66 238L69 230',1,gray)}
    <g transform="translate(85 130) rotate(-90)">{label(0,0,'54 mm')}</g>
    {label(383,118,'+x',gray)}
    {label(201,197,'Resultant +18 kN',red)}
    {label(210,259,'Schematic · 10 mm thick',gray,'middle',14)}
  </>),
} satisfies Figures
