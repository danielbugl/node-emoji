import { assert } from '@sindresorhus/is'

import { EmojiData, defaultEmojiData } from './data.js'
import { charRegexMatcher } from './utils.js'
import { createWhich } from './which.js'

export const createUnemojify = (data: EmojiData) => {
  const which = createWhich(data)

  /**
   * Convert all emojis in a string to their markdown-encoded counterparts.
   */
  const unemojify = (input: string) => {
    assert.string(input)

    const characters = input.match(charRegexMatcher)
    if (characters === null) {
      return input
    }

    return characters
      .map(character => which(character, { markdown: true }) ?? character)
      .join('')
  }

  return unemojify
}

/**
 * Convert all emojis in a string to their markdown-encoded counterparts.
 */
export const unemojify = createUnemojify(defaultEmojiData)
