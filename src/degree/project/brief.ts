export const scanner='/courses/senior-design'
export const assemblyPath=scanner+'/drive'
export const assemblyTitle='The pulley beyond the bearing'
export const isDesign=(course:string)=>course==='capstone1'||course==='capstone2'
export type RequirementId='R1'|'R2'|'R3'|'R4'|'R5'|'R6'|'R7'
export type Build='D1'|'B1'|'B2'|'B3'|'own'
export const builds:{id:Build,name:string,scope:string}[]=[
  {id:'D1',name:'D1 · Design definition',scope:'Record design predictions and allocations. Evidence from a modeled assembly comes later.'},
  {id:'B1',name:'B1 · First assembly',scope:'Reconcile what was specified with the component and software versions actually modeled.'},
  {id:'B2',name:'B2 · Integrated scanner',scope:'Keep the failed corner and the earlier observations together under this revision.'},
  {id:'B3',name:'B3 · Revised scanner',scope:'Check the new configuration. Cite a transfer argument before using results from another revision.'},
  {id:'own',name:'My alternative design',scope:'Use the same project requirements. Include your alternative’s revision identifier in each source reference.'}
]
export type Requirement={id:RequirementId,title:string,rule:string,question:string,week:string}
export const requirements:Requirement[]=[
  {id:'R1',title:'Coverage',rule:'Cover a 600 × 400 mm field. Nominal pitch in X and Y must each be at most 0.100 mm.',question:'Which record links each intended cell to the correct exposure and a unique stored sample?',week:'03'},
  {id:'R2',title:'Registration',rule:'Keep the absolute registered X error at or below 80 µm at every specified fiducial.',question:'Was calibration frozen before the independent chart was read? Which mark controls the comparison?',week:'08'},
  {id:'R3',title:'Exposure travel',rule:'Limit object-plane travel to 25 µm during every exposure.',question:'What bounds movement inside each exposure, including any motion between samples?',week:'09'},
  {id:'R4',title:'Automatic time',rule:'Within 18 s of a valid start at rest, the head must park and the file must be verified.',question:'Which of the two events came last? Check the clock origin before combining timestamps.',week:'09'},
  {id:'R5',title:'Sheet heating',rule:'Allow at most 2 K of local temperature rise above the initial sheet temperature.',question:'What could the sensor miss at a hot spot, on a repeat pass or between samples?',week:'10'},
  {id:'R6',title:'Legibility',rule:'The designated reader must identify all twelve revision marks unaided in the agreed viewing procedure.',question:'Can you distinguish the first response from a result obtained after prompting?',week:'12'},
  {id:'R7',title:'Service rate',rule:'Accept at least 36 distinct, correctly linked sheets in the designated 54 min block, including returns and rework.',question:'Where are the retries, duplicate files and wrong associations reconciled against the source list?',week:'12'}
]
export const scope='Use the fictional scanner records with flat disposable facsimiles, noncontact imaging and 20–24 °C ambient air. All decisions here concern simulated performance.'
export function buildAt(step:number):Build{
  return step<=14?'D1':step<=16?'B1':step<=25?'B2':'B3'
}
export type Selection={step:number,build:Build,row:RequirementId}
export function selection(query:URLSearchParams):Selection{
  const raw=query.get('step')??''
  const step=/^(?:[1-9]|1\d|2[0-8])$/.test(raw)?Number(raw):1
  const build=builds.find(b=>b.id===query.get('build'))?.id??buildAt(step)
  const row=requirements.find(r=>r.id===query.get('row'))?.id??'R1'
  return {step,build,row}
}
export const designUrl=(s:Selection,anchor='')=>scanner+'?step='+s.step+'&build='+s.build+'&row='+s.row+(anchor?'#'+anchor:'')
export function fromLesson(course:string,week:string,anchor='entry'){
  const step=Number(week)+(course==='capstone2'?14:0)
  return designUrl({step,build:buildAt(step),row:'R1'},anchor)
}
