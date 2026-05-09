import { NextRequest, NextResponse } from 'next/server'
import { parseHeliusSwaps } from '@/lib/helius'

export async function GET(req: NextRequest) {
  const wallet = req.nextUrl.searchParams.get('wallet')
  if (!wallet) {
    return NextResponse.json({ error: 'wallet param required' }, { status: 400 })
  }

  const apiKey = process.env.HELIUS_API_KEY
  if (!apiKey) {
    return NextResponse.json({ error: 'HELIUS_API_KEY not set in .env.local', swaps: [] })
  }

  try {
    const url = `https://api.helius.xyz/v0/addresses/${wallet}/transactions?api-key=${apiKey}&type=SWAP&limit=20`
    const res = await fetch(url, { next: { revalidate: 30 } })

    const body = await res.text()
    if (!res.ok) {
      return NextResponse.json({ error: `Helius ${res.status}: ${body.slice(0, 200)}`, swaps: [] })
    }

    const txs = JSON.parse(body)
    return NextResponse.json({ swaps: parseHeliusSwaps(Array.isArray(txs) ? txs : []) })
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Fetch failed', swaps: [] },
      { status: 500 },
    )
  }
}
