import { assert } from '@sindresorhus/is'
import skinTone from 'skin-tone'

import { EmojiData, defaultEmojiData } from './data.js'
import { createFindByCode } from './findByCode.js'

export interface WhichOptions {
  markdown?: boolean
}

export const createWhich = (data: EmojiData) => {
  const findByCode = createFindByCode(data)

  /**
   * Get an emoji name from an emoji.
   */
  const which = (emoji: string, { markdown = false }: WhichOptions = {}) => {
    assert.string(emoji)
    assert.boolean(markdown)

    // Prefer an exact match, as custom emojis may include a skin tone.
    const result = findByCode(emoji) ?? findByCode(skinTone(emoji, 'none'))
    if (result === undefined) {
      return undefined
    }

    return markdown ? `:${result.key}:` : result.key
  }

  return which
}

/**
 * Get an emoji name from an emoji.
 */
export const which = createWhich(defaultEmojiData)
