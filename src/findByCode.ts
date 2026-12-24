import { assert } from '@sindresorhus/is'

import { EmojiData, defaultEmojiData } from './data.js'
import { normalizeCode } from './utils.js'

export const createFindByCode = ({ emojiNamesByCode }: EmojiData) => {
  const findByCode = (code: string) => {
    assert.string(code)

    const emojiNormalized = normalizeCode(code)
    const key = emojiNamesByCode.get(emojiNormalized)

    return key ? { emoji: emojiNormalized, key } : undefined
  }

  return findByCode
}

export const findByCode = createFindByCode(defaultEmojiData)
