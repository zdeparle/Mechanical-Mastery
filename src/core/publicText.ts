/** Only public, versioned readings belong here. A visit on an older tab
 * may still refer to the prior edition after the new worker activates. */
export function publicText(path: string) {
  return import.meta.env.DEV ? path : '/readings/' + __READING_ID__ + path
}
