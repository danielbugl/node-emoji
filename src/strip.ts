import { EmojiData, defaultEmojiData } from './data.js'
import { createReplace } from './replace.js'

export interface StripOptions {
  /**
   * Whether to keep the extra space after a stripped emoji.
   */
  preserveSpaces?: boolean
}

export const createStrip = (data: EmojiData) => {
  const replace = createReplace(data)

  /**
   * Remove all the emojis from a string.
   */
  const strip = (input: string, { preserveSpaces }: StripOptions = {}) =>
    replace(input, '', { preserveSpaces })

  return strip
}

/**
 * Remove all the emojis from a string.
 */
export const strip = createStrip(defaultEmojiData)
