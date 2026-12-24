import { assert } from '@sindresorhus/is'

import { EmojiData, defaultEmojiData } from './data.js'
import { normalizeName } from './utils.js'

export const createFindByName = ({ emojiCodesByName }: EmojiData) => {
  const findByName = (name: string) => {
    assert.string(name)

    const nameNormalized = normalizeName(name)
    const emoji = emojiCodesByName.get(nameNormalized)

    return emoji ? { emoji, key: nameNormalized } : undefined
  }

  return findByName
}

export const findByName = createFindByName(defaultEmojiData)
