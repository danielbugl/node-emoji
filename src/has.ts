import { assert } from '@sindresorhus/is'

import { EmojiData, defaultEmojiData } from './data.js'
import { normalizeCode, normalizeName } from './utils.js'

export const createHas =
  ({ emojiCodesByName, emojiNamesByCode }: EmojiData) =>
  (codeOrName: string) => {
    assert.string(codeOrName)

    return (
      emojiCodesByName.has(normalizeName(codeOrName)) ||
      emojiNamesByCode.has(normalizeCode(codeOrName))
    )
  }

/**
 * Check if this library supports a specific emoji.
 */
export const has = createHas(defaultEmojiData)
