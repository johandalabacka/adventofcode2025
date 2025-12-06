import fs from 'fs/promises'

const content = await fs.readFile(process.argv[2], { encoding: 'utf8' })
const data = content
  .split('\n')
  .filter((line) => line.trim() !== '')
  .map((line) => {
    const m = line.match(/(L|R)(\d+)/)
    if (!m) {
      throw new Error(`Unknown line ${line}`)
    }
    // oxlint-disable-next-line no-magic-numbers
    return { direction: m[1], ticks: parseInt(m[2], 10) }
  })

let countZero = 0
let position = 50
const DIAL_SIZE = 100
for (const { direction, ticks } of data) {
  console.log({ direction, ticks })
  const diff = direction === 'L' ? -1 : 1
  for (let i = 0; i < ticks; i++) {
    position += diff
    if (position === -1) {
      position = 99
    }
    if (position === 100) {
      position = 0
    }
    if (position === 0) {
      countZero++
    }
    console.log(position, countZero)
  }
}
console.log(countZero)
