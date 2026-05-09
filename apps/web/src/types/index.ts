export interface Kol {
  name: string
  twitter: string
  wallet: string
}

export interface SwapToken {
  symbol: string
  address: string
  amount: number
}

export interface Swap {
  txHash: string
  blockTime: number
  sold: SwapToken
  bought: SwapToken
  valueUsd: number | null
  platform: string
}

export interface SwapsResponse {
  swaps: Swap[]
  error?: string
}
