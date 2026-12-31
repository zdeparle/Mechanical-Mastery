export const answers:Record<string,()=>number[]>={
  '07':()=>{
    const inflate=1.04,nominal=1.05*inflate
    const flows=[-9000,2800*inflate,2800*inflate**2,4600*inflate**3]
    const pv=flows.reduce((total,f,i)=>total+f/nominal**i,0)
    const factor=[1,2,3].reduce((sum,i)=>sum+(inflate/nominal)**i,0)
    const varied=pv-600*inflate/nominal
    const premium=1800-varied*(nominal/inflate)**3
    const mils=Math.round(1000*premium)
    if(Math.abs(premium-mils/1000)>1e-9)throw Error('Premium exceeds three decimal places')
    return [100*(nominal-1),flows[2],pv,2800-pv/factor,varied,mils/1000]
  },
  '14':()=>{
    // Enumerate both orders of the shared specialist and the permitted reductions.
    const schedule=(b:number,c:number)=>{
      const bFirst=Math.max(2+b+3,2+b+c+1)+2
      const cFirst=Math.max(2+c+b+3,2+c+1)+2
      return [bFirst,cFirst]
    }
    const [best,other]=schedule(4,3)
    const min=Math.min(...[0,1].flatMap(i=>[0,1].map(j=>Math.min(...schedule(4-i,3-j))<=11?i*700+j*250:Infinity)))
    return [best,other,min,Math.max(2+4+3,2+3+1)+2,Math.max(2+4+3,2+3+1)+2+1]
  }
}
