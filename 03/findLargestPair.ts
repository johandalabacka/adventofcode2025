export default function findLargestPair(s: string) {
  const digits = s.split('')
  let firstMax = digits[0]
  let firstMaxIndex = 0
  for (let i = 1; i < digits.length - 1; i++) {
    if (digits[i] > firstMax) {
      firstMax = digits[i]
      firstMaxIndex = i
    }
  }
  let secondMax = digits[firstMaxIndex + 1]
  for (let i = firstMaxIndex + 1; i < digits.length; i++) {
    if (digits[i] > secondMax) {
      secondMax = digits[i]
    }
  }
  return parseInt(firstMax + secondMax, 10)
}
