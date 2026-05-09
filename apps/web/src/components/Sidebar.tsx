'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'
import type { Kol } from '@/types'
import { KOLS } from '@/data/kols'
import { avatarInitials } from '@/lib/format'

const AVATAR_PALETTE = [
  'bg-violet-100 text-violet-700',
  'bg-blue-100 text-blue-700',
  'bg-emerald-100 text-emerald-700',
  'bg-orange-100 text-orange-700',
  'bg-pink-100 text-pink-700',
  'bg-cyan-100 text-cyan-700',
  'bg-rose-100 text-rose-700',
  'bg-amber-100 text-amber-700',
]

function kolColor(index: number) {
  return AVATAR_PALETTE[index % AVATAR_PALETTE.length]
}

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
    <aside className="w-72 flex-shrink-0 bg-white border-r border-border flex flex-col h-full shadow-sm">
      {/* Header */}
      <div className="px-5 pt-5 pb-4 border-b border-border flex-shrink-0">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5"/>
            </svg>
          </div>
          <div>
            <p className="text-sm font-bold text-foreground leading-none">KOL Tracker</p>
            <p className="text-xs text-muted-foreground mt-0.5">{KOLS.length} wallets</p>
          </div>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <Input
            placeholder="Search name or handle…"
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="pl-8 h-9 text-sm bg-muted border-0 focus-visible:ring-1 focus-visible:ring-primary"
          />
        </div>
      </div>

      {/* KOL list */}
      <ScrollArea className="flex-1">
        <div className="py-2">
          {filtered.map((kol) => {
            const globalIdx = KOLS.indexOf(kol)
            const active = selected?.wallet === kol.wallet
            return (
              <button
                key={kol.wallet}
                onClick={() => onSelect(kol)}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors border-l-2',
                  active
                    ? 'border-primary bg-primary/5'
                    : 'border-transparent hover:bg-muted/60',
                )}
              >
                <Avatar className="w-8 h-8 flex-shrink-0">
                  <AvatarFallback className={cn('text-[11px] font-bold', kolColor(globalIdx))}>
                    {avatarInitials(kol.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className={cn('text-[13px] font-semibold truncate', active ? 'text-primary' : 'text-foreground')}>
                    {kol.name}
                  </p>
                  <p className="text-[11px] text-muted-foreground font-mono truncate">{kol.twitter}</p>
                </div>
              </button>
            )
          })}
          {filtered.length === 0 && (
            <p className="text-center text-sm text-muted-foreground py-8">No results</p>
          )}
        </div>
      </ScrollArea>
    </aside>
  )
}
