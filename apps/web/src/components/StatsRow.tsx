import type { Swap } from '@/types'
import { fmtUSD, timeAgo } from '@/lib/format'

interface Props {
  swaps: Swap[]
}

export default function StatsRow({ swaps }: Props) {
  const count = swaps.length
  const totalVol = swaps.reduce((s, t) => s + (t.valueUsd ?? 0), 0)
  const avgSwap = count ? totalVol / count : 0
  const lastTs = swaps.reduce((m, t) => Math.max(m, t.blockTime), 0)

  const cards = [
    { label: 'Total Swaps', value: String(count), accent: true },
    { label: 'Total Volume', value: fmtUSD(totalVol) },
    { label: 'Avg Swap Size', value: fmtUSD(avgSwap) },
    { label: 'Last Activity', value: lastTs ? timeAgo(lastTs) : '—' },
  ]

  return (
    <div className="grid grid-cols-4 gap-3 mb-5">
      {cards.map(c => (
        <div key={c.label} className="bg-surface border border-border rounded-xl px-4 py-4">
          <p className="font-mono text-[10px] text-muted uppercase tracking-widest mb-1.5">
            {c.label}
          </p>
          <p className={`font-mono text-[22px] font-bold ${c.accent ? 'text-accent' : 'text-text'}`}>
            {c.value}
          </p>
        </div>
      ))}
    </div>
  )
}
