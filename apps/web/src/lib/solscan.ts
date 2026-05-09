import type { Swap, SwapToken } from '@/types'

const KNOWN_SYMBOLS: Record<string, string> = {
  So11111111111111111111111111111111111111112: 'SOL',
  EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v: 'USDC',
  Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB: 'USDT',
  mSoLzYCxHdYgdzU16g5QSh3i5K3z3KZK7ytfqcJm7So: 'mSOL',
  DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263: 'BONK',
  JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN: 'JUP',
  EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm: 'WIF',
  HZ1JovNiVvGrGNiiYvEozEVgZ58xaU3RKwX8eACQBCt3: 'PYTH',
  '7vfCXTUXx5WJV5JADk17DUJ4ksgau7utNKj4b963voxs': 'ETH',
  bSo13r4TkiE4KumL71LsHTPpL2euBYLFx6h9HP3piy1: 'bSOL',
  '7dHbWXmci3dT8UFYWYZweBLXgycu7Y3iL6trKn1Y7ARj': 'stSOL',
}

function symFromAddr(addr: string): string {
  return KNOWN_SYMBOLS[addr] ?? addr.slice(0, 4) + '…' + addr.slice(-4)
}

function makeToken(addr: string, rawAmount: number, decimals: number, symbol?: string): SwapToken {
  return {
    address: addr,
    symbol: symbol ?? symFromAddr(addr),
    amount: rawAmount / Math.pow(10, decimals),
  }
}

// Parse Solscan Pro v2 defi-activities response
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function parseProDefiActivities(json: any): Swap[] {
  const items: unknown[] = json?.data ?? []
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return items.flatMap((item: any) => {
    if (item?.activity_type !== 'ACTIVITY_TOKEN_SWAP') return []
    const r = item.routers ?? {}
    const sold = makeToken(r.token1 ?? '', r.amount1 ?? 0, r.token1_decimals ?? 0)
    const bought = makeToken(r.token2 ?? '', r.amount2 ?? 0, r.token2_decimals ?? 0)
    return [{
      txHash: item.trans_id ?? '',
      blockTime: item.block_time ?? 0,
      sold,
      bought,
      valueUsd: item.value ?? null,
      platform: Array.isArray(item.platform) ? item.platform[0] ?? '' : item.platform ?? '',
    }]
  })
}

// Parse Solscan public API account/defi-activities response (no key)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function parsePublicDefiActivities(json: any): Swap[] {
  const items: unknown[] = Array.isArray(json?.data) ? json.data
    : Array.isArray(json) ? json
    : []
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return items.flatMap((item: any) => {
    const type: string = item?.activity_type ?? item?.type ?? ''
    if (!type.toLowerCase().includes('swap')) return []
    const r = item.routers ?? {}
    const token1Addr: string = r.token1 ?? item.token_1?.token_address ?? ''
    const token2Addr: string = r.token2 ?? item.token_2?.token_address ?? ''
    const amount1: number = r.amount1 ?? item.token_1?.token_amount ?? 0
    const amount2: number = r.amount2 ?? item.token_2?.token_amount ?? 0
    const dec1: number = r.token1_decimals ?? item.token_1?.token_decimals ?? 0
    const dec2: number = r.token2_decimals ?? item.token_2?.token_decimals ?? 0
    return [{
      txHash: item.trans_id ?? item.txHash ?? '',
      blockTime: item.block_time ?? item.blockTime ?? 0,
      sold: makeToken(token1Addr, amount1, dec1),
      bought: makeToken(token2Addr, amount2, dec2),
      valueUsd: item.value ?? item.amount_info?.amount1_usd ?? null,
      platform: Array.isArray(item.platform) ? item.platform[0] ?? '' : item.platform ?? '',
    }]
  })
}
