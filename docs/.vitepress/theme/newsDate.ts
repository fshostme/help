/**
 * A news post's date as written in its frontmatter ("1st February 2027"),
 * turned into a real date. The "st", "nd", "rd" and "th" are dropped first,
 * because a date with them in can't be read. Returns null when the text is
 * not a date.
 */
export function parseNewsDate(text: string | undefined): Date | null {
  if (!text) {
    return null
  }

  const date = new Date(`${String(text).replace(/(\d+)(st|nd|rd|th)\b/i, '$1')} UTC`)

  return Number.isNaN(date.getTime()) ? null : date
}
