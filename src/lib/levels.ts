// The levels of the lessons, in the words players use for themselves. One list for /admin, the filter
// and the lesson pages, so the three always say the same.
export const LEVELS = [
  { value: 'beginner', label: 'Beginner', meaning: 'You have never played, or you are still learning to keep the ball in.' },
  { value: 'improver', label: 'Improver', meaning: 'You can play a rally and want more control.' },
  { value: 'competitive', label: 'Competitive', meaning: 'You play matches and want to win more of them.' },
] as const

export type Level = (typeof LEVELS)[number]['value']

/** The level with this value, or undefined for anything else, such as a mistyped address. */
export function findLevel(value: unknown) {
  return LEVELS.find((level) => level.value === value)
}
