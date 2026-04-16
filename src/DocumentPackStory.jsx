import { useEffect, useRef } from 'react'
import './SlideVisual.css'
import './DocumentPackStory.css'

const ROUND_TITLES = [
  '1st message',
  '2nd message',
  '3rd message',
  '4th message',
  '5th message',
]

const LIVE_TEXT = [
  'First message: first packet.',
  'Second message: new exchange only.',
  'Second message: full thread through second reply.',
  'Third message: full thread through third reply.',
  'Fourth message: full thread through fourth reply.',
  'Fifth message: full thread through fifth reply.',
]

function DocRow({ label, focus, staggerIndex = 0 }) {
  return (
    <div
      className={'sv-doc-row dps-row-enter' + (focus ? ' sv-doc-row--focus' : '')}
      style={{ animationDelay: `${staggerIndex * 44}ms` }}
    >
      <span className="sv-doc-core">
        <span className="sv-doc-bracket">[</span>
        <span className="sv-doc-label">{label}</span>
        <span className="sv-doc-bracket">]</span>
      </span>
    </div>
  )
}

function rowsFull(maxPair) {
  let s = 0
  const list = [
    <DocRow key="sys" label="System prompt" staggerIndex={s++} />,
    <DocRow key="ctx" label="Context files" staggerIndex={s++} />,
  ]
  for (let p = 1; p <= maxPair; p += 1) {
    const isLast = p === maxPair
    list.push(
      <DocRow
        key={`u${p}`}
        label={`Your message ${p}`}
        focus={isLast}
        staggerIndex={s++}
      />,
    )
    list.push(
      <DocRow key={`l${p}`} label={`LLM reply ${p}`} staggerIndex={s++} />,
    )
  }
  return <>{list}</>
}

function rowsTeaser() {
  return (
    <>
      <DocRow label="Your message 2" focus staggerIndex={0} />
      <DocRow label="LLM reply 2" staggerIndex={1} />
    </>
  )
}

/** Which round block (0–4) receives scroll alignment for this step. */
function scrollBlockIndexForStep(s) {
  if (s <= 0) return 0
  if (s <= 2) return 1
  return s - 1
}

function fitArticleInViewport(viewport, article, behavior) {
  if (!viewport || !article) return
  const vpRect = viewport.getBoundingClientRect()
  const ar = article.getBoundingClientRect()
  const pad = 8
  let next = viewport.scrollTop
  if (ar.bottom > vpRect.bottom - pad) {
    next += ar.bottom - vpRect.bottom + pad
  }
  if (ar.top < vpRect.top + pad) {
    next += ar.top - vpRect.top - pad
  }
  viewport.scrollTo({ top: next, behavior })
}

export function DocumentPackStory({ step }) {
  const b0 = useRef(null)
  const b1 = useRef(null)
  const b2 = useRef(null)
  const b3 = useRef(null)
  const b4 = useRef(null)
  const blockRefs = [b0, b1, b2, b3, b4]
  const prevScrollIdx = useRef(-1)
  const prevStep = useRef(step)
  const viewportRef = useRef(null)

  useEffect(() => {
    const was = prevStep.current
    prevStep.current = step

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior = reduce ? 'auto' : 'smooth'

    const idx = scrollBlockIndexForStep(step)
    if (idx !== prevScrollIdx.current) {
      prevScrollIdx.current = idx
      const el = blockRefs[idx]?.current
      const vp = viewportRef.current
      if (!el || !vp) return
      const run = () =>
        el.scrollIntoView({
          behavior,
          block: 'start',
          inline: 'nearest',
        })
      if (reduce) run()
      else requestAnimationFrame(() => requestAnimationFrame(run))
      return
    }

    if (was === 1 && step === 2) {
      const vp = viewportRef.current
      const article = blockRefs[1]?.current
      const runFit = () => fitArticleInViewport(vp, article, behavior)
      if (reduce) runFit()
      else requestAnimationFrame(() => requestAnimationFrame(runFit))
    }
  }, [step])

  return (
    <div className="dps-root">
      <p className="dps-live" aria-live="polite">
        {LIVE_TEXT[step] ?? ''}
      </p>
      <div
        ref={viewportRef}
        className="dps-viewport"
        tabIndex={-1}
        aria-label="How the packet grows with each send"
      >
        <div className="dps-track">
          <article
            ref={blockRefs[0]}
            className="dps-round dps-round--first"
            aria-label={`${ROUND_TITLES[0]}, through first model reply`}
          >
            <h2 className="dps-round-title dps-head-enter">{ROUND_TITLES[0]}</h2>
            <div className="dps-sep dps-head-enter dps-head-enter--after" aria-hidden />
            <div className="dps-rows">{rowsFull(1)}</div>
          </article>

          <article
            ref={blockRefs[1]}
            className="dps-round"
            hidden={step < 1}
            aria-label={
              step === 1
                ? `${ROUND_TITLES[1]}, new exchange only`
                : `${ROUND_TITLES[1]}, full thread through second reply`
            }
          >
            <h2 className="dps-round-title dps-head-enter">{ROUND_TITLES[1]}</h2>
            <div className="dps-sep dps-head-enter dps-head-enter--after" aria-hidden />
            <div className="dps-rows" key={step >= 2 ? 'r2-full' : 'r2-tease'}>
              {step === 1 ? rowsTeaser() : null}
              {step >= 2 ? rowsFull(2) : null}
            </div>
          </article>

          <article
            ref={blockRefs[2]}
            className="dps-round"
            hidden={step < 3}
            aria-label={`${ROUND_TITLES[2]}, full thread through third reply`}
          >
            <h2 className="dps-round-title dps-head-enter">{ROUND_TITLES[2]}</h2>
            <div className="dps-sep dps-head-enter dps-head-enter--after" aria-hidden />
            <div className="dps-rows">{step >= 3 ? rowsFull(3) : null}</div>
          </article>

          <article
            ref={blockRefs[3]}
            className="dps-round"
            hidden={step < 4}
            aria-label={`${ROUND_TITLES[3]}, full thread through fourth reply`}
          >
            <h2 className="dps-round-title dps-head-enter">{ROUND_TITLES[3]}</h2>
            <div className="dps-sep dps-head-enter dps-head-enter--after" aria-hidden />
            <div className="dps-rows">{step >= 4 ? rowsFull(4) : null}</div>
          </article>

          <article
            ref={blockRefs[4]}
            className="dps-round"
            hidden={step < 5}
            aria-label={`${ROUND_TITLES[4]}, full thread through fifth reply`}
          >
            <h2 className="dps-round-title dps-head-enter">{ROUND_TITLES[4]}</h2>
            <div className="dps-sep dps-head-enter dps-head-enter--after" aria-hidden />
            <div className="dps-rows">{step >= 5 ? rowsFull(5) : null}</div>
          </article>
        </div>
      </div>
    </div>
  )
}
