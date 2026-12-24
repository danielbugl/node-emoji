import { EmojiData, defaultEmojiData } from './data.js'
import { randomItem } from './utils.js'

export const createRandom =
  ({ emojiData }: EmojiData) =>
  () => {
    const [name, emoji] = randomItem(emojiData)
    return { emoji, name }
  }

/**
 * Get a random emoji.
 */
export const random = createRandom(defaultEmojiData)
