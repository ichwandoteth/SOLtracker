import { ExternalLink, ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table'
import type { Swap } from '@/types'
import { timeAgo, fmtAmt, fmtUSD } from '@/lib/format'

interface Props {
  swaps: Swap[]
}

function TokenBadge({ symbol, amount, side }: { symbol: string; amount: number; side: 'sold' | 'bought' }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
      side === 'sold'
        ? 'bg-red-50 text-red-600 border-red-200'
        : 'bg-emerald-50 text-emerald-600 border-emerald-200'
    }`}>
      <span>{symbol}</span>
      <span className="font-mono opacity-75">{fmtAmt(amount)}</span>
    </span>
  )
}

export default function SwapTable({ swaps }: Props) {
  return (
    <Card className="shadow-sm overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50 hover:bg-muted/50">
            <TableHead className="w-10 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">#</TableHead>
            <TableHead className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">Time</TableHead>
            <TableHead className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">Sold</TableHead>
            <TableHead className="w-6"></TableHead>
            <TableHead className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">Bought</TableHead>
            <TableHead className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">Value</TableHead>
            <TableHead className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">Platform</TableHead>
            <TableHead className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">Tx</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {swaps.map((swap, i) => (
            <TableRow key={swap.txHash || i} className="hover:bg-muted/30">
              <TableCell className="font-mono text-[11px] text-muted-foreground">{i + 1}</TableCell>
              <TableCell className="font-mono text-[11px] text-muted-foreground whitespace-nowrap">
                {swap.blockTime ? timeAgo(swap.blockTime) : '—'}
              </TableCell>
              <TableCell>
                {swap.sold.address
                  ? <TokenBadge symbol={swap.sold.symbol} amount={swap.sold.amount} side="sold" />
                  : <span className="text-muted-foreground text-xs">—</span>}
              </TableCell>
              <TableCell>
                <ArrowRight className="w-3.5 h-3.5 text-muted-foreground" />
              </TableCell>
              <TableCell>
                {swap.bought.address
                  ? <TokenBadge symbol={swap.bought.symbol} amount={swap.bought.amount} side="bought" />
                  : <span className="text-muted-foreground text-xs">—</span>}
              </TableCell>
              <TableCell className="font-mono text-[12px] text-foreground">
                {swap.valueUsd != null ? fmtUSD(swap.valueUsd) : '—'}
              </TableCell>
              <TableCell>
                {swap.platform ? (
                  <Badge variant="secondary" className="text-[10px] font-medium px-2 py-0.5 capitalize">
                    {swap.platform.toLowerCase()}
                  </Badge>
                ) : '—'}
              </TableCell>
              <TableCell>
                {swap.txHash ? (
                  <a
                    href={`https://solscan.io/tx/${swap.txHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-primary hover:text-primary/70 transition-colors"
                  >
                    {swap.txHash.slice(0, 6)}…
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : '—'}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  )
}
