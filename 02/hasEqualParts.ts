function split(s: string, n: number): string[] {
  const parts = []
  for (let i = 0; i <= s.length - n; i += n) {
    parts.push(s.slice(i, i + n))
  }
  return parts
}

export default function hasEqualParts(s: string): boolean {
  let len = 1
  while (true) {
    if (len > s.length / 2) {
      return false
    }
    if ((s.length / len) % 1 === 0) {
      const parts = split(s, len)
      if (parts.every((p) => p === parts[0])) {
        return true
      }
    }
    len++
  }
}

console.log(hasEqualParts('apaapa'))
