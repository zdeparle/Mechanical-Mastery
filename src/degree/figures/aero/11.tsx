import {drawing,arrow,axis,label,path,gray,inside,motion,type Figures} from '../Ink'
function probe(total:string,stat:string){
  return <>
    {path('M107 113Q108 88 136 88H246 M258 88H401 M107 139Q108 164 136 164H246 M258 164H401',2)}
    {path('M107 113H401 M107 139H401',2)}
    {path('M107 113Q111 93 136 93H246V88 M258 88V93H401 M107 139Q111 159 136 159H246V164 M258 164V159H401',1.05,gray)}
    {path('M109 110H401 M109 142H401',1,gray)}
    {axis(81,126,409,126)}
    {[87,126,165].map(y=><g key={y}>{arrow(12,y,89,y,motion,true,1.7)}</g>)}
    {path('M252 86V54H283',1.05,inside)}
    {label(306,43,'Side port',inside)}{label(316,72,stat,inside)}
    {path('M115 125L176 195H203',1.05,inside)}
    {label(249,200,'Total',inside)}
    {label(332,200,total,inside)}
  </>
}

export default {
  'example-1':drawing("Two pressures in a probe section",
    "A stream at Mach 0.40 meets the open nose of an ideal Pitot-static probe. The nose communicates with the central total-pressure passage. Side ports communicate with a separate static passage at 100 kPa absolute.",252,<>
    {probe('pₜ','100 kPa abs')}
    {label(82,47,'M = 0.40',motion)}
    {label(210,238,'Separate passages · schematic',gray,'middle',14)}
  </>),
  'problem-3':drawing("Two gauge channels on one probe",
    "The probe faces the incoming stream. The nose channel reads 25 kPa gauge and the side channel reads 0 kPa gauge. The same atmosphere at 100 kPa serves both as their reference.",243,<>
    {probe('25 kPa','0 kPa')}
    {label(115,47,'Gauge readings')}
    {label(210,230,'Atmosphere 100 kPa',gray)}
  </>),
} satisfies Figures
