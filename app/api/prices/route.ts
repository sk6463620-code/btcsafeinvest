import { NextResponse } from "next/server";

export async function GET() {
  try {
    const [btcResponse, inrResponse] = await Promise.all([
      fetch("https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT", {
        cache: "no-store"
      }),
      fetch("https://open.er-api.com/v6/latest/USD", {
        cache: "no-store"
      })
    ]);

    if (!btcResponse.ok || !inrResponse.ok) {
      throw new Error("Price service unavailable");
    }

    const btcData = await btcResponse.json();
    const inrData = await inrResponse.json();

    return NextResponse.json({
      btc: Number(btcData.price),
      inr: Number(inrData.rates.INR)
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to fetch prices" },
      { status: 500 }
    );
  }
}
