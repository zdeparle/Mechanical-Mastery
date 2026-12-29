/** Only a real weekly or investigation question can hold a first check.
 * Keep this validator independent of the course catalog on the sync server. */
export const fixedPractice=(key:string)=>/^coursework:[a-z][a-z0-9-]{1,28}:(?:0[1-9]|1[0-4]):(?:q[1-9]\d?-[0-9a-f]{12}|lab-[0-9a-f]{12}-q[1-5])-first$/.test(key)
