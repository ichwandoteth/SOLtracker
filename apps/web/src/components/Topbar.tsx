import type { Kol } from '@/types'
import { shortWallet } from '@/lib/format'

interface Props {
  selected: Kol | null
  loading: boolean
  onRefresh: () => void
}

export default function Topbar({ selected, loading, onRefresh }: Props) {
  return (
    <header className="bg-surface border-b border-border px-6 h-16 flex items-center justify-between flex-shrink-0">
      <div className="flex items-center gap-3">
        {selected ? (
          <>
            <span className="text-[18px] font-bold text-text">{selected.name}</span>
            <span className="font-mono text-[12px] text-accent">{selected.twitter}</span>
            <span className="font-mono text-[11px] text-muted bg-surface2 px-2 py-0.5 rounded border border-border">
              {shortWallet(selected.wallet)}
            </span>
          </>
        ) : (
          <span className="text-[14px] text-muted">Select a KOL to view swaps</span>
        )}
        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded"
          style={{ background: 'linear-gradient(135deg,#9945ff,#14f195)', color: '#000' }}>
          SOLANA
        </span>
      </div>

      <button
        onClick={onRefresh}
        disabled={!selected || loading}
        className="flex items-center gap-1.5 bg-surface2 border border-border text-text text-[13px] font-medium rounded-md px-3.5 py-1.5 hover:border-accent hover:bg-accent/8 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        <span className={loading ? 'animate-spin inline-block' : 'inline-block'}>↻</span>
        Refresh
      </button>
    </header>
  )
}
