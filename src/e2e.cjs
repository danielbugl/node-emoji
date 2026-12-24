const { strict: assert } = require('node:assert')

const emoji = require('../lib/index.cjs')

assert.equal(emoji.emojify(':wave:'), '👋')

const custom = emoji.extend({ emojis: [{ code: 'yeehaw', emoji: '🤠' }] })
assert.equal(custom.emojify(':wave: :yeehaw:'), '👋 🤠')
assert.equal(emoji.get('yeehaw'), undefined)

// Functions keep their names (tsup keepNames), on the exports and on a bank.
for (const api of [emoji, custom]) {
  for (const [name, fn] of Object.entries(api)) {
    assert.equal(fn.name, name)
  }
}
