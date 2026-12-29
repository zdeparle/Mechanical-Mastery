import {strict as assert} from 'node:assert'
export const scale=(u:number[],a:number)=>u.map(x=>a*x)
export const norm=(u:number[])=>Math.hypot(...u)
export const unit=(u:number[])=>scale(u,1/norm(u))
export const cross=([x,y,z]:number[],[r,s,t]:number[])=>[y*t-z*s,z*r-x*t,x*s-y*r]
export const dot=(u:number[],v:number[])=>u.reduce((s,x,i)=>s+x*v[i],0)
export const add=(u:number[],v:number[])=>u.map((x,i)=>x+v[i])
export const sub=(u:number[],v:number[])=>add(u,scale(v,-1))
export function solve(...rows:number[][]) {
 const n=rows.length
 for(let i=0;i<n;i++){
   const col=rows.slice(i).map(r=>Math.abs(r[i]))
   const j=i+col.indexOf(Math.max(...col))
   ;[rows[i],rows[j]]=[rows[j],rows[i]]
   assert.ok(rows[i].length===n+1&&Math.abs(rows[i][i])>1e-14)
   rows[i]=scale(rows[i],1/rows[i][i])
   for(let r=0;r<n;r++)if(r!==i)rows[r]=sub(rows[r],scale(rows[i],rows[r][i]))
 }
 return rows.map(r=>r[n])
}
export function second(f:(v:number)=>number,x:number,h=.005){
 const d=(h:number)=>(f(x+h)+f(x-h)-2*f(x))/(h*h)
 return (4*d(h/2)-d(h))/3
}
