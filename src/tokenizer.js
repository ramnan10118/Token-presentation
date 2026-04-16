import { Tiktoken } from 'js-tiktoken/lite'
import cl100k from 'js-tiktoken/ranks/cl100k_base'

let _enc

/** Lazily construct cl100k_base encoder (same family as many ChatGPT-era models). */
export function getEncoder() {
  if (!_enc) _enc = new Tiktoken(cl100k)
  return _enc
}

/**
 * @param {string} text
 * @returns {{ ids: number[], pieces: string[] }}
 */
export function tokenizeToPieces(text) {
  const enc = getEncoder()
  const ids = enc.encode(text)
  const pieces = ids.map((id) => enc.decode([id]))
  return { ids, pieces }
}
