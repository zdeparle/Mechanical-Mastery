/** Non-graded reminders. Call after analyze() has validated the cells.
 * Preserve all entries and do not let a positive arithmetic result stand as a
 * conclusion while these or other protocol reminders remain. */
export function protocolNote(course:string,rows:number[][]):string|undefined{
  const near=(x:number,y:number)=>Math.abs(x-y)<1e-10
  switch(course){
    case 'calc2':
      if(rows.some(([d,,f])=>f!==(d===0?1:1.25)))return 'Check each rise against the length ratio. Sloping up or down changes the distance by the same amount.'
      break
    case 'physics1': {
      // The rig reports stroke to four decimal places. The line through
      // its 3 m/s calibration is exact to hundredths on this speed grid.
      const checks:string[]=[]
      const predictions:number[]=[],readings:number[]=[]
      rows.forEach(([v,p,x],i)=>{
        if(!near(p,.5*v))predictions.push(i+1)
        if(Math.abs(x-v*v/6)>.00005+1e-12)readings.push(i+1)
      })
      const where=(r:number[])=>(r.length===1?'row ':'rows ')+r.join(', ')
      if(rows.some(([v])=>v===3))checks.push('Use the 3 m/s run to set the line. Choose three other speeds to test it.')
      if(predictions.length)checks.push('Recalculate the straight-line estimate in '+where(predictions)+' from the 3 m/s calibration. Keep hundredths of a meter.')
      if(readings.length)checks.push('Recheck Stopping stroke in '+where(readings)+' for the listed speeds at 12 kg, 36 N and 2 s. Copy all displayed decimals.')
      if(checks.length)return checks.join(' ')
      break
    }
    case 'computing':
      if(rows.some(([t,x,y])=>x!==+(t>300)||y!==+(t>=350)))return 'Check the two flags against the elapsed milliseconds. Round only the second test, taking an exact half upward.'
      if(!rows.some(([t])=>t===300)||!rows.some(([t])=>t>300&&t<350)||!rows.some(([t])=>t>350))return 'Include 300 ms, one duration from 301 to 349 ms and one above 350 ms.'
      break
    case 'graphics':
      if(rows.some(([m,h])=>!Number.isInteger(m-h)||!Number.isInteger(m+h)))return 'Check the two ends of each bracket. Both should land on numbered divisions of the original scale.'
      break
    case 'physics2':
      if(rows.some(([k,,c])=>!near(1.77*k,c)))return 'Check each per-area entry against its material. Multiply by the patch area only once.'
      break
    case 'materials':
      if(rows.some(([n,p])=>p!==12.5*n))return 'Check each row percentage against the number of dark cells out of eight.'
      break
    case 'numerical':
      if(rows.some(([A,m,h])=>{
        // None of the permitted area tenths has a positive binary-fraction root on this grid.
        const l=m-h,u=m+h
        return h!==.0625||!Number.isInteger(8*l)||l*l>A||u*u<A
      }))return 'Check that you kept three successive half-intervals. Squared endpoints should still bracket the required area.'
      break
    case 'statistics':
      if(rows.some(([r,l])=>r+l!==9))return 'Check the two counts against the same target. Include the matching label in each search.'
      break
    case 'fluids':
      if(rows.some(([,flow,twice,total])=>!near(2*flow,twice)||total!==12))return 'Check the doubling and the branch sum. Pause at 100% Run position with the 12 L/min supply.'
      break
    case 'measure':
      if(rows.some(([l,r,d])=>r-l!==d))return 'Compare each span with the difference between its two tick indices.'
      break
    case 'mechatronics':
      if(rows.some(([n,m])=>n!==m))return 'Review the pulse brackets using the counted highs and the two neighboring zeros spaced on the 1 ms clock.'
      break
    case 'energy':
      if(rows.some(([d,t,n,e])=>n!==[6,2,5,5,4,5,6,3,7,6][d]||!near(t*.020,e)))return 'Check the digit against its segment count and the dwell against the energy for just one lit segment.'
      break
    case 'practice':
      if(new Set(rows.map(r=>r[1])).size!==4||rows.some(([a,b])=>b>12||a!==5+(b-1)%4))return 'Use four different target letters on one row. Include setup and the key visit in A, then count only within the chosen group.'
      break
    case 'capstone1':
      if(rows.some(([n,s,x,y])=>s<=n&&(x!==+(n-s<2)||y!==+(n<2))))return 'Check which count is below two. Subtract the overlap for the reference flag only.'
      break
    case 'robotics':
      // For the current five-angle list only. Recompute if any angles are added.
      if(rows.some(([a,b,p])=>a<b&&p!==(a<=0&&b>=0?40:20)))return 'Check the peak inside the sweep and at its endpoints. Does the path include the zero angle?'
      break
    case 'fracture':
      if(rows.some(([l,r,x,y])=>l<=r&&(x!==+(r-l+1>=3)||y!==+([4,8,12,16].some(i=>i>=l&&i<=r)))))return 'Count both end cells in the priority test. Check the inspection positions separately.'
      break
  }
}
