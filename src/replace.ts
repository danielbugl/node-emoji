import { assert } from '@sindresorhus/is'

import { Emoji, EmojiData, defaultEmojiData } from './data.js'
import { createFindByCode } from './findByCode.js'
import { asFunction, charRegexMatcher } from './utils.js'

export type ReplaceReplacement = (
  emoji: Emoji,
  index: number,
  string: string,
) => string

export interface ReplaceOptions {
  /**
   * Whether to keep the extra space after a replaced emoji.
   */
  preserveSpaces?: boolean
}

export const createReplace = (data: EmojiData) => {
  const findByCode = createFindByCode(data)

  /**
   * Replace the emojis in a string.
   */
  return (
    input: string,
    replacement: ReplaceReplacement | string,
    { preserveSpaces = false }: ReplaceOptions = {},
  ) => {
    const replace = asFunction(replacement)

    assert.string(input)
    assert.function_(replace)
    assert.boolean(preserveSpaces)

    const characters = input.match(charRegexMatcher)
    if (characters === null) {
      return input
    }

    return characters
      .map((character, index) => {
        const found = findByCode(character)
        if (!found) {
          return character
        }

        if (!preserveSpaces && characters[index + 1] === ' ') {
          characters[index + 1] = ''
        }

        return replace(found, index, input)
      })
      .join('')
  }
}

/**
 * Replace the emojis in a string.
 */
export const replace = createReplace(defaultEmojiData)
