import {validFormula,fixedFormula} from '../degree/algebra/validation.js'
import {validToolDraft} from '../tools/schema.js'
import {hasWorkshop} from '../bank/scenario.js'
import {validShop} from '../rail/bracketSchema.js'
import {validSurvey,validStand} from '../rail/benchSchema.js'
import {validMath} from '../refresh/schema.js'
import {validAdjustment,validAssessment,validDecision,validProposalDraft} from '../design/schema.js'
import {validDesignNote} from '../degree/project/validation.js'
import {validAssembly} from '../degree/project/assembly/validation.js'
import {fixedExample,validExample} from '../degree/tutorial/validation.js'
import {fixedPractice} from '../degree/first-validation.js'
import {validMargin} from '../degree/books/validMargin.js'
import {fixedDraft,validWriting} from '../degree/writing/validation.js'
import {fixedRecall,validRecall} from '../degree/recall/validation.js'
import {fixedCheck,validCheck} from '../degree/entry/validation.js'
import {validFieldNote} from '../degree/field/validation.js'
import {validTermReview} from '../degree/termReview/validation.js'
import {validCase} from '../degree/cases/validation.js'
import {validProjectRecord} from '../projects/schema.js'

/** The import and sync boundaries share a positive list of record types.
 * Validate untrusted values before they can become application state. */
type Dict=Record<string,unknown>
const object=(x:unknown):x is Dict=>!!x&&typeof x==='object'&&!Array.isArray(x)
const text=(v:unknown,max=20000):v is string=>typeof v==='string'&&v.length<=max
const bool=(v:unknown)=>typeof v==='boolean'
const num=(v:unknown,min=-Number.MAX_VALUE,max=Number.MAX_VALUE):v is number=>typeof v==='number'&&Number.isFinite(v)&&v>=min&&v<=max
const int=(v:unknown,min=0,max=Number.MAX_SAFE_INTEGER):v is number=>num(v,min,max)&&Number.isSafeInteger(v)
const named=(v:unknown)=>text(v,156)&&/^[a-zA-Z0-9_.:-]+$/.test(v)
const skill=(v:unknown)=>text(v,5)&&/^(0[1-9]|1[0-2])-0[1-4]$/.test(v)
const route=(v:unknown)=>text(v,1400)&&/^\/(?!\/)[a-z0-9/?=&.%#:_~-]*$/i.test(v)&&!/%(0a|0d|5c)/i.test(v)
const one=(v:unknown,...types:string[])=>typeof v==='string'&&types.includes(v)
const list=(v:unknown,test:(value:unknown)=>boolean,min=0,max=128):v is unknown[]=>Array.isArray(v)&&v.length>=min&&v.length<=max&&v.every(test)
const texts=(v:unknown)=>list(v,x=>text(x))
const answer=(v:unknown)=>text(v,400)||list(v,x=>text(x,400),0,36)
const settings=(v:unknown)=>object(v)&&Object.keys(v).length<=40&&Object.values(v).every(x=>num(x))
const optional=(v:unknown,test:(w:unknown)=>boolean)=>v===undefined||test(v)
const fields=(v:Dict,names:string[],test:(w:unknown)=>boolean)=>names.every(name=>test(v[name]))
const times=(v:unknown)=>int(v,0,8e15)
const encounter=(v:unknown)=>object(v)&&times(v.at)&&int(v.day,-1e8,1e8)&&
  Math.abs(Number(v.day)-Math.floor(Number(v.at)/86400000))<=1
const coaching=(id:string,v:unknown)=>object(v)&&named(v.probe)&&String(v.probe).startsWith(id+'-')
  &&one(v.choice,'','a','b','?')&&bool(v.checked)&&(!v.checked||!!v.choice)
function quantity(v:unknown){
  return object(v)&&text(v.label)&&text(v.unit)&&num(v.abs,0)&&num(v.rel,0)&&optional(v.max,num)&&optional(v.min,num)
    &&optional(v.boundary,x=>one(x,'exact-v1','minimum-v1','maximum-v1'))
}
function shape(f:unknown){
  if(!object(f)||!text(f.alt))return false
  if(f.kind==='wrench')return num(f.force,0,20000)&&num(f.length,0,100)&&num(f.angle,-360,360)
  if(f.kind==='table')return texts(f.headers)&&list(f.rows,texts,1)
  return f.kind==='plot'&&text(f.x)&&text(f.y)&&list(f.points,row=>list(row,x=>num(x),2,2),1)
}
function item(v:unknown):boolean{
  if(!object(v)||!skill(v.skill)||!text(v.slot)||v.id!==v.skill+'-'+v.slot||!int(v.version,1)||!int(v.seed)||
    !one(v.slot,'concept','apply','debug','exit','mixed','transfer','test1','test2','exam','diagnostic')||
    !optional(v.revision,x=>x===2)||
    !optional(v.grid,rule=>rule==='whole-v1'&&(v.kind==='design'||
      v.kind==='number'&&object(v.field)&&one(v.field.unit,'counts','bolts')))||
    !optional(v.difficulty,x=>int(x,1,3))||!optional(v.purpose,x=>one(x,'concept','calculation','model','interpretation'))||
    !(v.setup==='workshop'
      ?v.version===3&&typeof v.skill==='string'&&hasWorkshop(v.skill,v.slot)
      :optional(v.setup,x=>one(x,'primary','alternate','data','prose')))||!one(v.form,'A','B')||!text(v.stem)||!text(v.assumptions)||!text(v.source)||!texts(v.tools)||!texts(v.hints)||
    !list(v.prerequisites,skill)||!bool(v.application)||!num(v.seconds,0)||!text(v.solution)||!answer(v.key)||
    !optional(v.figure,shape)||!list(v.errors,o=>object(o)&&answer(o.answer)&&text(o.clue)&&optional(o.pattern,text)))return false
  const option=(c:unknown)=>object(c)&&named(c.id)&&text(c.label)
  switch(v.kind){
    case 'number':return quantity(v.field)&&list(v.values,x=>num(x),1)
    case 'multi':case 'single':case 'order':return list(v.choices,option,2,32)
    case 'match':return texts(v.left)&&list(v.choices,option,2,32)
    case 'fbd':return text(v.body)&&list(v.choices,o=>option(o)&&object(o)&&num(o.dx)&&num(o.dy),2,32)
    case 'design':return named(v.simulator)&&list(v.params,x=>num(x))&&list(v.controls,c=>object(c)&&text(c.label)&&text(c.unit)&&num(c.min)&&num(c.max,c.min)&&num(c.step,Number.MIN_VALUE)&&num(c.initial,c.min,c.max),1,24)
    case 'vector':return list(v.fields,quantity,2,24)&&list(v.values,x=>num(x),v.fields.length,v.fields.length)
    case 'sketch':return quantity(v.field)&&text(v.xLabel)&&list(v.xs,x=>num(x),1,32)&&list(v.values,x=>num(x),v.xs.length,v.xs.length)
    default:return false
  }
}
const confidence=(v:unknown)=>one(v,'','guess','maybe','sure')
const activity=(v:unknown)=>one(v,'lesson','review','mix','placement','chapter','cumulative','repair','transfer')
function attempt(v:unknown):boolean{
  if(!object(v)||!named(v.id)||!named(v.question)||!named(v.session)||!times(v.at)||!int(v.day,-1e8,1e8)||!optional(v.presented,encounter)||!activity(v.activity)||
    !item(v.item)||!answer(v.answer)||!optional(v.unsure,bool)||!optional(v.prior,x=>one(x,'setup','question'))||!confidence(v.confidence)||!int(v.hints,0,10)||!bool(v.reveal)||!int(v.try,0))return false
  const g=v.grade
  return object(g)&&one(g.status,'unanswered','invalid','incorrect','partial','correct')&&bool(g.correct)&&num(g.score,0,1)&&text(g.feedback)&&optional(g.pattern,text)
}
function response(q:unknown){
  return object(q)&&item(q.item)&&answer(q.answer)&&confidence(q.confidence)&&bool(q.flag)&&bool(q.unsure)&&int(q.tries)&&int(q.hints,0,10)&&bool(q.reveal)&&
    (q.first===null||attempt(q.first))&&(q.graded===null||attempt(q.graded))&&text(q.reasoning)&&text(q.notes)&&optional(q.revision,x=>int(x,0,1e6))&&
    optional(q.presented,v=>v===null||encounter(v))
}
function experiment(v:unknown){
  return object(v)&&settings(v.values)&&num(v.t,0,1)&&one(v.view,'machine','diagram')&&(v.baseline===null||settings(v.baseline))&&text(v.baselineTitle)&&num(v.explode,0,1)&&num(v.azimuth,12,45)
}
function railSetup(x:unknown){
  return object(x)&&Object.keys(x).length===4&&int(x.edge,0,1)&&int(x.flip,0,1)&&num(x.position,0,1)&&num(x.magnification,1,12)
}
function take(v:unknown){
  return object(v)&&bool(v.edge)&&bool(v.flip)&&num(v.position,0,1)&&one(v.idea,'','turn','flip','move','own')
}
function pick(v:unknown){
  return object(v)&&one(v.answer,'','a','b','?')&&bool(v.locked)&&bool(v.hint)&&int(v.tries)&&one(v.original,'','a','b','?')
}
function validValue(key:string,value:unknown):boolean{
  const [type,id]=key.split(':')
  const v=value
  if(type==='fieldnote')return validFieldNote(key,v)
  if(type==='termreview')return validTermReview(key,v)
  if(type==='termnote'){
    if(!/^termnote:0[1-8]-(?:0[1-9]|1[0-4]):[a-f0-9]{12}:(?:reason|revision)$/.test(key))return false
    return v===null||(object(v)&&Object.keys(v).length===3&&text(v.title,140)&&!!v.title.trim()&&
      text(v.prompt,1400)&&!!v.prompt.trim()&&text(v.text,2400))
  }
  if(type==='project'||type==='portfolio')return validProjectRecord(key,v)
  if(type==='coursepaper'||type==='coursegrade'){
    if(!id||key!==type+':'+id||!/^[a-zA-Z0-9_-]{8,90}$/.test(id))return false
    if(v===null)return type==='coursepaper'
    if(!object(v)||v.id!==id||!text(v.course,29)||!/^[a-z][a-z0-9-]+$/.test(v.course)
      ||!text(v.edition,16)||!/^[a-f0-9]{16}$/.test(v.edition)
      ||!one(v.form,'mid-a','mid-b','final-a','final-b')||!int(v.minutes,1,480))return false
    const n=String(v.form).startsWith('mid')?12:20
    return int(v.started,1,8e15)&&times(v.observed)&&v.observed>=v.started&&times(v.deadline)
      &&(!v.deadline||v.deadline===v.started+v.minutes*60000&&v.observed<=v.deadline)
      &&times(v.finished)&&(type==='coursegrade'?v.finished===v.observed&&!v.review:!v.finished)
      &&int(v.index,0,n-1)&&bool(v.review)&&list(v.rows,r=>object(r)&&text(r.entry,100)&&text(r.notes,2600)
        &&bool(r.flag)&&confidence(r.confidence),n,n)
  }
  if(v===null&&key.includes(':design-ax1-'))return validAssembly(key,v)
  if(v===null)return !fixedFormula(key)&&!fixedExample(key)&&!fixedPractice(key)&&!fixedCheck(key)&&!fixedRecall(key)&&!fixedDraft(key)&&!['submit','answer','seen'].includes(type)&&!/^coursework:.*:lab-[a-f0-9]{12}-release[12]$/.test(key)
  switch(type){
    case 'coursework':{
      if(!/^coursework:[a-z][a-z0-9-]{1,28}:(?:0[1-9]|1[0-4]):/.test(key))return false
      const part=key.split(':')[3]
      if(key.split(':').length!==4)return false
      if(part.startsWith('formula-'))return validFormula(key,v)
      if(part.startsWith('design-'))return validDesignNote(key,v)
      if(part.startsWith('case-'))return validCase(key,v)
      if(part.startsWith('entry-'))return validCheck(key,v)
      if(part.startsWith('recall-'))return validRecall(key,v)
      if(part.startsWith('example-'))return validExample(key,v)
      if(part.startsWith('margin-'))return validMargin(part,v)
      if(part.startsWith('writing-'))return validWriting(key,v)
      if(fixedPractice(key))return object(v)&&Object.keys(v).length===2&&text(v.submitted,100)
        &&!!v.submitted.trim()&&one(v.first,'miss','met','guided')
      if(/^sheet-note(?:-[a-f0-9]{12})?$/.test(part))return text(v,2400)
      if(part==='sheet-mark')return bool(v)
      if(part==='notes')return text(v,12000)
      if(part==='review')return bool(v)
      const lab=/^lab-[a-f0-9]{12}-(prediction|opened|staged|analysis|report|review|guided|forecast[12]|release[12]|q[1-5])$/.exec(part)
      if(lab){
        if(lab[1].startsWith('release'))return object(v)&&Object.keys(v).length===1&&text(v.text,2400)
        if(lab[1]==='prediction'||lab[1].startsWith('forecast'))return text(v,2400)
        if(lab[1]==='report')return text(v,12000)
        if(lab[1]==='analysis')return object(v)&&Object.keys(v).length===3&&int(v.x,0,5)&&int(v.y,0,5)
          &&text(v.mask,24)&&/^[01]{5,24}$/.test(v.mask)
        if(!lab[1].startsWith('q'))return bool(v)
      }
      return (!!lab||/^link-[0-9a-f]{12}-q[12]$/.test(part)||/^q[1-9]\d?-[0-9a-f]{12}$/.test(part))&&object(v)&&text(v.entry,100)&&text(v.submitted,100)
        &&int(v.tries,0,100000)&&bool(v.help)&&bool(v.reveal)&&one(v.first,'open','met','miss','guided')
        &&(v.checkedAt===undefined||(v.tries>0&&times(v.checkedAt)))
        &&(v.tries===0?v.first==='open'&&!v.submitted:v.first!=='open'&&!!v.submitted)
    }
    case 'first-position':return num(v,0,1)
    case 'rail-gap':return num(v,0,100)
    case 'bracket-depth':return num(v,6,24)
    case 'bracket-shop':return key===type&&validShop(v)
    case 'rail-survey':return key===type&&validSurvey(v)
    case 'rail-stand':return key===type&&validStand(v)
    case 'bracket-checked':return key===type&&object(v)&&num(v.height,6,24)&&one(v.verdict,'none','build')&&text(v.proof,6500)
    case 'bracket-proof':case 'mistake-note':case 'reflection':return text(v,6500)
    case 'bracket-decision':return one(v,'','none','build')
    case 'bracket-limit':return v===.5||v===.55||v===.75
    case 'practice-fill':case 'resolved':case 'projectHelp':case 'twist':return bool(v)
    case 'minutes':case 'practice-minutes':return v===5||v===15||v===30
    case 'practice-level':return int(v,0,3)
    case 'practice-topic':return v===''||skill(v)||text(v,2)&&/^(0[1-9]|1[0-2])$/.test(v)
    case 'goal':return one(v,'foundations','refresh','build')
    case 'scene':return experiment(v)||num(v,6,24)||settings(v)
  }
  if(!object(v))return false
  switch(type){
    case 'fault':return v.version===1&&skill(v.skill)&&key==='fault:'+id&&(/^w\d{1,7}$/.test(id)||id==='s'+v.skill)
      &&int(v.issue,0,2)&&list(v.selected,x=>int(x,0,2),0,3)&&new Set(v.selected).size===v.selected.length
      &&list(v.tried,x=>int(x,0,2),0,3)&&new Set(v.tried).size===v.tried.length
      &&fields(v,['recorded','solution','diagnosed','complete'],bool)&&int(v.rounds,0,100000)
      &&text(v.test,40)&&text(v.inspected,40)&&int(v.final,-1,2)&&(!v.complete||v.diagnosed===true)
      &&(v.run===''||named(v.run))
    case 'coach':return skill(id)&&named(key.slice(12))&&coaching(id,v)
      &&optional(v.priorComparisons,rows=>list(rows,row=>object(row)&&coaching(id,row)&&!!row.choice&&row.priorComparisons===undefined)
        &&new Set([v.probe,...rows.map(row=>(row as Dict).probe)]).size===rows.length+1)
    case 'agenda':return named(id)&&v.id===id&&times(v.created)&&times(v.finished)&&(v.minutes===5||v.minutes===15||v.minutes===30)
      &&one(v.goal,'foundations','refresh','build')&&object(v.trial)&&one(v.trial.prediction,'','a','b','?')
      &&optional(v.trial.edition,x=>x===2)&&(v.trial.edition===2||v.trial.runs===undefined&&v.trial.follow===undefined)
      &&(v.trial.edition!==2||(
        list(v.trial.seen,x=>int(x,0,1),0,2)&&new Set(v.trial.seen).size===v.trial.seen.length
        &&(v.trial.opened?!!v.trial.prediction&&v.trial.seen[0]===0&&v.trial.seen.includes(v.trial.selected):v.trial.selected===0&&!v.trial.seen.length)
        &&(v.trial.interpret?v.trial.seen.length===2:v.trial.runs===undefined&&v.trial.follow===undefined)))
      &&optional(v.trial.follow,f=>object(f)&&one(f.choice,'','a','b','?')&&bool(f.checked)&&(!f.checked||!!f.choice))
      &&optional(v.trial.runs,r=>Array.isArray(r)&&list(r,x=>x===''||named(x),2,2)&&r[0]!==r[1])
      &&bool(v.trial.opened)&&int(v.trial.selected,0,20)&&list(v.trial.seen,x=>int(x,0,20),0,20)&&bool(v.trial.interpret)&&text(v.trial.note,2000)
      &&list(v.tasks,t=>object(t)&&one(t.kind,'recall','trial','quiz','mix')&&list(t.skills,skill,1,2)
        &&optional(t.slots,slots=>t.kind==='mix'&&Array.isArray(t.skills)&&list(slots,x=>one(x,'concept','apply','exit','debug','mixed'),t.skills.length,t.skills.length))
        &&int(t.minutes,1,30)&&text(t.why,1600)&&one(t.status,'','done','skipped')&&(t.sheet===''||named(t.sheet)),1,6)
      &&v.tasks.filter(t=>object(t)&&t.kind==='trial').length===1
    case 'journey':return skill(v.id)&&route(v.route)&&text(v.name)&&text(v.detail)&&num(v.minutes,0,3600)
    case 'preferences':return optional(v.theme,x=>one(x,'system','paper','dark'))&&optional(v.motion,x=>one(x,'reduced','system'))&&optional(v.detail,x=>one(x,'auto','light','diagram'))&&optional(v.hand,x=>one(x,'left','right'))&&optional(v.speed,x=>num(x,.25,4))&&['sound','captions','read','continuous','streaks','reminders','celebrate'].every(k=>optional(v[k],bool))
    case 'note':return text(v.title)&&text(v.text,6000)&&named(v.id)&&v.id===id&&route(v.route)
    case 'bookmark':return text(v.title)&&route(v.route)
    case 'seen':return skill(v.skill)&&v.skill===id&&one(v.kind,'entered','worked','film','investigated','setup','explained')&&times(v.at)
    case 'sheet':return v.id===id&&v.version===2&&named(id)&&text(v.title)&&activity(v.kind)&&one(v.form,'A','B')&&times(v.started)&&times(v.deadline)&&(v.deadline===0||Number(v.deadline)>=Number(v.started))&&optional(v.observed,x=>int(x,Number(v.started),Number(v.deadline)))&&times(v.finished)&&
      optional(v.brief,b=>v.kind==='mix'&&object(b)&&int(b.budget,1,30)&&int(b.level,0,3)&&text(b.reason,1600)&&optional(b.question,x=>text(x,1600)))&&
      (v.origin===''||route(v.origin))&&(v.returnTo===''||route(v.returnTo))&&bool(v.review)&&list(v.questions,response,1,24)&&int(v.index,0,v.questions.length-1)
    case 'submit':return v.id===id&&times(v.at)&&list(v.rows,attempt,1,24)&&text(v.title)&&one(v.kind,'placement','chapter','cumulative')&&one(v.form,'A','B')&&bool(v.timed)&&optional(v.limitSeconds,x=>v.timed===true&&int(x,1,86400))&&one(v.reason,'submitted','expired')&&num(v.seconds,0)
    case 'answer':return v.id===id&&attempt(v)
    case 'tool':return validToolDraft(key,v)
    case 'math':return skill(id)&&key==='math:'+id&&validMath(v)
    case 'worked':return key==='worked:'+id+':1'&&skill(id)&&pick(v)&&Object.keys(v).length===5&&
      int(v.tries,0,2)&&(v.tries===0?v.original==='':v.original!=='')&&
      (v.locked?v.answer!==''&&v.tries!==0:v.tries!==2)&&(v.tries!==1||!v.locked||v.answer===v.original)
    case 'units':return skill(id)&&Object.keys(v).length<=64&&Object.entries(v).every(([k,x])=>/^[io][.][a-z0-9_-]{1,40}$/i.test(k)&&text(x,60))
    case 'target':return skill(id)&&int(v.version,1,1)&&bool(v.custom)&&text(v.control,50)&&text(v.metric,50)&&text(v.target,100)&&text(v.trial,100)&&text(v.estimate,100)
    case 'run':return v.id===id&&skill(v.skill)&&text(v.title)&&settings(v.values)&&optional(v.note,text)&&optional(v.route,route)&&optional(v.failed,text)&&optional(v.time,x=>num(x,0,1))
    case 'film':return skill(id)&&int(v.chapter,0,400)&&num(v.time,0,86400)
    case 'film-sound':return bool(v.muted)&&num(v.volume,0,1)
    case 'clip':return v.id===id&&text(v.title)&&skill(v.skill)&&route(v.route)&&num(v.start,0)&&num(v.end,v.start)
    case 'decision':return skill(id)&&text(v.answer)&&bool(v.responded)&&optional(v.values,settings)&&optional(v.original,text)&&optional(v.fraction,x=>num(x,0,1))
    case 'beam':return key==='beam:06-03'&&experiment(v)&&railSetup(v.values)&&(v.baseline===null||railSetup(v.baseline))
    case 'take':case 'replay':case 'challenge':case 'lab':case 'calculator':case 'experiment':return skill(id)&&experiment(v)
    case 'study':return skill(id)&&one(v.step,'predict','try','explain','worked','practice','quiz','reflect')&&confidence(v.confidence)&&fields(v,['prediction','reason','setup'],pick)&&
      fields(v,['finish','reflect','reading'],text)&&fields(v,['expanded','finishHint','revealed','correct','solution'],bool)&&int(v.tries)
    case 'design':return v.id===id&&skill(v.skill)&&named(v.run)&&bool(v.twist)&&bool(v.passed)&&text(v.title)&&fields(v,['decision','evidence','assumption','test'],text)
      &&optional(v.checked,bool)&&optional(v.assessment,x=>validAssessment(x)&&x.feasible===v.passed)
    case 'draft-review':return skill(id)&&fields(v,['decision','evidence','assumption','test'],text)&&bool(v.checked)
      &&optional(v.answer,validDecision)&&optional(v.supported,bool)&&optional(v.basis,settings)&&validProposalDraft(v)&&optional(v.adjustment,validAdjustment)
    case 'rail-v2':return take(v)&&int(v.stage,1,4)&&confidence(v.confidence)&&one(v.view,'drawing','film')&&one(v.prediction,'','support','middle','unsure')&&
      num(v.mag,1,12)&&int(v.hint,0,6)&&num(v.exploded,0,1)&&bool(v.section)&&num(v.probe,-1,1)&&list(v.previous,take,0,50)&&
      (v.last===null||take(v.last))&&(v.firstTrial===null||take(v.firstTrial))&&text(v.explanation)&&bool(v.comparison)&&bool(v.showedWhy)&&text(v.reflection)
    default:return false
  }
}
export function validPayload(key:string,value:unknown){
  try{return validValue(key,value)}catch{return false}
}
