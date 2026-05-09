import type { Swap } from '@/types'
import { timeAgo, fmtAmt, fmtUSD } from '@/lib/format'

interface Props {
  swaps: Swap[]
}

function TokenPill({ symbol, amount, side }: { symbol: string; amount: number; side: 'sold' | 'bought' }) {
  const sold = side === 'sold'
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded font-mono text-[11px] border ${
      sold
        ? 'bg-red/10 text-red border-red/20'
        : 'bg-green/10 text-green border-green/20'
    }`}>
      <span className="font-bold">{symbol}</span>
      <span className="opacity-80">{fmtAmt(amount)}</span>
    </span>
  )
}

export default function SwapTable({ swaps }: Props) {
  return (
    <div className="bg-surface border border-border rounded-xl overflow-hidden">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-surface2 border-b border-border">
            {['#', 'Time', 'Sold', '', 'Bought', 'Value USD', 'Tx'].map(h => (
              <th key={h} className="px-3.5 py-2.5 text-left font-mono text-[10px] text-muted uppercase tracking-widest font-normal">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {swaps.map((swap, i) => (
            <tr key={swap.txHash || i} className="border-b border-border last:border-0 hover:bg-white/[0.02] transition-colors">
              <td className="px-3.5 py-2.5 font-mono text-[11px] text-muted w-9">{i + 1}</td>
              <td className="px-3.5 py-2.5 font-mono text-[11px] text-muted whitespace-nowrap">
                {swap.blockTime ? timeAgo(swap.blockTime) : '—'}
              </td>
              <td className="px-3.5 py-2.5">
                {swap.sold.address
                  ? <TokenPill symbol={swap.sold.symbol} amount={swap.sold.amount} side="sold" />
                  : <span className="text-muted font-mono text-[11px]">—</span>}
              </td>
              <td className="px-3.5 py-2.5 text-muted text-sm">→</td>
              <td className="px-3.5 py-2.5">
                {swap.bought.address
                  ? <TokenPill symbol={swap.bought.symbol} amount={swap.bought.amount} side="bought" />
                  : <span className="text-muted font-mono text-[11px]">—</span>}
              </td>
              <td className="px-3.5 py-2.5 font-mono text-[12px] text-text whitespace-nowrap">
                {swap.valueUsd != null ? fmtUSD(swap.valueUsd) : '—'}
              </td>
              <td className="px-3.5 py-2.5">
                {swap.txHash ? (
                  <a
                    href={`https://solscan.io/tx/${swap.txHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[11px] text-accent border-b border-accent-dim hover:border-accent transition-colors"
                  >
                    {swap.txHash.slice(0, 8)}…
                  </a>
                ) : '—'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
