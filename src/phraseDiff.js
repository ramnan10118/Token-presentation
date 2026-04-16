/**
 * Word-level diff: shared prefix, shared suffix, and differing middle.
 * Used so only the middle animates; prefix/suffix stay visually stable.
 */
export function diffPhraseWords(prev, next) {
  const a = prev.trim().split(/\s+/).filter(Boolean)
  const b = next.trim().split(/\s+/).filter(Boolean)
  let i = 0
  while (i < a.length && i < b.length && a[i] === b[i]) i++

  let j = 0
  while (
    j < a.length - i &&
    j < b.length - i &&
    a[a.length - 1 - j] === b[b.length - 1 - j]
  ) {
    j++
  }

  const prefix = a.slice(0, i)
  const suffix = a.slice(a.length - j)
  const prevMid = a.slice(i, a.length - j)
  const nextMid = b.slice(i, b.length - j)

  return { prefix, suffix, prevMid, nextMid }
}
