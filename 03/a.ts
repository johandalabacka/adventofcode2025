import findLargestPair from './findLargestPair.ts'
import fs from 'fs/promises'

const content = await fs.readFile(process.argv[2], { encoding: 'utf8' })
const data = content
  .split('\n')
  .map((line) => line.trim())
  .filter((line) => line.trim() !== '')

let sum = 0
for (const line of data) {
  const n = findLargestPair(line)
  sum += n
}

console.log(sum)
