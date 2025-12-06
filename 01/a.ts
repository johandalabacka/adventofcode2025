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

let countAtZero = 0
let dial = 50
const DIAL_SIZE = 100
for (const { direction, ticks } of data) {
  if (direction === 'L') {
    dial = (dial - ticks) % DIAL_SIZE
    if (dial < 0) {
      dial = DIAL_SIZE + dial
    }
  } else if (direction === 'R') {
    dial = (dial + ticks) % DIAL_SIZE
  }
  if (dial === 0) {
    countAtZero++
  }
}
console.log(countAtZero)
