'use client'

import { useState, useCallback } from 'react'
import { AlertCircle, RefreshCw, Inbox } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import type { Kol, Swap } from '@/types'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import StatsRow from './StatsRow'
import SwapTable from './SwapTable'

type Status = 'idle' | 'loading' | 'error' | 'done'

export default function Dashboard() {
  const [selected, setSelected] = useState<Kol | null>(null)
  const [swaps, setSwaps] = useState<Swap[]>([])
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const fetchSwaps = useCallback(async (kol: Kol) => {
    setStatus('loading')
    setErrorMsg('')
    try {
      const res = await fetch(`/api/swaps?wallet=${kol.wallet}`)
      const json = await res.json()
      if (!res.ok || json.error) {
        setErrorMsg(json.error ?? `HTTP ${res.status}`)
        setStatus('error')
        return
      }
      setSwaps(json.swaps ?? [])
      setStatus('done')
    } catch (e) {
      setErrorMsg(e instanceof Error ? e.message : 'Network error')
      setStatus('error')
    }
  }, [])

  const handleSelect = useCallback((kol: Kol) => {
    setSelected(kol)
    fetchSwaps(kol)
  }, [fetchSwaps])

  const handleRefresh = useCallback(() => {
    if (selected) fetchSwaps(selected)
  }, [selected, fetchSwaps])

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar selected={selected} onSelect={handleSelect} />

      <div className="flex flex-col flex-1 overflow-hidden">
        <Topbar selected={selected} loading={status === 'loading'} onRefresh={handleRefresh} />

        <main className="flex-1 overflow-y-auto p-6">

          {status === 'idle' && (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-muted-foreground">
              <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-40">
                  <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5"/>
                </svg>
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-foreground">No wallet selected</p>
                <p className="text-xs text-muted-foreground mt-1">Pick a KOL from the sidebar to see their swaps</p>
              </div>
            </div>
          )}

          {status === 'loading' && (
            <div className="flex flex-col items-center justify-center h-full gap-4">
              <div className="w-10 h-10 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
              <div className="text-center">
                <p className="text-sm font-medium text-foreground">Loading swaps</p>
                <p className="text-xs text-muted-foreground mt-1">Fetching transactions for {selected?.name}…</p>
              </div>
            </div>
          )}

          {status === 'error' && (
            <Card className="border-destructive/30 bg-destructive/5 mb-5">
              <CardContent className="flex items-center gap-3 py-4 px-5">
                <AlertCircle className="w-4 h-4 text-destructive flex-shrink-0" />
                <p className="text-sm text-destructive flex-1">{errorMsg}</p>
                <Button variant="destructive" size="sm" onClick={handleRefresh} className="gap-1.5">
                  <RefreshCw className="w-3.5 h-3.5" /> Retry
                </Button>
              </CardContent>
            </Card>
          )}

          {status === 'done' && swaps.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-muted-foreground">
              <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center">
                <Inbox className="w-7 h-7 opacity-40" />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-foreground">No swaps found</p>
                <p className="text-xs text-muted-foreground mt-1">No recent swap transactions for {selected?.name}</p>
              </div>
            </div>
          )}

          {status === 'done' && swaps.length > 0 && (
            <>
              <StatsRow swaps={swaps} />
              <SwapTable swaps={swaps} />
            </>
          )}

        </main>
      </div>
    </div>
  )
}
