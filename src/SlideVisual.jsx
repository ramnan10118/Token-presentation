import './SlideVisual.css'

export function SlideVisual({ type }) {
  if (!type) return null

  if (type === 'tokens') {
    return (
      <div className="sv sv-tokens" aria-hidden>
        {['Design', 'is', 'chunks', 'of', 'text'].map((w, i) => (
          <span key={i} className="sv-token">
            {w}
          </span>
        ))}
      </div>
    )
  }

  if (type === 'window') {
    return (
      <div className="sv sv-window" aria-hidden>
        <div className="sv-window-bar">
          <span>Older</span>
          <span className="sv-window-mid">Room for today</span>
          <span>Newer</span>
        </div>
        <p className="sv-window-note">What does not fit can quietly drop away</p>
      </div>
    )
  }

  if (type === 'list') {
    return (
      <ul className="sv sv-checklist" aria-hidden>
        <li>Short prompts</li>
        <li>Point the model</li>
        <li>Check the output</li>
      </ul>
    )
  }

  if (type === 'token-session-table') {
    const rows = [
      ['Cursor system prompt', '1,000'],
      ['SKILL.md loaded', '600'],
      ['primitives.md loaded', '400'],
      ['Your message 1', '50'],
      ['Cursor reply 1 (code block)', '300'],
      ['Your message 2', '30'],
      ['Cursor reply 2 (code block)', '400'],
      ['Your message 3', '40'],
      ['Cursor reply 3 (explanation + code)', '500'],
      ['Your message 4', '20'],
      ['Cursor reply 4', '350'],
      ['Your message 5 (new ask)', '25'],
      ['Total sent on message 5', '~3,715 tokens'],
    ]
    return (
      <div
        className="sv sv-token-session"
        role="region"
        aria-label="Example token breakdown for one send"
      >
        <div className="sv-token-session-table-wrap">
          <table className="sv-token-session-table">
            <thead>
              <tr>
                <th scope="col">Item</th>
                <th scope="col">Approximate tokens</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([item, tokens], i) => {
                const emphasis = i >= rows.length - 2
                return (
                  <tr
                    key={item}
                    className={
                      'sv-token-session-row sv-token-session-row--enter' +
                      (emphasis ? ' sv-token-session-row--emph' : '')
                    }
                    style={{ animationDelay: `${i * 42}ms` }}
                  >
                    <td>{item}</td>
                    <td>{tokens}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <p className="sv-token-session-foot">
          Your actual new message — 25 tokens. But you&apos;re sending 3,715
          because everything else comes along for the ride.
        </p>
      </div>
    )
  }

  if (type === 'prediction-walkthrough') {
    const steps = [
      { q: 'Most likely first token?', a: 'import' },
      { q: 'After import, what comes next?', a: '{' },
      { q: 'After import {, what comes next?', a: 'Button' },
      { q: 'After import { Button, what comes next?', a: '}' },
      { q: 'After import { Button }, what comes next?', a: 'from' },
    ]
    return (
      <div
        className="sv sv-prediction"
        role="region"
        aria-label="Step by step next-token choices"
      >
        <ol className="sv-prediction-steps">
          {steps.map((s, i) => (
            <li key={i} className="sv-prediction-step">
              <div className="sv-prediction-q">{s.q}</div>
              <div className="sv-prediction-a">
                <span className="sv-prediction-a-label">Answer:</span>{' '}
                <code className="sv-prediction-code">{s.a}</code>
              </div>
            </li>
          ))}
        </ol>
      </div>
    )
  }

  if (type === 'compounding-effect') {
    const rows = [
      { msg: 1, tokens: '~2,050 tokens' },
      { msg: 2, tokens: '~2,400 tokens' },
      { msg: 3, tokens: '~2,830 tokens' },
      { msg: 4, tokens: '~3,380 tokens' },
      { msg: 5, tokens: '~3,715 tokens' },
      { msg: 10, tokens: '~6,000+ tokens' },
      { msg: 20, tokens: '~12,000+ tokens' },
    ]
    return (
      <div
        className="sv sv-compound"
        role="region"
        aria-label="How token count grows with each message in a thread"
      >
        <div className="sv-compound-block">
          <ul className="sv-compound-list">
            {rows.map(({ msg, tokens }, i) => (
              <li
                key={msg}
                className="sv-compound-li sv-compound-li--enter"
                style={{ animationDelay: `${i * 48}ms` }}
              >
                <span className="sv-compound-lead">
                  Message {msg} sent
                </span>
                <span className="sv-compound-arrow" aria-hidden>
                  →
                </span>
                <span className="sv-compound-val">{tokens}</span>
              </li>
            ))}
          </ul>
          <div className="sv-compound-footwrap">
            <p className="sv-compound-foot">
              The cost per message keeps growing even if your actual messages
              stay the same length.
            </p>
            <p className="sv-compound-foot">
              By message 20 you might be spending 6x what you spent on message
              1 — for the same size ask.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return null
}
