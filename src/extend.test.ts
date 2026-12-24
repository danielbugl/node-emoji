import { describe, expect, it } from 'vitest'

import { emojify } from './emojify.js'
import { extend } from './extend.js'
import { get } from './get.js'
import { has } from './has.js'
import { which } from './which.js'

describe('extend', () => {
  const bank = extend({ emojis: [{ code: 'yeehaw', emoji: '🤠' }] })

  it('adds custom emojis to the APIs it returns', () => {
    expect(bank.get('yeehaw')).toBe('🤠')
    expect(bank.get(':yeehaw:')).toBe('🤠')
    expect(bank.has('yeehaw')).toBe(true)
    expect(bank.emojify('I say :yeehaw:!')).toBe('I say 🤠!')
    expect(bank.find('yeehaw')).toEqual({ emoji: '🤠', key: 'yeehaw' })
    expect(bank.search('yee')).toEqual([{ emoji: '🤠', name: 'yeehaw' }])
  })

  it('keeps the built-in emojis', () => {
    expect(bank.get('coffee')).toBe('☕')
    expect(bank.emojify(':coffee: :yeehaw:')).toBe('☕ 🤠')
  })

  it('does not change the built-in exports', () => {
    expect(get('yeehaw')).toBeUndefined()
    expect(has('yeehaw')).toBe(false)
    expect(emojify(':yeehaw:')).toBe(':yeehaw:')
  })

  it('keeps the built-in name for a character that is already known', () => {
    expect(bank.which('🤠')).toBe(which('🤠'))
    expect(bank.unemojify('🤠')).toBe(`:${which('🤠')}:`)
  })

  it('uses the custom name for a new character', () => {
    const custom = extend({ emojis: [{ code: 'melting_face', emoji: '🫠' }] })

    expect(which('🫠')).toBeUndefined()
    expect(custom.which('🫠')).toBe('melting_face')
    expect(custom.unemojify('so hot 🫠')).toBe('so hot :melting_face:')
    expect(custom.has('🫠')).toBe(true)
  })

  it('finds the name of a custom emoji that has a skin tone', () => {
    const custom = extend({ emojis: [{ code: 'dark_hand', emoji: '🫱🏾' }] })

    expect(custom.which('🫱🏾')).toBe('dark_hand')
    expect(custom.unemojify('🫱🏾')).toBe(':dark_hand:')
    expect(custom.which('👍🏾')).toBe('+1')
  })

  it('replaces a built-in emoji with the same code', () => {
    const custom = extend({ emojis: [{ code: 'coffee', emoji: '🍵' }] })

    expect(custom.get('coffee')).toBe('🍵')
    expect(custom.search(/^coffee$/)).toEqual([{ emoji: '🍵', name: 'coffee' }])
    expect(custom.which('☕')).toBeUndefined()
    expect(get('coffee')).toBe('☕')
  })

  it('accepts codes written with colons', () => {
    expect(
      extend({ emojis: [{ code: ':howdy:', emoji: '🤠' }] }).get('howdy'),
    ).toBe('🤠')
  })

  it('can be chained without changing the bank it extends', () => {
    const chained = bank.extend({ emojis: [{ code: 'howdy', emoji: '🤠' }] })

    expect(chained.get('yeehaw')).toBe('🤠')
    expect(chained.get('howdy')).toBe('🤠')
    expect(bank.get('howdy')).toBeUndefined()
  })

  it('strips and replaces custom emojis', () => {
    const custom = extend({ emojis: [{ code: 'melting_face', emoji: '🫠' }] })

    expect(custom.strip('🫠 so hot')).toBe('so hot')
    expect(
      custom.replace('so 🫠 hot', ({ key }) => key, { preserveSpaces: true }),
    ).toBe('so melting_face hot')
  })

  it('throws for an invalid code', () => {
    expect(() =>
      extend({ emojis: [{ code: 'not valid', emoji: '🤠' }] }),
    ).toThrow(TypeError)
  })

  it('throws for an empty emoji', () => {
    expect(() => extend({ emojis: [{ code: 'empty', emoji: '' }] })).toThrow()
  })

  it('throws when emojis is not an array', () => {
    // @ts-expect-error testing invalid input
    expect(() => extend({ emojis: 'nope' })).toThrow()
  })
})
