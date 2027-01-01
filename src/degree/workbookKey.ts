/** The offline shell needs the same record address as the reader, even
 * when it cannot load a course or its grading code. */
export const workbookKey=(course:string,week:string,part:string)=>'coursework:'+course+':'+week+':'+part
