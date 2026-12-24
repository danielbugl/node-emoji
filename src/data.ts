import emojilib from 'emojilib'

import { normalizeCode } from './utils.js'

export interface Emoji {
  emoji: string
  key: string
}

export type EmojiEntry = readonly [name: string, emoji: string]

/**
 * The lookup tables backing one set of emoji APIs.
 */
export interface EmojiData {
  emojiCodesByName: Map<string, string>
  emojiData: readonly EmojiEntry[]
  emojiNamesByCode: Map<string, string>
}

function createEmojiData(entries: readonly EmojiEntry[]): EmojiData {
  return {
    emojiCodesByName: new Map(entries),
    emojiData: entries,
    emojiNamesByCode: new Map(
      entries.map(([name, emoji]) => [normalizeCode(emoji), name]),
    ),
  }
}

export const defaultEmojiData = createEmojiData(
  Object.entries(emojilib.lib).map(
    ([name, { char: emoji }]) => [name, emoji] as const,
  ),
)
