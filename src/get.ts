import { assert } from '@sindresorhus/is'

import { EmojiData, defaultEmojiData } from './data.js'
import { normalizeName } from './utils.js'

export const createGet = ({ emojiCodesByName }: EmojiData) => {
  const get = (codeOrName: string) => {
    assert.string(codeOrName)

    return emojiCodesByName.get(normalizeName(codeOrName))
  }

  return get
}

/**
 * Get an emoji from an emoji name.
 */
export const get = createGet(defaultEmojiData)
