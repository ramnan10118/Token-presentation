import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react'
import {
  firstSlideIndexForSectionKey,
  navHighlightSectionKey,
  PACKET_DETAIL_SLIDE_IDS,
  sectionMeta,
  slides,
  sectionLabelForKey,
} from './slides'
import { SlideVisual } from './SlideVisual.jsx'
import { TOKEN_STORY_FINAL_STEP_INDEX } from './tokenStoryPhrases.js'
import { PACK_STORY_FINAL_STEP_INDEX } from './documentPackStorySteps.js'
import { DocumentPackStory } from './DocumentPackStory.jsx'
import './App.css'

const TokenVisualizer = lazy(() =>
  import('./TokenVisualizer.jsx').then((m) => ({ default: m.TokenVisualizer })),
)

export default function App() {
  const [index, setIndex] = useState(0)
  const [tokenStep, setTokenStep] = useState(0)
  const [packStep, setPackStep] = useState(0)
  const total = slides.length
  const slide = slides[index]
  const isTokenSlide = slide.layout === 'token-viz'
  const isPackStorySlide = slide.layout === 'pack-story'
  const isWideTableSlide = slide.visual === 'token-session-table'
  const isCompoundSlide = slide.visual === 'compounding-effect'
  const isPacketDetailSlide = PACKET_DETAIL_SLIDE_IDS.has(slide.id)
  const isAgendaSlide = slide.layout === 'agenda'
  const activeNavKey = navHighlightSectionKey(slide.sectionKey)

  const go = useCallback(
    (delta) => {
      setIndex((i) => Math.min(total - 1, Math.max(0, i + delta)))
    },
    [total],
  )

  useEffect(() => {
    setTokenStep(0)
    setPackStep(0)
  }, [index])

  const handleNext = useCallback(() => {
    if (isTokenSlide && tokenStep < TOKEN_STORY_FINAL_STEP_INDEX) {
      setTokenStep((s) => s + 1)
      return
    }
    if (isPackStorySlide && packStep < PACK_STORY_FINAL_STEP_INDEX) {
      setPackStep((s) => s + 1)
      return
    }
    go(1)
  }, [
    go,
    isTokenSlide,
    tokenStep,
    isPackStorySlide,
    packStep,
  ])

  const handlePrev = useCallback(() => {
    if (isTokenSlide && tokenStep > 0) {
      setTokenStep((s) => s - 1)
      return
    }
    if (isPackStorySlide && packStep > 0) {
      setPackStep((s) => s - 1)
      return
    }
    go(-1)
  }, [go, isTokenSlide, tokenStep, isPackStorySlide, packStep])

  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target?.tagName
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        e.target?.isContentEditable
      ) {
        return
      }
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault()
        handleNext()
      }
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault()
        handlePrev()
      }
      if (e.key === 'Home') {
        e.preventDefault()
        setIndex(0)
      }
      if (e.key === 'End') {
        e.preventDefault()
        setIndex(total - 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [handleNext, handlePrev, total])

  const rail = useMemo(() => {
    return slides.map((s, i) => ({
      i,
      active: i === index,
      passed: i < index,
      section: sectionLabelForKey(s.sectionKey),
    }))
  }, [index])

  const nextDisabled = index >= total - 1
  const backDisabled =
    index <= 0 && tokenStep <= 0 && packStep <= 0
  const showSectionNav = index >= 2

  return (
    <div className="deck">
      <div
        className={
          'deck-section-nav-wrap' +
          (showSectionNav
            ? ' deck-section-nav-wrap--visible'
            : ' deck-section-nav-wrap--hidden')
        }
        aria-hidden={!showSectionNav}
      >
        <nav className="deck-section-nav" aria-label="Presentation sections">
          {sectionMeta.map(({ key, label }, i) => {
            const stepNum = i + 1
            const active = activeNavKey === key
            return (
              <button
                key={key}
                type="button"
                className={
                  'deck-section-nav-item' +
                  (active ? ' deck-section-nav-item-active' : '')
                }
                aria-label={label}
                aria-current={active ? 'step' : undefined}
                title={label}
                onClick={() => setIndex(firstSlideIndexForSectionKey(key))}
              >
                <span className="deck-section-nav-num">{stepNum}</span>
                <span className="deck-section-nav-label">{label}</span>
              </button>
            )
          })}
        </nav>
      </div>

      <header className="deck-top">
        <span className="deck-section-pill">
          {sectionLabelForKey(slide.sectionKey)}
        </span>
        <span className="deck-counter">
          {index + 1} / {total}
        </span>
      </header>

      <main
        className={
          'deck-main' +
          (isTokenSlide ? ' deck-main--tokenViz' : '') +
          (isPackStorySlide ? ' deck-main--packStory' : '') +
          (isWideTableSlide ? ' deck-main--tokenTable' : '') +
          (isCompoundSlide ? ' deck-main--compound' : '') +
          (isPacketDetailSlide ? ' deck-main--packetDetail' : '') +
          (index === 0 ? ' deck-main--introTitle' : '')
        }
      >
        {isTokenSlide ? (
          <Suspense
            fallback={<p className="deck-token-fallback">Loading tokenizer…</p>}
          >
            <TokenVisualizer step={tokenStep} />
          </Suspense>
        ) : isPackStorySlide ? (
          <>
            {slide.headline ? (
              <h1 className="deck-headline">{slide.headline}</h1>
            ) : null}
            {slide.supporting ? (
              <p className="deck-supporting">{slide.supporting}</p>
            ) : null}
            <DocumentPackStory step={packStep} />
          </>
        ) : isAgendaSlide ? (
          <div className="deck-agenda">
            <h1 className="deck-headline">{slide.headline}</h1>
            <ol className="deck-agenda-list">
              {sectionMeta.map((s, i) => (
                <li key={s.key} className="deck-agenda-item">
                  <span className="deck-agenda-num">{i + 1}</span>
                  {s.label}
                </li>
              ))}
            </ol>
          </div>
        ) : (
          <>
            {slide.headline ? (
              <h1 className="deck-headline">{slide.headline}</h1>
            ) : null}
            {slide.supporting ? (
              <p className="deck-supporting">{slide.supporting}</p>
            ) : null}
            <SlideVisual type={slide.visual} />
          </>
        )}
      </main>

      <footer className="deck-footer">
        <div className="deck-rail" role="tablist" aria-label="Slides">
          {rail.map((dot) => (
            <button
              key={dot.i}
              type="button"
              className={
                'deck-dot' +
                (dot.active ? ' deck-dot-active' : '') +
                (dot.passed ? ' deck-dot-passed' : '')
              }
              title={dot.section}
              aria-label={`Go to slide ${dot.i + 1}`}
              aria-current={dot.active ? 'true' : undefined}
              onClick={() => setIndex(dot.i)}
            />
          ))}
        </div>
        <div className="deck-nav">
          <button
            type="button"
            className="deck-btn"
            onClick={handlePrev}
            disabled={backDisabled}
          >
            Back
          </button>
          <button
            type="button"
            className="deck-btn deck-btn-primary"
            onClick={handleNext}
            disabled={nextDisabled}
          >
            Next
          </button>
        </div>
        <p className="deck-hint">Arrow keys or space · Click dots to jump</p>
      </footer>
    </div>
  )
}
