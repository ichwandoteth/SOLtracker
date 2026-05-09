import { BarChart2, DollarSign, TrendingUp, Clock } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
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

  const stats = [
    {
      label: 'Total Swaps',
      value: String(count),
      icon: BarChart2,
      iconBg: 'bg-violet-100',
      iconColor: 'text-violet-600',
    },
    {
      label: 'Total Volume',
      value: totalVol > 0 ? fmtUSD(totalVol) : '—',
      icon: DollarSign,
      iconBg: 'bg-emerald-100',
      iconColor: 'text-emerald-600',
    },
    {
      label: 'Avg Swap Size',
      value: avgSwap > 0 ? fmtUSD(avgSwap) : '—',
      icon: TrendingUp,
      iconBg: 'bg-orange-100',
      iconColor: 'text-orange-500',
    },
    {
      label: 'Last Activity',
      value: lastTs ? timeAgo(lastTs) : '—',
      icon: Clock,
      iconBg: 'bg-sky-100',
      iconColor: 'text-sky-600',
    },
  ]

  return (
    <div className="grid grid-cols-4 gap-4 mb-5">
      {stats.map(s => (
        <Card key={s.label} className="border shadow-sm">
          <CardContent className="pt-5 pb-4 px-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  {s.label}
                </p>
                <p className="text-2xl font-bold text-foreground font-mono">{s.value}</p>
              </div>
              <div className={`w-9 h-9 rounded-lg ${s.iconBg} flex items-center justify-center flex-shrink-0`}>
                <s.icon className={`w-4.5 h-4.5 ${s.iconColor}`} size={18} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
