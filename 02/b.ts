import fs from 'fs/promises'
import hasEqualParts from './hasEqualParts.ts'

const content = await fs.readFile(process.argv[2], { encoding: 'utf8' })
const data = content
  .split(',')
  .map((line) => line.trim())
  .filter((line) => line.trim() !== '')
  .map((line) => {
    const [from, to] = line.split('-').map((s) => parseInt(s, 10))
    return { from, to }
  })

let sum = 0
for (const { from, to } of data) {
  console.log(from, to)
  for (let i = from; i <= to; i++) {
    if (hasEqualParts(i.toString())) {
      sum += i
      console.log(i)
    }
  }
}

console.log(sum)
