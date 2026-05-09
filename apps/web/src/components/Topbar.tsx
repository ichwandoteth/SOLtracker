import { RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'
import type { Kol } from '@/types'
import { shortWallet, avatarInitials } from '@/lib/format'

interface Props {
  selected: Kol | null
  loading: boolean
  onRefresh: () => void
}

export default function Topbar({ selected, loading, onRefresh }: Props) {
  return (
    <header className="bg-white border-b border-border px-6 h-16 flex items-center justify-between flex-shrink-0 shadow-sm">
      <div className="flex items-center gap-3">
        {selected ? (
          <>
            <Avatar className="w-9 h-9">
              <AvatarFallback className="bg-primary/10 text-primary text-[12px] font-bold">
                {avatarInitials(selected.name)}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-[15px] font-bold text-foreground leading-tight">{selected.name}</p>
              <p className="text-[12px] text-primary font-mono leading-tight">{selected.twitter}</p>
            </div>
            <Badge variant="outline" className="font-mono text-[10px] text-muted-foreground hidden sm:flex">
              {shortWallet(selected.wallet)}
            </Badge>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">Select a KOL to view their swaps</p>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Badge className="bg-gradient-to-r from-[#9945ff] to-[#14f195] text-black font-bold text-[10px] border-0 px-2.5">
          SOLANA
        </Badge>
        <Button
          variant="outline"
          size="sm"
          onClick={onRefresh}
          disabled={!selected || loading}
          className="gap-1.5 text-xs"
        >
          <RefreshCw className={cn('w-3.5 h-3.5', loading && 'animate-spin')} />
          Refresh
        </Button>
      </div>
    </header>
  )
}
