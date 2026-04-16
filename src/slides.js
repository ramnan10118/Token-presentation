/**
 * One idea per slide. Optional `supporting` = one short line only.
 * `visual` keys match SlideVisual (or null).
 * `layout`: 'token-viz' | 'agenda' | 'pack-story' | undefined
 */

/** Slides with longer “how it bites” copy: wider supporting column, smaller type. */
export const PACKET_DETAIL_SLIDE_IDS = new Set([
  'p1-long-replies',
  'p1-double-skill',
  'p1-figma',
  'p1-debug',
  'limit-working-memory',
  'limit-scenario-a',
  'limit-scenario-b',
  'r1-next-token',
  'r1-prediction-example',
])

export const sectionMeta = [
  { key: 'what-is-a-token', label: 'What is a token' },
  { key: 'packet', label: 'How does LLM read?' },
  { key: 'reply', label: 'How the model writes a reply' },
  { key: 'limit', label: 'Hitting the limit' },
  { key: 'practices', label: 'Best practices' },
]

/** @type {Array<{ id: string, sectionKey: string, headline: string, supporting?: string, visual?:
    | 'tokens'
    | 'list'
    | 'token-session-table'
    | 'compounding-effect'
    | 'prediction-walkthrough'
    | null, layout?: 'token-viz' | 'agenda' | 'pack-story' }>} */
export const slides = [
  {
    id: 'intro-title',
    sectionKey: 'intro',
    headline: 'Tokens',
    supporting:
      'What they are, what rides along on each send, and simple habits.',
    visual: null,
  },
  {
    id: 'agenda',
    sectionKey: 'agenda',
    headline: "What we'll cover",
    supporting: '',
    visual: null,
    layout: 'agenda',
  },
  {
    id: 'token-definition',
    sectionKey: 'what-is-a-token',
    headline: 'What is a token?',
    supporting:
      'A token is the smallest chunk of text the AI reads and writes.',
    visual: null,
  },
  {
    id: 'token-viz',
    sectionKey: 'what-is-a-token',
    headline: '',
    supporting: '',
    visual: null,
    layout: 'token-viz',
  },

  // --- How the LLM reads (section: packet) ---
  {
    id: 'p1-fresh',
    sectionKey: 'packet',
    headline: 'Each send is a fresh document to someone who’s never met you.',
    supporting: 'No memory between clicks. Only what you put in this packet.',
    visual: null,
  },
  {
    id: 'p1-document-look',
    sectionKey: 'packet',
    headline: 'What that document looks like',
    supporting:
      'When you hit send on message 5, here is literally what gets assembled and sent.',
    visual: null,
    layout: 'pack-story',
  },
  {
    id: 'p1-stack',
    sectionKey: 'packet',
    headline: "Let's make this concrete with numbers",
    supporting:
      "Say you're working in Cursor on the Bike journey. A typical session might look like:",
    visual: 'token-session-table',
  },
  {
    id: 'p1-small-you',
    sectionKey: 'packet',
    headline: 'The compounding effect',
    supporting:
      'This is where it gets painful. Watch what happens as the conversation grows:',
    visual: 'compounding-effect',
  },
  {
    id: 'p1-long-replies',
    sectionKey: 'packet',
    headline: 'Long model replies sitting in history',
    supporting:
      'A big code dump plus explanation you did not ask for stays in the thread. Every later send includes the whole thing. Say early what you want (e.g. HTML only, no essay) so later sends stay lighter.',
    visual: null,
  },
  {
    id: 'p1-double-skill',
    sectionKey: 'packet',
    headline: 'Pasting skill files mid-conversation',
    supporting:
      'SKILL.md in message 1, then pasted again in message 6 “to be safe,” means two full copies in the packet. After that, you pay for both on every send.',
    visual: null,
  },
  {
    id: 'p1-figma',
    sectionKey: 'packet',
    headline: 'Pasting entire Figma specs',
    supporting:
      'You need one card but paste a whole flow. Most of that text does not help the card—and the packet keeps it and re-reads it on every send.',
    visual: null,
  },
  {
    id: 'p1-debug',
    sectionKey: 'packet',
    headline: 'Back and forth debugging',
    supporting:
      'Each round: short “still broken,” long reply with fix and explanation. A few rounds can add thousands of tokens before the bug is fixed.',
    visual: null,
  },

  // --- How the model writes a reply ---
  {
    id: 'r1-next-token',
    sectionKey: 'reply',
    headline:
      'How it asks the question every time: What is the most likely next token?',
    supporting:
      'For every next token it asks: given everything I have read so far, what is the most likely next token? That is it. No plan for the full sentence. Just the next token.',
    visual: null,
  },
  {
    id: 'r1-prediction-example',
    sectionKey: 'reply',
    headline: 'How the prediction works: a real example',
    supporting: 'You type: “Create a button component.”',
    visual: 'prediction-walkthrough',
  },
  {
    id: 'r1-verbose',
    sectionKey: 'reply',
    headline:
      'It leans long and explanatory. That’s what people wrote in training.',
    supporting: 'Vague asks often drift toward big, thorough answers.',
    visual: null,
  },
  {
    id: 'r1-control',
    sectionKey: 'reply',
    headline:
      'You steer how much it writes: “HTML only,” “changed lines only,” “no essay.”',
    supporting: 'Shorter replies mean a lighter packet for every message after.',
    visual: null,
  },

  // --- Hitting the limit ---
  {
    id: 'limit-working-memory',
    sectionKey: 'limit',
    headline:
      'Every model has a maximum number of tokens it can hold in its working memory at once.',
    supporting: '',
    visual: null,
  },
  {
    id: 'limit-scenario-a',
    sectionKey: 'limit',
    headline: 'The tool tells you',
    supporting:
      'Some tools and models stop and say: context limit reached, start a new conversation. Annoying but honest. You know exactly what happened.',
    visual: null,
  },
  {
    id: 'limit-scenario-b',
    sectionKey: 'limit',
    headline: 'Silent truncation',
    supporting:
      'In Cursor, when the packet is too big, the oldest messages are dropped to make room. The UI still looks like one full thread, but the model only gets what is left. It has no idea anything was removed. The oldest cuts are usually your early setup and rules.',
    visual: null,
  },

  // --- Best practices ---
  {
    id: 'b1-ticket',
    sectionKey: 'practices',
    headline: 'Write the ask like a tight ticket, not a long DM.',
    supporting: 'Goal, scope, components, output shape: short lines.',
    visual: null,
  },
  {
    id: 'b1-format',
    sectionKey: 'practices',
    headline:
      'Say how you want it printed: bullets, one sentence, code only, max five.',
    supporting: 'Break the “defaults to essay” habit every time.',
    visual: 'list',
  },
  {
    id: 'b1-ask-agent',
    sectionKey: 'practices',
    headline:
      'Explore in Ask, copy a tiny decision, then open a new Agent thread to build.',
    supporting: 'Carry the plan, not the whole brainstorm.',
    visual: null,
  },
  {
    id: 'b1-surgical',
    sectionKey: 'practices',
    headline: 'Point to file and change. Vague asks trigger wide searching.',
    supporting:
      'Searches pull in extra reads and tool output before the first answer line.',
    visual: null,
  },
  {
    id: 'b1-paste',
    sectionKey: 'practices',
    headline: 'Paste the paragraph you need, not the whole playbook.',
    supporting: 'Extra context can dilute the answer and balloon the packet.',
    visual: null,
  },
  {
    id: 'b1-skill',
    sectionKey: 'practices',
    headline: 'Keep rule files lean. Each line rides along on every send.',
    supporting: 'Skills are powerful; weight adds up across the whole session.',
    visual: null,
  },
  {
    id: 'b1-errors',
    sectionKey: 'practices',
    headline:
      'If it’s a text error, paste the text. Don’t screenshot the console.',
    supporting: 'Screenshots are for when seeing pixels truly matters.',
    visual: null,
  },
  {
    id: 'b1-brief',
    sectionKey: 'practices',
    headline:
      'Kill the pep talk: “no preamble,” “just do it,” “no post-code commentary.”',
    supporting: 'Narration is extra words you pay for again on the next send.',
    visual: null,
  },
  {
    id: 'b1-debug',
    sectionKey: 'practices',
    headline:
      'Debugging: zoom to the smallest repro, then a fresh thread with only that.',
    supporting: 'Don’t drag five failed attempts into attempt six.',
    visual: null,
  },
  {
    id: 'b1-checklist',
    sectionKey: 'practices',
    headline: 'Five-second pre-send check.',
    supporting:
      'Trim filler? Output format? Length? Only relevant paste? One focused ask? New thread?',
    visual: 'list',
  },
]

const SECTION_NAV_KEYS = new Set(sectionMeta.map((s) => s.key))

export function sectionLabelForKey(key) {
  if (key === 'intro') return 'Intro'
  if (key === 'agenda') return 'Overview'
  return sectionMeta.find((s) => s.key === key)?.label ?? key
}

/** Which section tab should look active (null on intro / agenda). */
export function navHighlightSectionKey(sectionKey) {
  return SECTION_NAV_KEYS.has(sectionKey) ? sectionKey : null
}

/** First slide index for a main section (for nav jump). */
export function firstSlideIndexForSectionKey(sectionKey) {
  const i = slides.findIndex((s) => s.sectionKey === sectionKey)
  return i === -1 ? 0 : i
}
