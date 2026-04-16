/** Story lines for the token slide. First phrase gets a word-split beat once. */
export const TOKEN_STORY_PHRASES = [
  'How does it consume tokens?',
  'How does it consume backgroundcolor tokens?',
  'How does it consume backgroundColor tokens?',
  'How does it consume BACKGROUNDCOLOR tokens?',
  'How does it consume backgrouund tokens?',
  'How does it consume #FF4394 token',
]

/** Inclusive max step index on the token slide (then Next goes to the following slide). */
export const TOKEN_STORY_FINAL_STEP_INDEX = TOKEN_STORY_PHRASES.length

export function phraseIndexForStoryStep(step) {
  return step <= 1 ? 0 : step - 1
}

export function showWordSplitForStoryStep(step) {
  return step === 1
}
