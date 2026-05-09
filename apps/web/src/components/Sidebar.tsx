'use client'

import { useState } from 'react'
import type { Kol } from '@/types'
import { KOLS } from '@/data/kols'
import { avatarInitials } from '@/lib/format'

interface Props {
  selected: Kol | null
  onSelect: (kol: Kol) => void
}

export default function Sidebar({ selected, onSelect }: Props) {
  const [query, setQuery] = useState('')

  const filtered = query
    ? KOLS.filter(
        k =>
          k.name.toLowerCase().includes(query.toLowerCase()) ||
          k.twitter.toLowerCase().includes(query.toLowerCase()),
      )
    : KOLS

  return (
    <aside className="w-60 flex-shrink-0 bg-surface border-r border-border flex flex-col h-full">
      <div className="p-3.5 pb-2 flex-shrink-0">
        <p className="font-mono text-[10px] text-accent tracking-[2px] uppercase mb-2.5">
          KOL Wallets
        </p>
        <input
          type="text"
          placeholder="Search name or handle…"
          value={query}
          onChange={e => setQuery(e.target.value)}
          className="w-full bg-surface2 border border-border rounded-md px-2.5 py-1.5 text-[13px] text-text placeholder:text-muted outline-none focus:border-accent transition-colors"
        />
      </div>

      <div className="flex-1 overflow-y-auto py-1">
        {filtered.map(kol => (
          <button
            key={kol.wallet}
            onClick={() => onSelect(kol)}
            className={`w-full flex items-center gap-2.5 px-3.5 py-2 text-left border-l-2 transition-colors ${
              selected?.wallet === kol.wallet
                ? 'border-accent bg-accent/10'
                : 'border-transparent hover:bg-surface2'
            }`}
          >
            <div className="w-8 h-8 rounded-lg bg-accent-dim text-accent font-mono text-[11px] font-bold flex items-center justify-center flex-shrink-0">
              {avatarInitials(kol.name)}
            </div>
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-text truncate">{kol.name}</p>
              <p className="text-[11px] text-muted font-mono truncate">{kol.twitter}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="p-3.5 border-t border-border flex-shrink-0">
        <p className="font-mono text-[11px] text-muted">{KOLS.length} wallets tracked</p>
      </div>
    </aside>
  )
}
