import { EmojiData, defaultEmojiData } from './data.js'
import { createFindByCode } from './findByCode.js'
import { createFindByName } from './findByName.js'

export const createFind = (data: EmojiData) => {
  const findByCode = createFindByCode(data)
  const findByName = createFindByName(data)

  /**
   * Get the name and character of an emoji.
   */
  return (codeOrName: string) => {
    return findByCode(codeOrName) ?? findByName(codeOrName)
  }
}

/**
 * Get the name and character of an emoji.
 */
export const find = createFind(defaultEmojiData)
