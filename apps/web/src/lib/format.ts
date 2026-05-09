export function timeAgo(unixTs: number): string {
  const s = Math.floor(Date.now() / 1000) - unixTs
  if (s < 60) return 'just now'
  if (s < 3600) return `${Math.floor(s / 60)}m ago`
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`
  return `${Math.floor(s / 86400)}d ago`
}

export function fmtAmt(n: number): string {
  if (n === 0) return '0'
  const abs = Math.abs(n)
  if (abs >= 1e6) return (n / 1e6).toFixed(2) + 'M'
  if (abs >= 1e3) return (n / 1e3).toFixed(2) + 'K'
  if (abs >= 1) return n.toFixed(4)
  if (abs >= 0.0001) return n.toFixed(6)
  return n.toExponential(2)
}

export function fmtUSD(n: number): string {
  if (n === 0) return '$0'
  if (n >= 1e6) return '$' + (n / 1e6).toFixed(2) + 'M'
  if (n >= 1e3) return '$' + (n / 1e3).toFixed(1) + 'K'
  return '$' + n.toFixed(2)
}

export function shortWallet(addr: string): string {
  return addr.slice(0, 4) + '…' + addr.slice(-4)
}

export function avatarInitials(name: string): string {
  const words = name.trim().split(/\s+/)
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase()
  return name.slice(0, 2).toUpperCase()
}
