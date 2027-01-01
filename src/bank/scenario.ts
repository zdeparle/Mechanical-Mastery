import type { Item, Setup, Slot } from './types.js'
import { checkCard, checkFor, followupFor } from './checks/index.js'
import { previousNote } from './assessmentNotes.js'

// Exposure follows the actual question. A new random seed or a permutation
// of the same choices cannot make a revealed response independent evidence.
// Keep this comparison local. The returned string includes authored item text.
export function scenarioId(item: Item): string {
  // Earlier records can predate full item snapshots. Avoid inferring an exact
  // duplicate across those versions when there is no text to compare.
  if (!item.stem) return JSON.stringify([item.id,item.version,item.form,item.seed])
  // Only the distractors changed for the eight fixed-area beam records.
  // Match their exact statements and givens across the two option grids.
  const sameBeam=item.id==='06-03-exam'&&item.kind==='single'&&item.stem.startsWith('An optical bench has a solid rectangular tie')
  const labels = 'choices' in item&&!sameBeam ? item.choices.map(c=>earlierLabel(item.id,c.label)).sort() : []
  const givens = item.kind==='design' ? [item.controls,item.params]
    : item.kind==='sketch' ? [item.xLabel,item.xs]
    : item.kind==='match' ? item.left
    : item.kind==='fbd' ? [item.body,item.choices.map(c=>[c.label,c.dx,c.dy]).sort()]
    : []
  const figure=item.id==='04-02-exam'&&item.figure?.alt==='Recorded reaction at three load positions.'
    ? {...item.figure,alt:'One transducer while the fixture moves slowly.'} : item.figure
  return JSON.stringify([item.id,item.kind,earlierStem(item),previousNote(item.id,item.assumptions),figure,labels,givens])
}

// The older mount question gave away the direction of the mass change.
// Keep only its six frequency records familiar after removing that cue.
function earlierStem({id,stem,figure}:Item){
  // Asking for a decimal place separates the two rounded fractions but
  // does not make the same tube an unseen problem for earlier learners.
  if(id==='06-02-transfer')return stem.replace(/ Report the percentage to one decimal place\.$/,'')
  // Clarifying a datum or a fixed temperature does not create new evidence.
  if(id==='10-01-concept')return stem.replace(' m below the same surface. How large',' m below it. How large')
  if(id==='11-02-debug')return stem.replace('The base stays at 60 °C. A worksheet assumes the fins stay at that temperature too.','A worksheet treats the whole sink as 60 °C.')
  if(id!=='07-03-exam'||figure?.kind!=='table'||stem!=='A replacement tool is fitted without changing the mount stiffness. Use the frequency record to infer the ratio of new to original effective mass.')return stem
  const f=Number(figure.rows[0]?.[1]),replacement=Number(figure.rows[1]?.[1])
  return [30,45,60].includes(f)&&(replacement===f/2||replacement===f*2/3)
    ? stem.replace('A replacement tool','A heavier tool') : stem
}

// These wording corrections leave the physical decision unchanged. Restore
// only those options for exposure. The saved text and answer stay intact.
function earlierLabel(id:string,text:string){
  if(id==='04-02-exam')return text.replace(/^Sum of both reactions, peaking at (200|360|480) N$/,'Both supports, $1 N total')
  if(id==='06-04-exam'&&text==='Use the measured bow and update each moment arm from the fixed load line.')return 'Use the measured bow and include moments from the displaced load line.'
  if(id==='09-01-test2'&&text==='Keep both time stamps. The probes agree at each sample. Both readings rise.')return 'Keep both time stamps. The probes agree while the gas warms.'
  if(id==='09-04-debug'&&text==='Total reservoir entropy would fall. The cycle is impossible.')return 'Energy balances but the two reservoirs would lose entropy in total. The figures are impossible.'
  return text
}

// A family identifies a reasoning task. A setup groups deliveries where the
// apparatus, representation and decision remain the same even as values vary.
// Keep this index synchronous so the scheduler never loads chapter content.
// The bank audit compares it with all generated setups, including old saves.
const paired: Partial<Record<Slot,string[]>> = {
  exam:'01-02 01-03 01-04 02-02 02-04 03-01 03-03 03-04 04-03 05-03 05-04 06-02 06-04 07-01 08-01 08-03 08-04 09-01 09-02 09-04 10-03 10-04 11-01 11-02 11-03 12-02 12-03 12-04'.split(' '),
  concept:'01-01 01-02 01-04 02-01 02-02 02-03 03-01 03-02 04-02 04-03 05-01 05-02 05-03 06-02 06-03 07-01 07-02 07-03 07-04 08-01 08-02 09-01 09-02 09-03 09-04 10-01 10-02 10-03 10-04 11-01 11-03 11-04 12-02 12-03 12-04'.split(' '),
  debug:'01-01 02-01 02-02 02-03 03-01 06-01 07-01 07-04 11-03 12-04'.split(' '),
  mixed:'01-02 02-01 02-02 02-03 02-04 03-01 03-03 03-04 04-01 04-03 04-04 05-01 05-02 05-03 05-04 06-01 06-02 06-03 06-04 07-01 07-02 07-03 07-04 08-02 09-01 09-02 10-04 11-01 11-02 11-03 11-04 12-02 12-03 12-04'.split(' '),
  exit:'02-01 05-03'.split(' '),
  diagnostic:'01-03 01-04 02-03 02-04 03-01 03-02 03-03 04-01 04-03 05-02 05-04 06-02 06-04 07-03 07-04 08-01 09-01 09-04 10-01 10-03 10-04 11-01 12-04'.split(' '),
}

const chapterTest=(slot:Slot)=>slot==='test1'||slot==='test2'
// These branches keep the original response on both opening forms. The
// notebook may look for one before either form has been used in practice.
const retakes:Record<string,string>={
  '01-03-exit':'Sketch a microscope stage’s motion',
  '02-03-apply':'Read the scanner’s two strokes',
  '03-01-exit':'Find a scale reading under spring loads',
  '04-01-exit':'Report a cable load at a locating pin',
  '06-03-exit':'Size a crossbar for a thread guide',
  '07-01-exit':'Follow a mark on a slowing tape drive',
  '08-03-apply':'Specify the setting for a filter cap',
  '09-01-debug':'Compare two air sampling volumes',
  '09-02-debug':'Complete a bellows calibration record',
  '09-03-exit':'Find the final heat transfer in a mixer cycle',
  '10-02-mixed':'Complete both oil flow records',
  '10-04-apply':'Set the speed of a wash pump',
  '11-02-exit':'Choose cooling for a sensor panel',
}
export function practiceRetakeTitle(skill:string,slot:Slot){
  const id=skill+'-'+slot
  const card=checkFor(id)
  if(card?.[0]==='alternate')return card[2]
  return Object.hasOwn(retakes,id)?retakes[id]:undefined
}
export function hasWorkshop(skill:string,slot:string):boolean{
  if(!['concept','apply','debug','exit','mixed'].includes(slot))return false
  const id=skill+'-'+slot
  return checkFor(id)?.[0]==='workshop'||followupFor(id)?.[0]==='workshop'
}
const hasAlternate=(skill:string,slot:Slot)=>slot==='transfer'||!!practiceRetakeTitle(skill,slot)||Boolean(Object.hasOwn(paired,slot)&&paired[slot]?.includes(skill))

/** A review can seek a new setup without granting credit for a second family. */
export function setupIds(skill:string,slot:Slot):string[] {
  const base=skill+'-'+slot+':'
  if(chapterTest(slot)) return [base+'prose',base+'data']
  if(hasWorkshop(skill,slot))return [base+'primary',base+'alternate',base+'workshop']
  return hasAlternate(skill,slot)?[base+'primary',base+'alternate']:[base+'primary']
}

function setupOf(item:Item):Setup {
  if(chapterTest(item.slot)) {
    if(item.setup==='data'||item.setup==='prose')return item.setup
    // Legacy design v2 denoted revised constraints on both forms.
    return item.figure?'data':'prose'
  }
  if(hasWorkshop(item.skill,item.slot)&&(item.setup==='workshop'||!item.setup&&item.version===3))return 'workshop'
  if(!hasAlternate(item.skill,item.slot))return 'primary'
  if(item.setup==='primary'||item.setup==='alternate')return item.setup
  if(item.id==='09-04-transfer'&&item.version===4&&item.kind==='vector')return 'alternate'
  // Only the historical paired application branches used v2 to mark this
  // distinction. Future content revisions carry an explicit, stable setup.
  return item.version===2?'alternate':'primary'
}

export function setupId(item:Item):string {
  return item.id+':'+setupOf(item)
}

// Short labels describe the object or situation without giving away a method,
// intermediate value or result. Editing them does not reset prior exposure.
const transfers:Record<string,[string,string]>={
  '01-01':['Camera calibration','Sealant delivery'],
  '01-02':['Moving camera platform','Crane alignment'],
  '01-03':['Printer guide travel','Foil feed and rewind'],
  '01-04':['Drone release','Light gate crossings'],
  '02-01':['Paste dispenser','Oven temperature log'],
  '02-02':['Pressure decay','Film deposition'],
  '02-03':['Reservoir outflow','Battery power record'],
  '02-04':['Cable tray section','Open box capacity'],
  '03-01':['Suspended weighing platform','Trolley and winch'],
  '03-02':['Motor payload','Two sled runs'],
  '03-03':['Stage winch','Parcel chute'],
  '03-04':['Trolley catch','Separating test carts'],
  '04-01':['Hatch support','Pulley belt tensions'],
  '04-02':['Wall cabinet','Overhanging display'],
  '04-03':['Microphone angle','Lantern tensions'],
  '04-04':['Exhibit push height','Test stand ballast'],
  '05-01':['Belt alignment marks','Test frame travel'],
  '05-02':['Spring contact selection','Strip length'],
  '05-03':['Heated metrology rod','Test frame compliance'],
  '05-04':['Drum registration','Two shaft takeoffs'],
  '06-01':['Wall lamp','Instrumented cable tray'],
  '06-02':['Hollow rung','Sandwich panel spacing'],
  '06-03':['Engraver support spacing','Inspection bridge depth'],
  '06-04':['Puppet link bracing','Compression link diameter'],
  '07-01':['Belt encoder','Shaft inspection photos'],
  '07-02':['Belt drive inertia','Mixer acceleration'],
  '07-03':['Hanging instrument','Loudspeaker diaphragm'],
  '07-04':['Print surface ripples','Lens mount response'],
  '08-01':['Rack drive','Rotary table indexing'],
  '08-02':['Coating settlement','Bolt warmup'],
  '08-03':['Pressure cell lid','Flange bolt count'],
  '08-04':['Installed flexure','Leaf spring range'],
  '09-01':['Air receiver','Vapor condensation'],
  '09-02':['Gas cartridge','Connected vessels'],
  '09-03':['Stirred vessel','Heated piston'],
  '09-04':['Refrigerator input','Waste heat engine'],
  '10-01':['Immersed diaphragm','Hydraulic pistons'],
  '10-02':['Oil filling time','Pump delivery'],
  '10-03':['Wind tunnel probe','Pipe reducer'],
  '10-04':['Fume hood filter','Radiator circuit'],
  '11-01':['Cold box heat leak','Interface pad thickness'],
  '11-02':['Printing platen','Two heater faces'],
  '11-03':['Vacuum chamber','Partial surface coating'],
  '11-04':['Instrument cooldown','Two temperature baths'],
  '12-01':['Hot guide fit','Offset bores'],
  '12-02':['Stage edge readings','Latch inspection'],
  '12-03':['Laser cut tab','Worn end mill'],
  '12-04':['Gripper sensitivity','Independent calibration check'],
}

export function setupLabel(item:Item):string {
  const setup=setupOf(item)
  const card=checkCard(item)
  if(card)return card[2]
  if(setup==='workshop')return followupFor(item.id)?.[2]??checkFor(item.id)?.[2]??'Workshop'
  if(item.revision===2&&item.id==='02-02-transfer'&&setup==='primary')return 'Valve switch record'
  if(item.revision===2&&item.id==='10-04-transfer'&&setup==='primary')return 'Fan and filter replacement'
  if(item.slot==='transfer'&&transfers[item.skill])return transfers[item.skill][setup==='alternate'?1:0]
  if(setup==='data')return item.figure?.kind==='plot'?'Recorded trace':'Data table'
  if(setup==='prose')return 'Written brief'
  return setup==='alternate'?practiceRetakeTitle(item.skill,item.slot)??'Alternate setup':'Original setup'
}
