import {useId,useState} from 'react'

/** Opening help is part of the attempt record. Closing it is only a reading
 * preference. Keep the same trigger mounted so keyboard focus survives. */
export function useStudyHelp(recorded:boolean,record:()=>void){
  const id=useId()
  const [closed,close]=useState(false)
  const open=recorded&&!closed
  return {
    id,open,
    trigger:{
      type:'button' as const,
      'aria-expanded':open,
      'aria-controls':open?id:undefined,
      onClick:()=>{
        if(!recorded)record()
        close(open)
      },
    },
  }
}
