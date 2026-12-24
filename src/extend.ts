import { assert } from '@sindresorhus/is'

import { EmojiData, EmojiEntry, defaultEmojiData } from './data.js'
import { createEmojify } from './emojify.js'
import { createFind } from './find.js'
import { createGet } from './get.js'
import { createHas } from './has.js'
import { createRandom } from './random.js'
import { createReplace } from './replace.js'
import { createSearch } from './search.js'
import { createStrip } from './strip.js'
import { createUnemojify } from './unemojify.js'
import { normalizeCode, normalizeName } from './utils.js'
import { createWhich } from './which.js'

export interface ExtendEmoji {
  /**
   * The name of the emoji, without colons, such as `"yeehaw"`.
   * Only letters, digits, `_`, `-` and `+` are allowed, so it can be written as `:yeehaw:`.
   */
  code: string

  /**
   * The emoji character, such as `"🤠"`.
   */
  emoji: string
}

export interface ExtendOptions {
  /**
   * Emojis to add on top of the existing dictionary.
   * An emoji whose code already exists replaces the existing one.
   */
  emojis: readonly ExtendEmoji[]
}

/**
 * A standalone set of node-emoji APIs backed by its own dictionary.
 */
export interface EmojiBank {
  emojify: ReturnType<typeof createEmojify>
  extend: (options: ExtendOptions) => EmojiBank
  find: ReturnType<typeof createFind>
  get: ReturnType<typeof createGet>
  has: ReturnType<typeof createHas>
  random: ReturnType<typeof createRandom>
  replace: ReturnType<typeof createReplace>
  search: ReturnType<typeof createSearch>
  strip: ReturnType<typeof createStrip>
  unemojify: ReturnType<typeof createUnemojify>
  which: ReturnType<typeof createWhich>
}

const validCode = /^[\w\-+]+$/

function mergeEmojiData(
  base: EmojiData,
  emojis: readonly ExtendEmoji[],
): EmojiData {
  const added = new Map<string, string>()

  for (const { code, emoji } of emojis) {
    assert.string(code)
    assert.nonEmptyString(emoji)

    const name = normalizeName(code)
    if (!validCode.test(name)) {
      throw new TypeError(
        `Invalid emoji code ${JSON.stringify(
          code,
        )}: only letters, digits, "_", "-" and "+" are allowed.`,
      )
    }

    added.set(name, emoji)
  }

  const emojiData: EmojiEntry[] = [
    ...base.emojiData.filter(([name]) => !added.has(name)),
    ...added,
  ]

  const emojiCodesByName = new Map(base.emojiCodesByName)
  const emojiNamesByCode = new Map(base.emojiNamesByCode)

  for (const [name, emoji] of added) {
    const previous = emojiCodesByName.get(name)
    emojiCodesByName.set(name, emoji)

    // Drop the reverse lookup of a replaced emoji that pointed at this name.
    if (previous !== undefined) {
      const previousCode = normalizeCode(previous)
      if (emojiNamesByCode.get(previousCode) === name) {
        emojiNamesByCode.delete(previousCode)
      }
    }
  }

  for (const [name, emoji] of added) {
    // Keep an existing name for a character that is already known,
    // so built-in reverse lookups (which, unemojify, replace) don't change.
    const code = normalizeCode(emoji)
    if (!emojiNamesByCode.has(code)) {
      emojiNamesByCode.set(code, name)
    }
  }

  return { emojiCodesByName, emojiData, emojiNamesByCode }
}

function createEmojiBank(data: EmojiData): EmojiBank {
  return {
    emojify: createEmojify(data),
    extend: (options: ExtendOptions) => extendData(data, options),
    find: createFind(data),
    get: createGet(data),
    has: createHas(data),
    random: createRandom(data),
    replace: createReplace(data),
    search: createSearch(data),
    strip: createStrip(data),
    unemojify: createUnemojify(data),
    which: createWhich(data),
  }
}

function extendData(base: EmojiData, options: ExtendOptions) {
  assert.plainObject(options)
  assert.array(options.emojis)

  return createEmojiBank(mergeEmojiData(base, options.emojis))
}

/**
 * Create a new set of APIs whose dictionary is the built-in one plus custom emojis.
 * The built-in exports are not changed.
 */
export const extend = (options: ExtendOptions) =>
  extendData(defaultEmojiData, options)
