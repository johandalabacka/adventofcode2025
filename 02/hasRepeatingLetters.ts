export default function hasRepeatingLetters(s: string): boolean {
  for (let i = 0; i < s.length - 1; i++) {
    for (let j = i + 1; j < s.length; j++) {
      const first = s.slice(i, j)
      if (j - i > s.length - j) {
        break // No need to check longer substrings than the remaining length
      }
      const second = s.slice(j, j + (j - i))
      // console.log({ first, second })
      if (first === second) {
        return true
      }
    }
  }
  return false
}

console.log(hasRepeatingLetters('abcde'))
