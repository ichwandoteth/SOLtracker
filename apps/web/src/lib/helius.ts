import type { Swap, SwapToken } from '@/types'

const SOL_MINT = 'So11111111111111111111111111111111111111112'

const KNOWN_SYMBOLS: Record<string, string> = {
  [SOL_MINT]: 'SOL',
  EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v: 'USDC',
  Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB: 'USDT',
  mSoLzYCxHdYgdzU16g5QSh3i5K3z3KZK7ytfqcJm7So: 'mSOL',
  DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263: 'BONK',
  JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN: 'JUP',
  EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm: 'WIF',
  HZ1JovNiVvGrGNiiYvEozEVgZ58xaU3RKwX8eACQBCt3: 'PYTH',
  '7vfCXTUXx5WJV5JADk17DUJ4ksgau7utNKj4b963voxs': 'ETH',
  bSo13r4TkiE4KumL71LsHTPpL2euBYLFx6h9HP3piy1: 'bSOL',
}

function sym(mint: string): string {
  return KNOWN_SYMBOLS[mint] ?? mint.slice(0, 4) + '…' + mint.slice(-4)
}

function rawToAmount(raw: string, decimals: number): number {
  return parseInt(raw, 10) / Math.pow(10, decimals)
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function parseHeliusSwaps(txs: any[]): Swap[] {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return txs.flatMap((tx: any): Swap[] => {
    if (tx.type !== 'SWAP') return []
    const s = tx.events?.swap
    if (!s) return []

    let sold: SwapToken | null = null
    let bought: SwapToken | null = null

    // Sold token
    if (s.tokenInputs?.length > 0) {
      const t = s.tokenInputs[0]
      sold = { symbol: sym(t.mint), address: t.mint, amount: rawToAmount(t.rawTokenAmount?.tokenAmount ?? '0', t.rawTokenAmount?.decimals ?? 0) }
    } else if (Number(s.nativeInput?.amount) > 0) {
      sold = { symbol: 'SOL', address: SOL_MINT, amount: Number(s.nativeInput.amount) / 1e9 }
    }

    // Bought token
    if (s.tokenOutputs?.length > 0) {
      const t = s.tokenOutputs[0]
      bought = { symbol: sym(t.mint), address: t.mint, amount: rawToAmount(t.rawTokenAmount?.tokenAmount ?? '0', t.rawTokenAmount?.decimals ?? 0) }
    } else if (Number(s.nativeOutput?.amount) > 0) {
      bought = { symbol: 'SOL', address: SOL_MINT, amount: Number(s.nativeOutput.amount) / 1e9 }
    }

    if (!sold || !bought) return []

    return [{
      txHash: tx.signature ?? '',
      blockTime: tx.timestamp ?? 0,
      sold,
      bought,
      valueUsd: null,
      platform: tx.source ?? s.programInfo?.source ?? '',
    }]
  })
}
