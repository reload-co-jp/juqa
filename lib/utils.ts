export function wikimediaThumb(url: string, width: number): string {
  if (!url.includes("commons.wikimedia.org/wiki/Special:FilePath/")) return url
  return `${url}?width=${width}`
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** meta description 用に、できるだけ文の切れ目で max 文字以内に収める */
export const clampDescription = (text: string, max = 120) => {
  if (text.length <= max) return text
  const end = text.slice(0, max).lastIndexOf("。")
  return end > 40 ? text.slice(0, end + 1) : `${text.slice(0, max - 1)}…`
}
