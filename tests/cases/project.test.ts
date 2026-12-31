import {test} from 'node:test'
import assert from 'node:assert/strict'
import {validPayload} from '../../src/core/payload'
import type {Vault} from '../../src/core/vault'
import {milestones,logRows,readBoard,exportNotebook,timeline} from '../../src/degree/project/log'
import {builds,fromLesson,designUrl,requirements,selection,type RequirementId} from '../../src/degree/project/brief'
import {compare,noEvidence,noDecision,noDefense,decisionKey,evidenceKey,auditBoard,checkClaim,type Evidence} from '../../src/degree/project/evidence'
import {workbookKey} from '../../src/degree/mark'
import {labKey} from '../../src/degree/labs/record'

function fake(data:Record<string,unknown>):Pick<Vault,'get'|'entry'>{
  return {
    get<T>(key:string){return data[key] as T|undefined},
    entry<T>(key:string){return key in data?{key,at:1000,rev:'a',value:data[key] as T}:undefined}
  }
}
test('the notebook binds both terms to the actual take-home assignments and eight investigations',()=>{
  assert.equal(timeline.length,28)
  assert.equal(timeline.filter(t=>t.lab).length,8)
  assert.equal(milestones.length,timeline.length)
  assert.equal(new Set(milestones).size,28)
  for(const w of timeline){
    const link=fromLesson(w.course,w.week)
    const url=new URL(link,'https://example.invalid')
    const s=selection(url.searchParams)
    assert.equal(s.step,w.step)
    assert.equal(designUrl(s,'entry'),link)
    assert.equal(s.build,w.step<15?'D1':w.step<17?'B1':w.step<26?'B2':'B3')
    assert.equal(validPayload(decisionKey(w.course,w.week),noDecision),true)
  }
  assert.deepEqual(selection(new URLSearchParams('step=-5&build=__proto__&row=R41')),{step:1,build:'D1',row:'R1'})
  const lab=timeline.find(w=>w.lab)!.lab!
  const db=fake({
    [workbookKey('capstone1','01','notes')]:'A flat facsimile.',
    [workbookKey('capstone2','01','notes')]:'B1 drive settings.',
    [workbookKey('physics1','01','notes')]:'Private mechanics note.',
    [decisionKey('capstone1','01')]:{...noDecision,version:'Archive E',decision:'Withhold',tags:'0100001'},
    [labKey(lab,'prediction')]:'Queue first.',
    [labKey(lab,'report')]:'Separate arrivals.',
    [evidenceKey('B2','R2')]:{...noEvidence,value:'86',bound:'4'},
    [evidenceKey('B3','R2')]:{...noEvidence,value:'68',bound:'4'},
    [evidenceKey('B3','review')]:{...noDefense,objection:'Other corners.'}
  })
  const list=logRows(db)
  assert.equal(list[14].assignment,'B1 drive settings.')
  assert.equal(list.filter(r=>r.started).length,1)
  assert.equal(readBoard(db,'D1').rows.R2.value,'')
  assert.equal(readBoard(db,'B3').rows.R2.value,'68')
  const out=exportNotebook(db)
  for(const phrase of ['A flat facsimile.','B1 drive settings.','Withhold','Archive E','R2, R7','Queue first.','Separate arrivals.',
    'B2 · Integrated scanner','B3 · Revised scanner','Other corners.','Guarded margin −10 µm','Guarded margin 8 µm'])
    assert.ok(out.includes(phrase),phrase)
  assert.ok(!out.includes('Private mechanics note.'))
})
test('senior design values use the same acceptance rules as the final assignment',()=>{
  const answer=(patch:Partial<Evidence>)=>({...noEvidence,claim:'supported',condition:'Required series',reason:'Complete matrix for this comparison.',source:'B3',...patch} as Evidence)
  const rows:Record<RequirementId,Evidence>={
    R1:answer({value:'100 µm',second:'0.100',coverage:'yes'}),
    R2:answer({value:'-0.072 mm',bound:'6'}),
    R3:answer({value:'23',bound:'1'}),
    R4:answer({coverage:'yes',extra:'17910 ms',bound:'0.04'}),
    R5:answer({value:'1.82 ΔK',bound:'0.11',extra:'0.18 Δ°F',claim:'open',next:'Trace the hot spot.'}),
    R6:answer({value:'11',claim:'failed',next:'Repeat on revised stock.'}),
    R7:answer({value:'36'})
  }
  const expected=[0,2,1,.05,-.03,-1,0]
  for(const [i,r] of requirements.entries()){
    const result=compare(r.id,rows[r.id])
    assert.ok(Math.abs(result.margin!-expected[i])<1e-9,r.id)
    assert.equal(result.kind,i===4?'overlap':i===5?'outside':'within')
    assert.equal(checkClaim(r.id,rows[r.id]),'')
  }
  const {supported,failed,open,unfinished}=auditBoard(rows)
  assert.deepEqual([supported,failed,open,unfinished],[5,1,1,0])
  assert.ok(checkClaim('R6',{...rows.R6,claim:'supported'}))
  assert.ok(checkClaim('R5',{...rows.R5,claim:'failed'}))
  assert.ok(checkClaim('R2',{...rows.R2,source:''}))
})
test('a missing record cannot explain away a definite miss or invalid data',()=>{
  const base:Evidence={...noEvidence,claim:'missing',reason:'Awaiting another run',next:'Recover the record'}
  const cases:[RequirementId,Partial<Evidence>][]=[
    ['R1',{coverage:'no'}],['R2',{value:'82 µm',bound:'1 µm'}],['R3',{value:'27',bound:'1'}],
    ['R4',{value:'19 s',bound:'0.1 s'}],['R5',{value:'2.3',bound:'0.1'}],['R6',{value:'11'}],['R7',{value:'35'}]
  ]
  for(const [id,patch] of cases){
    assert.equal(checkClaim(id,base),'')
    const row={...base,...patch}
    assert.match(checkClaim(id,row),/outside the limit/)
    const board=readBoard(fake({[evidenceKey('B3',id)]:row}),'B3')
    assert.equal(board.open,0)
    assert.equal(board.unfinished,7)
    assert.deepEqual(board.rows[id],row)
    assert.equal(checkClaim(id,{...row,claim:'failed',condition:'Worst case',source:'Physical test B3'}),'')
  }
  for(const claim of ['open','missing','supported','failed'] as const){
    assert.match(checkClaim('R5',{...base,claim,bound:'0.1 s'}),/Correct the observation/)
    assert.match(checkClaim('R7',{...base,claim,value:'7.5'}),/whole count/)
  }
})

test('boundary, uncertainty, units and identity cannot be bypassed by a favorable point estimate',()=>{
  const check=(id:RequirementId,patch:Partial<Evidence>)=>compare(id,{...noEvidence,...patch}).kind
  for(const r of requirements)assert.equal(check(r.id,{}),'empty')
  assert.equal(check('R1',{value:'.100',second:'100 µm'}),'overlap')
  assert.equal(check('R1',{value:'.100',second:'100 µm',coverage:'no'}),'outside')
  assert.equal(check('R1',{value:'0',second:'100 µm',coverage:'yes'}),'invalid')
  assert.equal(check('R1',{value:'.10001',second:'10 µm',coverage:'yes'}),'outside')
  assert.equal(check('R2',{value:'−81',bound:'1'}),'overlap')
  assert.equal(check('R2',{value:'−81.001',bound:'1'}),'outside')
  assert.equal(check('R2',{value:'−79',bound:'1'}),'within')
  assert.equal(check('R2',{value:'7',bound:'-1'}),'invalid')
  assert.equal(check('R2',{value:'1e308',bound:'0'}),'invalid')
  assert.equal(compare('R2',{...noEvidence,value:'1',bound:'6'}).low,0)
  assert.equal(check('R3',{value:'-7',bound:'0'}),'invalid')
  assert.equal(check('R3',{value:'24',bound:'1 s'}),'invalid')
  assert.equal(check('R4',{value:'17.8',second:'17600 ms',bound:'0.2'}),'within')
  assert.equal(check('R4',{value:'17.8',second:'18.1',bound:'0.2'}),'overlap')
  assert.equal(check('R4',{value:'17.8',second:'18.3',bound:'0.2'}),'outside')
  assert.equal(check('R4',{value:'17.8',bound:'0.2'}),'empty')
  assert.equal(check('R4',{value:'17.8',coverage:'yes',bound:'0.2'}),'empty')
  assert.equal(check('R5',{value:'1.9',bound:'.1',extra:'0'}),'within')
  assert.equal(check('R5',{value:'1.9',bound:'.1',extra:'-1'}),'invalid')
  assert.equal(check('R5',{value:'2.1',bound:'.1',extra:'.1'}),'overlap')
  assert.equal(check('R6',{value:'12'}),'within')
  for(const value of ['13','11.5','99%','12 mm','-1','1e1'])assert.equal(check('R6',{value}),'invalid')
  assert.equal(check('R7',{value:'35'}),'outside')
  assert.equal(check('R7',{value:'36'}),'within')
  assert.equal(check('R7',{value:'37'}),'within')
})
test('malformed notebook records are rejected before import and synchronization',()=>{
  for(const build of builds){
    for(const {id} of requirements)assert.equal(validPayload(evidenceKey(build.id,id),noEvidence),true)
    assert.equal(validPayload(evidenceKey(build.id,'review'),noDefense),true)
  }
  const key=evidenceKey('B3','R1')
  for(const invalid of [{source:'x'.repeat(481)},{value:1},{coverage:'maybe'},{claim:'good'},{review:true},{reason:[]}])
    assert.equal(validPayload(key,{...noEvidence,...invalid}),false)
  for(const wrong of [key.replace('B3','B5'),key.replace('R1','R8'),key.replace('14','08'),key.replace('capstone2','physics1')])
    assert.equal(validPayload(wrong,noEvidence),false)
  assert.equal(validPayload(decisionKey('physics1','14'),noDecision),false)
  assert.equal(validPayload(decisionKey('capstone1','14'),{...noDecision,tags:'100111'}),false)
  assert.equal(validPayload(evidenceKey('own','review'),{...noDefense,objection:2}),false)
})

test('the design log finds isolated forecasts and keeps the text saved at reveal',()=>{
  const study=timeline.find(r=>r.lab&&r.lab.trials)!
  const lab=study.lab!
  const draft=labKey(lab,'forecast1'),key=labKey(lab,'release1')
  const edited=fake({[draft]:'Under 0.4 mm for both settings.'})
  const row=logRows(edited).find(w=>w.step===study.step)!
  assert.deepEqual(row.forecasts,[{label:'Draft forecast 1',text:'Under 0.4 mm for both settings.'}])
  assert.match(exportNotebook(edited),/Draft forecast 1\nUnder 0.4 mm/)
  const records=exportNotebook(fake({[draft]:'Later change',[key]:{text:'The second should be tighter.'}}))
  assert.match(records,/Forecast 1\nThe second should be tighter\./)
  assert.ok(!records.includes('Later change'))
  assert.deepEqual(logRows(fake({[key]:{text:''},[draft]:'Late draft'})).flatMap(w=>w.forecasts),[])
})

test('a counterexample can defeat a requirement before every field is known',()=>{
  const base:Evidence={...noEvidence,source:'B1 short field',condition:'First replay',claim:'failed',
    reason:'One required check failed.',next:'Keep the trace, then retest with a new identifier.'}
  const examples:[RequirementId,Partial<Evidence>,RegExp][]=[
    ['R1',{value:'80 µm',coverage:'no'},/incomplete/],
    ['R1',{coverage:'no'},/incomplete/],
    ['R1',{value:'101 µm'},/X pitch/],
    ['R1',{second:'0.101',coverage:'yes'},/Y pitch/],
    ['R4',{value:'19 s',bound:'200 ms'},/Parking took at least 18.8 s/],
    ['R4',{second:'18.21',bound:'.2'},/verification took at least 18.01 s/],
    ['R5',{value:'2.5 ΔK',bound:'0.18 Δ°F'},/at least 2.4 K/]
  ]
  for(const [id,patch,detail] of examples){
    const row={...base,...patch}
    const comparison=compare(id,row)
    assert.equal(comparison.kind,'outside')
    assert.match(comparison.detail,detail)
    assert.equal(comparison.high,undefined)
    assert.equal(comparison.margin,undefined)
    assert.equal(checkClaim(id,row),'')
    assert.ok(checkClaim(id,{...row,claim:'supported'}))
    assert.ok(checkClaim(id,{...row,claim:'open'}))
    const saved=exportNotebook(fake({[evidenceKey('B1',id)]:row}))
    assert.match(saved,detail)
    assert.match(saved,/No entry/)
    assert.doesNotMatch(saved,/Guarded margin|Unresolved ·/)
  }
})

test('missing data never count as a zero bound or as a pass',()=>{
  const incomplete:[RequirementId,Partial<Evidence>][]=[
    ['R1',{value:'0.100',coverage:'yes'}],['R1',{second:'99 µm'}],
    ['R4',{value:'18.2',bound:'0.2'}],['R4',{second:'18.3'}],
    ['R4',{value:'19',second:'20',bound:'.1',coverage:'yes'}],
    ['R4',{value:'18.2',second:'18.3',coverage:'yes',extra:'19'}],
    ['R5',{value:'2.1',bound:'.1'}],['R5',{value:'2.1',extra:'0'}],['R5',{value:'1',bound:'0'}],
  ]
  for(const [id,patch] of incomplete){
    const row={...noEvidence,...patch}
    assert.equal(compare(id,row).kind,'empty',id)
  }
  for(const [id,patch] of [
    ['R1',{second:'5 s',coverage:'no'}],
    ['R4',{second:'19',bound:'−1'}],
    ['R5',{value:'2.5',bound:'1 mm'}]
  ] as const)assert.equal(compare(id,{...noEvidence,...patch}).kind,'invalid')
})
