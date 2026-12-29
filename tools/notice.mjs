import { readFileSync, writeFileSync } from 'node:fs'

const dependencies = [
  'three',
  '@fontsource/anton',
  '@fontsource/ibm-plex-mono',
  '@fontsource-variable/manrope',
]
const notes = dependencies
  .map((name) => name + '\n' + readFileSync('node_modules/' + name + '/LICENSE', 'utf8'))
  .join('\n\n')
writeFileSync('THIRD_PARTY_NOTICES.txt', notes)
const path = 'dist/index.html'
const content = readFileSync(path, 'utf8')
const tag = '<script id="third-party-notices" type="text/plain">'
if (!content.includes(tag))
  writeFileSync(
    path,
    content.replace(
      '</body>',
      () => tag + '\n' + notes.replaceAll('</script', '<\\/script') + '\n</script>\n</body>',
    ),
  )
