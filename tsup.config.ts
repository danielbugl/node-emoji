import { defineConfig } from 'tsup'

export default defineConfig({
  clean: true,
  dts: true,
  entry: ['src/**/index.ts'],
  format: ['cjs', 'esm'],
  // Keep names like `emojify.name`, which esbuild would otherwise rename to avoid clashes.
  keepNames: true,
  outDir: 'lib',
  sourcemap: true,
})
