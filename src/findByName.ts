import { assert } from '@sindresorhus/is'

import { EmojiData, defaultEmojiData } from './data.js'
import { normalizeName } from './utils.js'

export const createFindByName =
  ({ emojiCodesByName }: EmojiData) =>
  (name: string) => {
    assert.string(name)

    const nameNormalized = normalizeName(name)
    const emoji = emojiCodesByName.get(nameNormalized)

    return emoji ? { emoji, key: nameNormalized } : undefined
  }

export const findByName = createFindByName(defaultEmojiData)
