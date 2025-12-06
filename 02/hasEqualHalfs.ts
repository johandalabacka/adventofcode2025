export default function hasEqualHalfs(s: string): boolean {
  if (s.length % 2 !== 0) {
    return false
  }
  const middle = s.length / 2
  const firstPart = s.slice(0, middle)
  const lastPart = s.slice(middle)
  return firstPart === lastPart
}
