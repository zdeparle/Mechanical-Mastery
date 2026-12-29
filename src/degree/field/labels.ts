import {methods,type Activity} from './analysis'

/** The same comparison rule can stand for different engineering quantities. */
const quantities:Record<string,[total:string,...rows:string[]]>={
  calc2:['Total strip length','Segment length'],
  physics1:['Largest absolute stroke error','Stopping stroke − estimate'],
  computing:['Jobs classified differently','Rounded call − full-precision call'],
  graphics:['Bounds on the widest span','Lower span','Upper span'],
  calc3:['Total first moment','Column moment'],
  linear:['Largest absolute closure error','Whole span − both parts'],
  chemistry:['Highest tracer concentration','Solute mass ÷ solution mass'],
  statics:['Largest tie-to-reaction ratio','Tie tension ÷ foot reaction'],
  diffeq:['Largest absolute temperature error','Powered finish − predicted finish'],
  physics2:['Total capacitance','Patch capacitance'],
  solids:['Largest absolute travel error','Plate travel − chart travel'],
  materials:['Range of row percentages','Dark cells in this row'],
  dynamics:['Smallest acceleration gain','Acceleration at 16 mm − acceleration at 8 mm'],
  thermo:['Largest absolute energy imbalance','Heat in − heat out − work'],
  numerical:['Bounds on the longest side','Lower length','Upper length'],
  circuits:['Largest absolute current imbalance','Source − reference − feedback'],
  statistics:['Smallest saving','Inspections from left − inspections from right'],
  fluids:['Largest absolute flow error','Total flow − twice the flow in A'],
  mechanisms:['Smallest reduction in loss','Direct output − output with idler'],
  measure:['Range of measured spans','Span'],
  manufacture:['Most attempts per label','Attempts ÷ labels'],
  heat:['Largest exposed-base fraction','Heat via base ÷ total heat'],
  vibrations:['Largest dynamic compliance','Peak displacement ÷ force amplitude'],
  controls:['Largest absolute error from quantization','Quantized error − ideal error'],
  machine:['Smallest gain in clamp force','Clamp force at 0.40 − clamp force at 0.20'],
  fea:['Largest absolute change in tip motion','Consistent motion − snapped motion'],
  mechatronics:['Bounds on the longest pulse','Lower width','Upper width'],
  energy:['Total display energy','Energy for this digit'],
  practice:['Smallest saving per request','Full search − indexed route'],
  capstone1:['Checks classified differently','Raw call − independent call'],
  robotics:['Bounds on the largest reach','Lower reach','Upper reach'],
  aero:['Largest absolute force error','Streamwise force − first channel'],
  fracture:['Intervals classified differently','Inspection call − priority flag'],
  capstone2:['Largest absolute change in total','Copy total − source total']
}
export function labels(a:Activity){
  const method=methods[a.analysis],description=quantities[a.course]
  if(!description||description.length!==method.row.length+1)return {...method,unit:a.unit}
  const [target,...row]=description
  const unit=a.course==='materials'?'%':a.analysis==='screen'?'signed difference':a.unit
  return {...method,target,row,unit}
}

export function amount(x:number,unit:string){
  if(Math.abs(x)!==1)return unit
  const single:Record<string,string>={
    'divisions':'division','intervals':'interval','disagreements':'disagreement',
    'inspections':'inspection','actions':'action','points':'point','ticks':'tick',
    'grid steps':'grid step','line intervals':'line interval','percentage points':'percentage point'
  }
  return single[unit]??unit
}
