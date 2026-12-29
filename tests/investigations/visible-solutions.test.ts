import {test} from 'node:test'
import assert from 'node:assert/strict'
import {investigations} from '../../src/degree/investigations'
import {sequence,viewAt} from '../../src/degree/labs/sequence'
import {evaluate,studyNumber} from '../../src/degree/mark'

// Most course solvers can operate on a partially blank table. Some complete
// the verification before returning even the earliest answer, or use the
// observed result as a cross-check on a prediction. For these cases calculate
// the available answers from the calibration alone. Array slots count numeric
// tasks, including deferred ones. No task value or complete table enters a fit.
function opening(id:string,r:number[][]):number[]|undefined{
  switch(id){
    case 'materials/05': {
      const slope=(a:number,b:number)=>(r[a][2]-r[b][2])/(r[b][1]-r[a][1])
      const ratio=slope(0,2)/slope(2,6)
      // D_A = 2e-10 m²/s, lengths in mm, flux in μmol/(m²·s).
      const length=r[8][1]-r[7][1]+(r[9][1]-r[8][1])/ratio
      return [.2*slope(0,2),ratio,.2*(r[7][2]-r[9][2])/length]
    }
    case 'materials/08': {
      const total=(r[3][2]-r[0][2])/(r[3][1]-r[0][1])
      const gauge=total-.010
      // Remove machine and specimen elastic extensions from the peak crosshead travel.
      return [50/(10*gauge),100*(r[5][2]-r[0][2]-r[5][1]*total)/50]
    }
    case 'fluids/03': {
      const gm=(j:number)=>20*(r[j+4][1]-r[j][1])/(r[j+4][2]-r[j][2])
      return [gm(0),gm(5),1000*(gm(0)-gm(5))-30]
    }
    case 'manufacture/12': return [3*2*Math.sqrt(2/4)]
    case 'controls/09': {
      const delta=(i:number,c:number)=>r[i][c]-r[i-1][c]
      const d=.20*1000/delta(1,0)
      // E minus M cancels the unreleased encoder position.
      return [3*(r[1][1]-r[1][2])+d*(delta(1,1)-delta(1,2)),d*delta(5,1)]
    }
    case 'mechatronics/05': {
      const end=r[r.length-1]
      return [1e6*((end[2]-r[0][2])/(end[1]-r[0][1])-1)]
    }
    case 'robotics/09': {
      const cross=(r[2][2]-r[3][2])/4
      const gain=(r[0][3]-r[1][3])/(4*cross)
      const c=(r[0][3]+r[1][3])/(2*gain),m=(r[2][3]-r[3][3])/(4*gain)
      return [cross,gain,Math.max(...r.slice(4).map(q=>Math.abs(c+cross*q[0]+m*q[1])))]
    }
    case 'aero/13': {
      const slope=(r[4][2]-r[1][2])/(r[4][1]-r[1][1])
      return [.25-slope,(r[1][2]-slope*r[1][1])/(-slope-.02)]
    }
  }
}

test('each numerical investigation task can be solved from the displayed rows at every stage',async t=>{
  let views=0,appearances=0,diagnostics=0,expected=0
  const covered=new Set<string>()
  for(const row of investigations){
    const id=row.course+'/'+row.week,lab=await row.read()
    expected+=lab.tasks.filter(q=>q.kind==='number').length
    const {cases}:{cases:Record<string,(rows:number[][])=>number[]>}=await import('./'+row.course+'.ts')
    for(let step=0;step<=sequence(row).length;step++){
      const v=viewAt(row,lab,step)
      views++
      if(!v.problems.some(p=>p.task?.kind==='number'))continue
      // Reserve blanks as NaN. Neither a zero reading nor the held-out observation
      // should be usable as evidence. Check the same result with unrelated finite
      // replacements to catch conditionals which silently skip nonfinite values.
      const solve=(sentinel:number)=>{
        const rows=v.table.rows.map((values,i)=>values.map((x,j)=>x??(sentinel+i*100+j)))
        return (step===0?opening(id,rows):undefined)??cases[row.week](rows)
      }
      const computed=solve(NaN)
      const changed=v.pending.some(s=>s.cells.length)?solve(2256.125):computed
      let index=-1
      for(const p of v.problems){
        if(lab.tasks[p.n-1].kind==='number')index++
        if(p.task?.kind!=='number')continue
        const q=p.task,x=computed[index],where=id+' stage '+step+' task '+p.n
        assert(Number.isFinite(x),where+' requires unavailable data')
        assert.equal(changed[index],x,where+' depends on a masked cell')
        assert.equal(evaluate(q,String(x)).state,'correct',where)
        assert.equal(evaluate(q,studyNumber(x,8)+' '+q.unit).state,'correct',where+' at eight significant digits')
        for(const slip of q.slips??[]){
          const mark=evaluate(q,String(slip.value))
          assert.equal(mark.state,'miss',where+' diagnostic accepted as correct')
          assert.equal(mark.note,slip.feedback,where+' overlapping diagnostic')
          diagnostics++
        }
        covered.add(id+'/'+p.n)
        appearances++
      }
    }
  }
  assert.equal(covered.size,expected)
  assert.deepEqual({views,appearances},{views:266,appearances:705})
  t.diagnostic(covered.size+' distinct calculations, '+appearances+' staged answers and '+diagnostics+' numerical diagnostics')
})
