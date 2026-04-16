import { useEffect, useMemo, useRef, useState } from 'react'
import { diffPhraseWords } from './phraseDiff.js'
import { tokenizeToPieces } from './tokenizer.js'
import {
  phraseIndexForStoryStep,
  showWordSplitForStoryStep,
  TOKEN_STORY_PHRASES,
} from './tokenStoryPhrases.js'
import './TokenVisualizer.css'

function wordsFromPhrase(phrase) {
  return phrase.trim().split(/\s+/).filter(Boolean)
}

/**
 * @typedef {{ phraseIdx: number, split: boolean, phase: 'steady' | 'split-in' | 'split-out' | 'phrase-out' | 'phrase-in' }} View
 */

function wordSpan(w, reactKey, className, wi) {
  return (
    <span
      key={reactKey}
      className={className}
      style={wi != null ? { '--wi': wi } : undefined}
    >
      {w}
    </span>
  )
}

export function TokenVisualizer({ step }) {
  const prevStepRef = useRef(step)
  const timersRef = useRef([])

  const [view, setView] = useState(() => ({
    phraseIdx: phraseIndexForStoryStep(step),
    split: showWordSplitForStoryStep(step),
    phase:
      step === 1 ? 'split-in' : step === 0 ? 'steady' : 'steady',
  }))

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []
  }

  useEffect(() => {
    const prev = prevStepRef.current
    prevStepRef.current = step
    clearTimers()

    const schedule = (fn, ms) => {
      const id = setTimeout(fn, ms)
      timersRef.current.push(id)
    }

    if (step < prev) {
      const idx = phraseIndexForStoryStep(step)
      const split = showWordSplitForStoryStep(step)
      setView({
        phraseIdx: idx,
        split,
        phase: split ? 'split-in' : 'steady',
      })
      return clearTimers
    }

    if (step === 0) {
      setView({ phraseIdx: 0, split: false, phase: 'steady' })
      return clearTimers
    }

    if (prev === 0 && step === 1) {
      setView({ phraseIdx: 0, split: true, phase: 'split-in' })
      return clearTimers
    }

    const outMs = (fromIdx, toIdx) => {
      const { prevMid } = diffPhraseWords(
        TOKEN_STORY_PHRASES[fromIdx],
        TOKEN_STORY_PHRASES[toIdx],
      )
      return prevMid.length === 0 ? 90 : 240
    }

    if (prev === 1 && step === 2) {
      setView({ phraseIdx: 0, split: true, phase: 'split-out' })
      schedule(() => {
        setView({ phraseIdx: 1, split: false, phase: 'phrase-in' })
        schedule(() => {
          setView({ phraseIdx: 1, split: false, phase: 'steady' })
        }, 720)
      }, 460)
      return clearTimers
    }

    if (prev >= 2 && step > prev) {
      const fromIdx = phraseIndexForStoryStep(prev)
      const toIdx = phraseIndexForStoryStep(step)
      const waitOut = outMs(fromIdx, toIdx)
      setView({ phraseIdx: fromIdx, split: false, phase: 'phrase-out' })
      schedule(() => {
        setView({ phraseIdx: toIdx, split: false, phase: 'phrase-in' })
        schedule(() => {
          setView({ phraseIdx: toIdx, split: false, phase: 'steady' })
        }, 720)
      }, waitOut)
      return clearTimers
    }

    const idx = phraseIndexForStoryStep(step)
    const split = showWordSplitForStoryStep(step)
    setView({
      phraseIdx: idx,
      split,
      phase: split ? 'split-in' : 'steady',
    })
    return clearTimers
  }, [step])

  const phrase = TOKEN_STORY_PHRASES[view.phraseIdx]
  const words = useMemo(() => wordsFromPhrase(phrase), [phrase])

  /** Real tokenizer pieces so punctuation (e.g. ?) gets its own bar, matching the token count. */
  const splitSegments = useMemo(() => {
    try {
      return tokenizeToPieces(phrase).pieces
        .map((p) => p.trim())
        .filter(Boolean)
    } catch {
      return wordsFromPhrase(phrase)
    }
  }, [phrase])

  const diffPair = useMemo(() => {
    if (view.split) return null
    if (view.phase === 'phrase-out') {
      const toIdx = phraseIndexForStoryStep(step)
      return { fromIdx: view.phraseIdx, toIdx }
    }
    if (view.phase === 'phrase-in') {
      const fromIdx = phraseIndexForStoryStep(Math.max(0, step - 1))
      return { fromIdx, toIdx: view.phraseIdx }
    }
    return null
  }, [view.phase, view.phraseIdx, view.split, step])

  const diffParts = useMemo(() => {
    if (!diffPair) return null
    return diffPhraseWords(
      TOKEN_STORY_PHRASES[diffPair.fromIdx],
      TOKEN_STORY_PHRASES[diffPair.toIdx],
    )
  }, [diffPair])

  const tokenCount = useMemo(() => {
    const idx =
      view.phase === 'phrase-out' ? view.phraseIdx : view.phraseIdx
    const text = TOKEN_STORY_PHRASES[idx]
    try {
      return tokenizeToPieces(text).pieces.length
    } catch {
      return 0
    }
  }, [view.phase, view.phraseIdx])

  const lineClass =
    'token-viz-line' +
    (view.split ? ' token-viz-line--split' : '') +
    (view.phase === 'split-in' ? ' token-viz-line--splitIn' : '') +
    (view.phase === 'split-out' ? ' token-viz-line--splitOut' : '') +
    (view.phase === 'phrase-out' ? ' token-viz-line--diffOut' : '') +
    (view.phase === 'phrase-in' ? ' token-viz-line--diffIn' : '')

  const renderDiffRow = () => {
    if (!diffParts) return null
    const { prefix, suffix, prevMid, nextMid } = diffParts
    const stableCls = 'token-viz-plainWord token-viz-plainWord--stable'

    if (view.phase === 'phrase-out') {
      let wi = 0
      return (
        <>
          {prefix.map((w, i) =>
            wordSpan(w, `out-p-${i}-${w}`, stableCls),
          )}
          {prevMid.map((w, i) =>
            wordSpan(
              w,
              `out-m-${i}-${w}`,
              'token-viz-plainWord token-viz-plainWord--midOut',
              wi++,
            ),
          )}
          {suffix.map((w, i) =>
            wordSpan(w, `out-s-${i}-${w}`, stableCls),
          )}
        </>
      )
    }

    let wi = 0
    return (
      <>
        {prefix.map((w, i) =>
          wordSpan(w, `in-p-${i}-${w}`, stableCls),
        )}
        {nextMid.map((w, i) =>
          wordSpan(
            w,
            `in-m-${i}-${w}`,
            'token-viz-plainWord token-viz-plainWord--midIn',
            wi++,
          ),
        )}
        {suffix.map((w, i) =>
          wordSpan(w, `in-s-${i}-${w}`, stableCls),
        )}
      </>
    )
  }

  const lineKey =
    view.split || view.phase === 'steady'
      ? `line-${step}-${view.phase}-${view.phraseIdx}`
      : `line-${step}-${view.phase}-${diffPair?.fromIdx}-${diffPair?.toIdx}`

  return (
    <div className="token-viz">
      <div className="token-viz-body">
        <div className="token-viz-lineOuter">
          <p className={lineClass} key={lineKey}>
            {view.split ? (
              splitSegments.map((seg, i) => (
                <span
                  key={`${view.phraseIdx}-${i}-${seg}`}
                  className="token-viz-wordUnit"
                  style={{ '--wi': i }}
                >
                  {i > 0 ? (
                    <span className="token-viz-bar" aria-hidden="true" />
                  ) : null}
                  <span className="token-viz-word">{seg}</span>
                </span>
              ))
            ) : view.phase === 'phrase-out' || view.phase === 'phrase-in' ? (
              renderDiffRow()
            ) : (
              words.map((w, i) =>
                wordSpan(
                  w,
                  `${view.phraseIdx}-st-${i}-${w}`,
                  'token-viz-plainWord token-viz-plainWord--stable',
                ),
              )
            )}
          </p>
        </div>
        {step >= 1 ? (
          <p className="token-viz-meta" aria-live="polite">
            {tokenCount} tokens
          </p>
        ) : null}
      </div>
    </div>
  )
}
