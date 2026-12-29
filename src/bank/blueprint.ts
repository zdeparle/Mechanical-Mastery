
import type { Difficulty, Form, Item, Purpose, Slot } from './types'

// The planner can inspect the work without loading the problems, keys or hints.
// Order here matches the two five-entry columns in the practice table.
const practice = ['concept', 'apply', 'debug', 'exit', 'mixed'] as const satisfies readonly Slot[]
export type PracticeSlot = typeof practice[number]
type Profile = { difficulty: Difficulty; seconds: number; purpose: Purpose }
export type PracticeOption = Profile & { slot: PracticeSlot }
export type ExamProfile = Profile & { form: Form }
export type Contrast = { skill: string; slot: PracticeSlot; otherSlot: PracticeSlot; reason: string }

const labels: Record<Purpose,string> = {
  concept:'Concept', calculation:'Calculation', model:'Model selection', interpretation:'Interpretation',
}
export function purposeLabel(purpose:Purpose) {
  return Object.hasOwn(labels,purpose) ? labels[purpose] : 'Unclassified'
}

const C='concept', N='calculation', M='model', I='interpretation'

// Each pair is test1, test2 for one lesson. Both forms allow the same time
// for the first response, including reading the record and entering units.
// The gear choice requires both a speed and a torque check. The preload,
// beam, pump and cooling designs include a second trial against a limit.
// These estimates describe the work. Only a learner-selected clock is binding.
const chapterWork:Record<string,readonly [number,number,number,number,number,number,number,number]>={
  '01':[ 75, 90, 90, 90,120, 90, 75, 90],
  '02':[ 75, 75, 90,105,105,105, 90, 90],
  '03':[105, 90, 90,120, 90, 90, 90,105],
  '04':[ 90,105, 90,105, 90, 90, 75,105],
  '05':[ 90, 90, 90, 75, 90,105,105,105],
  '06':[ 90,120, 90,105,105,150,105,120],
  '07':[ 75,105, 90,105, 90,105, 90,105],
  '08':[ 90,120,120,120, 90,150, 90,135],
  '09':[ 90, 90, 90,150,105,120, 90,105],
  '10':[ 90, 90,120,105, 90,120,105,150],
  '11':[ 90,105, 90,150, 75,120,105,120],
  '12':[ 90, 90,120, 90,105,105,105,105],
}
export function chapterSeconds(skill:string,slot:'test1'|'test2'):number{
  if(!/^(0[1-9]|1[0-2])-0[1-4]$/.test(skill)||!['test1','test2'].includes(slot))throw RangeError('Unknown chapter task.')
  return chapterWork[skill.slice(0,2)][2*(Number(skill[4])-1)+(slot==='test2'?1:0)]
}

type Five<T> = [T,T,T,T,T]
type PracticeRule = [stretch: PracticeSlot, seconds: Five<number>, purposes: Five<Purpose>, quick?: PracticeSlot]

// Estimates include reading and entering a first answer, excluding a worked
// solution or correction. Use one allowance for a family, including its more
// involved alternate setup. These are editorial estimates of the work.
// Each row is in concept, apply, debug, exit, mixed order.
const workshops: Record<string,PracticeRule> = {
  '01-01':['exit',    [45, 75, 75,105, 60], [C,N,I,N,I]],
  '01-02':['apply',   [45,105, 60, 75, 75], [C,N,I,N,C]],
  '01-03':['debug',   [45, 75,105, 75, 60], [C,N,I,N,M]],
  '01-04':['exit',    [45, 75, 75,120, 75], [C,N,N,N,M]],

  '02-01':['exit',    [45, 75, 75, 90, 75], [C,N,I,I,I]],
  '02-02':['debug',   [45, 75, 90, 75, 60], [C,N,I,N,I]],
  '02-03':['mixed',   [45, 90, 75, 90,105], [C,N,I,N,M]],
  '02-04':['exit',    [45,120, 60,120, 90], [C,N,I,N,M]],

  '03-01':['exit',    [45, 90, 60,105, 75], [C,M,I,M,I]],
  '03-02':['exit',    [45, 75, 75,105, 75], [C,N,I,N,C]],
  '03-03':['exit',    [45, 75, 75,105, 75], [C,N,I,N,I]],
  '03-04':['exit',    [45, 90, 75,105, 60], [C,N,I,N,M]],

  '04-01':['debug',   [45, 90,120, 90, 75], [C,N,I,N,M]],
  // The three-spring question requires a compatibility judgment. The pin
  // question only needs the direction of a reaction and one signed balance.
  '04-02':['concept', [90, 90, 60, 60,105], [M,N,I,N,M], 'exit'],
  '04-03':['exit',    [45, 90, 60,105, 75], [C,N,I,N,M]],
  '04-04':['exit',    [45, 60, 75,105, 75], [C,N,I,M,M]],

  '05-01':['apply',   [45,105, 75, 75, 75], [C,N,I,N,M]],
  '05-02':['debug',   [45, 75,105, 75, 60], [C,N,I,N,M]],
  '05-03':['debug',   [45, 90,120, 90, 75], [C,N,I,N,I]],
  '05-04':['exit',    [45, 90,105,150, 75], [C,N,I,M,M]],

  '06-01':['exit',    [45,120, 60,150, 75], [C,N,I,I,I]],
  '06-02':['debug',   [45, 75, 90, 90, 90], [C,N,I,N,M]],
  '06-03':['exit',    [45, 90, 75,120, 90], [C,N,I,N,M]],
  '06-04':['mixed',   [45, 90, 75, 75,105], [C,N,I,M,M]],

  '07-01':['exit',    [45, 60, 60, 90, 75], [C,N,I,N,I]],
  '07-02':['exit',    [45, 75, 75,105, 75], [C,N,I,N,C]],
  '07-03':['exit',    [45, 90, 75,105, 60], [C,N,I,N,C]],
  '07-04':['exit',    [45, 75, 90,120, 90], [C,N,I,N,I]],

  '08-01':['apply',   [60,120, 75, 90, 90], [C,N,I,N,N]],
  '08-02':['debug',   [45, 75,105, 90, 75], [C,N,I,N,M]],
  '08-03':['mixed',   [45, 90, 75, 75,150], [C,N,M,N,I]],
  '08-04':['exit',    [60, 90, 90,120, 60], [I,N,I,N,I]],

  '09-01':['mixed',   [60, 75, 60, 75,105], [C,N,I,N,I]],
  '09-02':['debug',   [45, 90,105, 90, 75], [C,N,I,N,I]],
  '09-03':['exit',    [45, 75, 90,120, 60], [C,N,I,N,C]],
  '09-04':['mixed',   [60, 75, 75, 90,120], [C,N,I,N,N]],

  '10-01':['exit',    [45, 75, 75,105, 75], [C,N,I,N,N]],
  '10-02':['exit',    [60, 90, 60,105, 75], [M,N,I,N,N]],
  '10-03':['apply',   [60,120, 90, 90, 90], [C,N,I,N,N]],
  '10-04':['apply',   [60,120, 75, 90, 75], [C,N,I,N,M]],

  '11-01':['apply',   [45,105, 75, 75, 75], [C,N,I,N,M]],
  '11-02':['debug',   [45, 75,105, 75, 75], [C,N,I,N,M]],
  '11-03':['exit',    [45, 90, 60,105, 60], [C,N,M,N,M]],
  '11-04':['debug',   [45, 90,105, 75, 90], [C,N,M,N,I]],

  '12-01':['exit',    [60, 90, 75,105, 75], [I,N,I,N,N]],
  '12-02':['debug',   [45, 90,105, 75, 60], [C,N,I,N,M]],
  '12-03':['debug',   [45, 75,105, 75, 90], [C,N,I,M,M]],
  '12-04':['exit',    [60, 90, 75,105, 75], [C,N,I,N,M]],
}

export function isPracticeSlot(slot:Slot):slot is PracticeSlot {
  return practice.some(candidate=>slot===candidate)
}

function practiceOption(skill:string,slot:PracticeSlot,index:number):PracticeOption {
  if (!Object.hasOwn(workshops,skill)) throw RangeError('Unknown practice skill.')
  const [stretch,seconds,purposes,quick='concept']=workshops[skill]
  return {
    slot, difficulty:slot===quick ? 1 : slot===stretch ? 3 : 2,
    seconds:seconds[index], purpose:purposes[index],
  }
}

export function practiceOptions(skill:string):PracticeOption[] {
  return practice.map((slot,index)=>practiceOption(skill,slot,index))
}

export function practiceProfile(skill:string,slot:PracticeSlot):PracticeOption {
  const index=practice.indexOf(slot)
  if (index<0) throw RangeError('Reserved assessment family.')
  return practiceOption(skill,slot,index)
}

// Each form samples two skills in every chapter. These estimates account for
// reading the record and checking the result even in a selected response.
// A paired numerical decision can take longer than a single typed answer.
type ExamRule = [purpose: Purpose, difficulty: Difficulty, seconds: number]
const cumulative: Record<string,ExamRule> = {
  '01-01':[N,2,105], '01-02':[I,2,105], '01-03':[C,2, 75], '01-04':[M,2, 90],
  '02-01':[I,1, 60], '02-02':[M,1, 60], '02-03':[N,2, 90], '02-04':[C,1, 60],
  '03-01':[M,2, 90], '03-02':[N,2,105], '03-03':[I,3,120], '03-04':[C,2, 75],
  '04-01':[C,1, 60], '04-02':[I,3,105], '04-03':[M,3,105], '04-04':[N,3,150],
  '05-01':[N,2,120], '05-02':[I,1, 60], '05-03':[C,3,105], '05-04':[M,2, 90],
  '06-01':[I,2, 90], '06-02':[C,2, 75], '06-03':[N,3,150], '06-04':[M,2, 90],
  '07-01':[M,1, 60], '07-02':[I,2, 75], '07-03':[I,2, 90], '07-04':[N,2,120],
  '08-01':[C,2, 75], '08-02':[N,2, 90], '08-03':[M,2, 90], '08-04':[C,2, 75],
  '09-01':[C,2, 75], '09-02':[M,3,105], '09-03':[N,3,150], '09-04':[I,3,135],
  '10-01':[I,2, 90], '10-02':[N,3,150], '10-03':[M,3,105], '10-04':[C,3,105],
  '11-01':[M,2, 90], '11-02':[C,1, 60], '11-03':[I,3,120], '11-04':[N,2,105],
  '12-01':[N,2,105], '12-02':[I,2, 90], '12-03':[C,1, 60], '12-04':[M,3,105],
}

export function examProfile(skill:string):ExamProfile {
  if (!Object.hasOwn(cumulative,skill)) throw RangeError('Unknown cumulative skill.')
  const [purpose,difficulty,seconds]=cumulative[skill]
  return {form:skill.endsWith('1')||skill.endsWith('3') ? 'A' : 'B', purpose,difficulty,seconds}
}

export type Blueprint = {
  count: number
  seconds: number
  purpose: Record<Purpose,number>
  difficulty: Record<Difficulty,number>
  chapters: Record<string,number>
  data: number
  numeric: number
}

const knownLevel=(level:Difficulty)=>level===1||level===2||level===3
export function blueprint(items:readonly Item[]):Blueprint {
  const result:Blueprint={
    count:items.length,seconds:0,
    purpose:{concept:0,calculation:0,model:0,interpretation:0},
    difficulty:{1:0,2:0,3:0}, chapters:{}, data:0, numeric:0,
  }
  for(const item of items) {
    const chapter=item.skill.slice(0,2)
    result.chapters[chapter]=(result.chapters[chapter]??0)+1
    // Earlier snapshots can lack metadata. Keep their actual question count.
    if (Object.hasOwn(result.purpose,item.purpose)) result.purpose[item.purpose]++
    if (knownLevel(item.difficulty)) result.difficulty[item.difficulty]++
    if (item.figure?.kind==='table'||item.figure?.kind==='plot') result.data++
    if (item.kind==='number'||item.kind==='vector') result.numeric++
    if (Number.isFinite(item.seconds)&&item.seconds>0) result.seconds+=item.seconds
  }
  return result
}

function responseSize(item:Item) {
  switch (item.kind) {
    case 'number': return 1
    case 'vector': return item.fields.length
    case 'sketch': return item.xs.length
    case 'design': return item.controls.length
    default: return item.choices.length
  }
}

// This tests task structure, using only visible conditions and editorial
// metadata. The caller separately checks exposure, timing and use of help.
export function comparable(a:Item,b:Item):boolean {
  return a.id===b.id && a.skill===b.skill && a.slot===b.slot
    && knownLevel(a.difficulty) && a.difficulty===b.difficulty
    && Object.hasOwn(labels,a.purpose) && a.purpose===b.purpose
    && a.kind===b.kind && responseSize(a)===responseSize(b)
    && (a.kind!=='design'||(b.kind==='design'&&a.simulator===b.simulator))
}


// Each pair shares an inviting surface feature that can suggest the wrong
// method. Before work, give the learner a question to ask, never the result.
// The slots are tied to actual tasks and both of their possible setups.
type Pair = [string, PracticeSlot, string, PracticeSlot, string]
const pairs:Pair[]=[
  ['01-01','apply','01-03','debug','Both trips need one mean speed. Which part of the trip does each reading describe?'],
  ['01-01','concept','01-02','concept','A display changes. Which changes in the numbers could come from the way the instrument reports a quantity?'],
  ['01-02','debug','01-03','apply','Both routes have two legs. What could you tell from the endpoints alone?'],
  ['01-03','apply','01-04','debug','The motion reverses in each test. What quantity changes sign as the object turns back?'],
  ['01-03','concept','02-01','concept','A camera reports a position on a track. What can the coordinate tell you about the direction of motion?'],
  ['01-02','apply','04-01','apply','An angle appears in both cases. Which part of the arrow matters for the requested motion or turning effect?'],
  ['01-04','debug','03-04','debug','Both objects turn back. Which change should each instrument report, and what units belong on the display?'],
  ['02-01','apply','02-02','exit','Two positions can give a velocity estimate. Which instant or interval is that estimate meant to describe?'],
  ['02-01','apply','02-03','apply','Both logs show motion over time. Which quantity accompanies the time stamps in each one?'],
  ['02-02','apply','02-03','exit','The controller gives you a polynomial in time. Is the command a position or a velocity, and what reading do you need?'],
  ['02-02','concept','02-04','concept','A slope can tell you about a turn or a minimum. Which neighboring values can you compare in each problem?'],
  ['02-03','apply','02-04','apply','A speed command has a prescribed shape. What is already fixed by the command, and what can the operator choose?'],
  ['01-02','apply','03-01','apply','Try drawing both situations with arrows. What physical quantity would an arrow represent in each drawing?'],
  ['03-01','exit','03-02','debug','A surface supports a load. Which interactions act on the load itself, and how is it moving?'],
  ['01-04','debug','03-02','apply','One acceleration comes from a velocity record and one from a force record. What sets the sign of each answer?'],
  ['03-02','exit','03-03','exit','Two brakes bring moving loads to rest. Are you being asked for the entire stopping force or one part of it?'],
  ['03-03','exit','03-04','apply','Both tests end at rest. What information does a stopping distance give you, and what does a stopping time give you?'],
  ['02-03','apply','03-04','exit','A control signal rises and falls during each run. What physical change does the complete pulse produce?'],
  ['03-03','apply','04-01','apply','A cord pulls a cart and a hand pulls a wrench. Which direction matters for the effect of each pull?'],
  ['03-01','apply','04-02','mixed','Each part touches a surface. Which directions of force can that contact provide?'],
  ['04-01','exit','04-02','apply','Each calculation uses a moment about a pin. Is the moment the unknown or a way to find an unknown force?'],
  ['04-02','apply','04-03','apply','Each load has two paths to its supports. What sets the direction and share of each force?'],
  ['01-02','apply','04-03','exit','Sketch the diagonal arrow in each case. Do you know its full magnitude or the effect along one axis?'],
  ['04-02','exit','04-04','concept','A sideways force acts on a supported body. What can the contacts do to keep it in place?'],
  ['04-04','debug','04-01','apply','A load can turn a tool or overturn a stand. What distance gives the force leverage in each case?'],
  ['01-01','debug','05-01','debug','Both worksheets use the dimensions of a part. Does the entry describe the correct geometry in the requested units?'],
  ['05-01','exit','05-02','debug','Both reports describe a change in length. At which point in the load cycle is the change measured?'],
  ['05-02','exit','05-03','apply','One test asks how much load a part can carry before yield. Another asks how far it moves. Which dimensions matter in each test?'],
  ['05-03','debug','04-02','concept','Several supports share one load. What does the geometry require them to do together?'],
  ['04-01','apply','05-04','apply','Follow a torque from a handle into a shaft. What would you measure at the handle and at the shaft surface?'],
  ['05-04','mixed','06-03','mixed','A member changes shape under load. Which changes affect the stress, and which affect movement?'],
  ['06-01','apply','04-02','apply','Both beams rest on a pin and a roller. Are you accounting for the entire beam or for a single segment?'],
  ['04-01','concept','06-02','concept','Two contributions lie on opposite sides of a reference line. What determines whether they cancel or reinforce each other?'],
  ['06-02','apply','06-03','apply','Turning a rectangular section changes which dimension is vertical. How would you describe each orientation relative to the bend?'],
  ['06-01','exit','06-03','exit','Each beam carries a point load. Once you know the internal moment, what else do you need before you can report stress?'],
  ['06-02','apply','06-04','exit','Both sections are rectangular. Which axis does the question ask you to examine?'],
  ['05-03','apply','06-04','apply','Two long members carry axial force. Which properties matter for a change in length, and which matter for sideways stability?'],
  ['01-04','exit','07-01','exit','Both motions begin with a nonzero speed. Which parts of the motion depend on how the velocity changes?'],
  ['07-01','exit','07-02','exit','Each rotor changes speed over a timed interval. What can the speed record alone establish?'],
  ['03-02','apply','07-02','apply','Both drives work against resistance. What plays the role of mass when the output rotates?'],
  ['05-03','apply','07-03','apply','A compliant support can stretch under a steady force or vibrate with a payload. Which properties describe each experiment?'],
  ['07-03','debug','07-04','debug','Both records contain a sequence of peaks. Which feature of the sequence carries the requested information?'],
  ['08-01','apply','07-02','apply','Both motor records list torque. Does the task concern a change in motion or transmission between two shafts?'],
  ['03-03','debug','08-01','mixed','A drive runs for a known time. Which readings describe a rate and which describe the entire run?'],
  ['05-03','apply','08-02','exit','The same kind of axial test can measure a load or a length change. Which one does each instrument supply?'],
  ['08-02','exit','08-03','apply','The bolt stays in tension in both tests. What does its stretch tell you about the forces in the assembly?'],
  ['04-04','exit','08-03','mixed','Both assemblies rely on contact. When would a surface stop carrying part of the load?'],
  ['08-03','mixed','08-04','exit','The pull on the joint changes. How does that pull show up in the bolt over the full loading range?'],
  ['08-04','debug','05-01','apply','A stress report can describe a single load or a cycle. What would you need to record in each test?'],
  ['01-01','debug','09-01','apply','Start from the measured dimensions. Which lengths affect the conversion to area or volume?'],
  ['03-01','mixed','09-01','mixed','You can draw different boundaries around the very same apparatus. What crosses each boundary?'],
  ['09-01','concept','09-03','mixed','Each account describes the same gas at different times. Which details of its history matter for the requested quantity?'],
  ['09-01','debug','09-02','debug','Both records include pressure. What changed in the gas itself, and what changed in the way it was measured?'],
  ['09-02','debug','10-01','apply','Each instrument reports a pressure. Where is zero on its scale, and what reference does your calculation require?'],
  ['09-02','exit','09-03','exit','Both records describe changes of state. Which results depend on the path between readings?'],
  ['09-04','exit','09-03','apply','Energy crosses a boundary in both cases. Whose change are you tracking, and how is that change measured?'],
  ['01-01','apply','10-01','mixed','A camera and a pressure gauge both report millimeters. How does each measured length enter the final reading?'],
  ['09-01','exit','10-02','mixed','A volume can be reported per kilogram or per second. What does each ratio tell you about the fluid?'],
  ['10-01','apply','10-02','apply','Both fluid calculations use a length. How is it measured in the tank and in the supply tube?'],
  ['10-02','concept','10-04','debug','A junction divides the flow. Which quantities must agree between branches, and which depend on the branch geometry?'],
  ['10-02','apply','10-03','mixed','Each question asks for fluid speed. Does the measurement describe a flow rate or an available head?'],
  ['10-03','exit','10-01','debug','A pipe changes elevation between two readings. What else is happening to the water between those points?'],
  ['10-03','apply','10-04','apply','One pipe has measured speeds. The other needs a flow prediction. What information fixes each operating condition?'],
  ['05-03','concept','10-04','concept','A sketch can show connected bars or connected pipes. Which quantities must agree along a path or between common endpoints?'],
  ['09-03','apply','11-01','exit','A heat measurement may describe a whole operation or a steady rate. Which kind of record do you have?'],
  ['11-01','exit','11-02','exit','Both paths carry a fixed heat rate. Which two temperatures define the drop for the path in question?'],
  ['11-03','apply','11-02','apply','Both panels are warmer than their surroundings. Which temperature readings enter the exchange with each environment?'],
  ['11-01','concept','11-03','concept','Heat can pass through a contact or across a gap. What can the temperatures tell you about the exchange?'],
  ['09-04','debug','11-03','debug','Each calculation uses two thermometers. Would shifting the zero of the temperature scale change the prediction?'],
  ['11-04','exit','11-02','apply','Both surfaces exchange heat with air. What additional information would make the time scale of the response predictable?'],
  ['09-02','exit','11-04','apply','The temperature changes in a cylinder and in a cooling instrument. Which temperature reference makes sense for each prediction?'],
  ['07-04','debug','11-04','apply','A vibration fades and an instrument cools. Relative to which reference does the reading decay in each case?'],
  ['01-01','exit','12-01','exit','How much room must the designer allow for motion during a delay or for variation in the width of a part?'],
  ['04-04','debug','12-01','mixed','A drawing gives a full width or clearance. Where are the two points that define the distance you actually need?'],
  ['12-01','apply','12-02','debug','Both gaps have upper and lower bounds. What physical source of variation does each bound describe?'],
  ['12-02','debug','12-03','debug','A gauge and a manufacturing process each have a known error. Is that error specified as a length or a fraction?'],
  ['12-03','mixed','12-04','mixed','A proposed change needs a check before release. Which observation could tell you that the change missed its goal?'],
  ['12-02','debug','12-04','exit','Two inspections report an error bound. What conclusions can the readings support across the entire allowed range?'],

  // An immediate follow-up uses the newest skill's mixed problem. The four
  // quiz tasks might all have appeared minutes ago. A prior skill can have
  // more than one useful pairing, depending on the actual questions chosen.
  ['01-02','mixed','01-01','mixed','What do the units of a motion record tell you, and what can the signs of its components tell you?'],
  ['01-03','mixed','01-01','mixed','A motion log contains a series of readings. Which ones describe a rate and which describe a length?'],
  ['01-04','mixed','01-03','apply','Both objects turn back. Which positions could the object visit twice in each trip?'],
  ['02-01','mixed','01-03','exit','How much detail about a trip can one average velocity hide between the first and last readings?'],
  ['02-02','mixed','02-01','apply','A velocity estimate uses two position readings. What could happen between the readings that the estimate would miss?'],
  ['02-03','mixed','02-01','mixed','If a carriage reverses, how would the reversal appear in a position record and in a velocity record?'],
  ['02-04','mixed','02-03','apply','How much of a design decision can you make from a single speed trace? What other settings might deserve a comparison?'],
  ['03-01','mixed','01-02','concept','An arrow belongs to a particular body and a coordinate frame. What can change when you redraw the diagram?'],
  ['03-02','mixed','01-04','mixed','Where is the object moving at the instant you examine it, and how is its velocity changing?'],
  ['03-03','mixed','02-03','mixed','What would count as a positive contribution to a record of position change or mechanical work?'],
  ['03-04','mixed','02-03','mixed','A sensor records a changing signal. What information must the logger keep if you need the accumulated effect?'],
  ['04-01','mixed','01-02','mixed','An arrow changes orientation. What must you know to tell whether its effect has reversed?'],
  ['04-02','mixed','04-01','apply','A pull acts on a bar. Why might its point of application matter as much as its direction?'],
  ['04-03','mixed','04-02','mixed','Both parts have pins. What else must you know before you can specify the direction of a force at a pin?'],
  ['04-04','mixed','04-02','mixed','A support can lose contact or let a body slip. Which reactions can each surface provide before the body moves?'],
  ['05-01','mixed','03-01','mixed','A test report describes a loaded part. Which body does the force act on, and how would its effect appear in the measurements?'],
  ['05-02','mixed','05-01','concept','Two specimens can give the same length change. What does the test report need to tell you about the strain measurement?'],
  ['05-03','mixed','05-02','concept','How would you tell whether a difference in extension comes from the material or from the way the part carries load?'],
  ['05-04','mixed','04-01','mixed','One change affects the applied moment. Another affects how the shaft responds. What stays fixed in each test?'],
  ['06-01','mixed','02-03','mixed','A curve describes change along a beam or through time. What physical effect builds up over an interval?'],
  ['06-02','mixed','04-01','exit','Each calculation involves a moment. What is the reference in each case and which distances do you measure from it?'],
  ['06-03','mixed','06-02','mixed','A rail can change material or shape. Which properties can you determine from the cross-section drawing alone?'],
  ['06-04','mixed','06-03','mixed','A bar bends under load. How do the direction of the load and the supports affect what you can conclude from the bend?'],
  ['07-01','mixed','01-04','mixed','A ball and a point on a roller both have changing velocities. When does the speed change, and when does the direction change?'],
  ['07-02','mixed','07-01','exit','A drive follows a speed ramp. Which details fix the motion, and which tell you what the motor must supply?'],
  ['07-03','mixed','05-03','mixed','What could a steady load test tell you about a redesigned support? What else would you need to predict its vibration?'],
  ['07-04','mixed','07-03','mixed','A vibration period depends on the test. What is driving the motion while the observation is made?'],
  ['08-02','mixed','04-01','apply','A wrench applies a moment. Which details of the connection tell you what bolt tension that moment produces?'],
  ['08-03','mixed','08-02','mixed','What could change a bolt’s tension during tightening, and what could change it during a later pull?'],
  ['08-04','mixed','05-01','apply','The material tests report a stress. Which conclusions would require observations from repeated loading?'],
  ['09-01','mixed','03-03','mixed','A transfer can be reported from either side of an interface. Which boundary defines what enters and what leaves?'],
  ['09-02','mixed','09-01','mixed','Before comparing two gas readings, what tells you whether you have the same amount of gas in both?'],
  ['09-03','mixed','09-02','mixed','Two gas processes can share the same endpoints. Which quantities would require a record of the stroke?'],
  ['09-04','mixed','09-03','exit','Two gases expand and finish at their starting temperature. How does the manner of expansion affect the energy and entropy accounts?'],
  ['10-02','mixed','01-03','mixed','A flow meter and a motion logger both report rates. What physical amount does each rate describe?'],
  ['10-04','mixed','10-03','mixed','A pump and an elevated tank can both supply head. What could limit the resulting flow in each system?'],
  ['11-01','mixed','09-03','apply','One test tracks stored energy. The other compares paths carrying energy away. What does a heat reading mean in each case?'],
  ['11-02','mixed','11-01','mixed','Which surfaces exchange heat, and where might a design change affect the heat flow most?'],
  ['11-03','mixed','11-01','concept','Two solids touch in one test. In another, a hot plate faces a wall. Which features of the gap or contact affect heat transfer?'],
  ['11-04','mixed','11-02','mixed','What would you need to know to predict the heat rate at one instant or the temperature over a whole cooling run?'],
  ['12-01','mixed','01-01','debug','Before changing units, check the drawing. What length does the stated dimension actually represent?'],
  ['12-02','mixed','12-01','mixed','A fit check can depend on the geometry and the measurement setup. What could an independent reading establish?'],
  ['12-03','mixed','12-02','mixed','Where in a drawing or calibration check would you test the consistency of the instrument itself?'],
  ['12-04','mixed','12-02','mixed','A reference check can agree once. Which follow-up observation would support using the result in a different situation?'],
]

export function contrastFor(skill:string):Contrast[] {
  const result:Contrast[]=[]
  for(const [a,slot,b,otherSlot,reason] of pairs) {
    if (skill===a) result.push({skill:b,slot,otherSlot,reason})
    if (skill===b) result.push({skill:a,slot:otherSlot,otherSlot:slot,reason})
  }
  return result
}
