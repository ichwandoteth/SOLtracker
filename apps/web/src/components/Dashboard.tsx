'use client'

import { useState, useCallback } from 'react'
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
    <div className="flex h-screen overflow-hidden">
      <Sidebar selected={selected} onSelect={handleSelect} />

      <div className="flex flex-col flex-1 overflow-hidden">
        <Topbar selected={selected} loading={status === 'loading'} onRefresh={handleRefresh} />

        <main className="flex-1 overflow-y-auto p-6">
          {status === 'idle' && (
            <div className="flex flex-col items-center justify-center h-full gap-3 text-muted">
              <span className="text-5xl opacity-20">⬡</span>
              <p className="text-sm">Pick a wallet from the sidebar</p>
            </div>
          )}

          {status === 'loading' && (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-muted">
              <div className="w-9 h-9 border-2 border-border border-t-accent rounded-full animate-spin" />
              <p className="text-sm">Fetching swaps for {selected?.name}…</p>
            </div>
          )}

          {status === 'error' && (
            <div className="flex items-center gap-4 bg-red/8 border border-red/25 rounded-xl px-6 py-5 mb-5">
              <p className="text-red text-sm flex-1">{errorMsg}</p>
              <button
                onClick={handleRefresh}
                className="text-red text-sm bg-red/15 border border-red/30 rounded-md px-3.5 py-1.5 hover:bg-red/25 transition-colors"
              >
                Retry
              </button>
            </div>
          )}

          {status === 'done' && swaps.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full gap-3 text-muted">
              <span className="text-5xl opacity-20">∅</span>
              <p className="text-sm">No swap transactions found for this wallet</p>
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
