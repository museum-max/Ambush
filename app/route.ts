import { NextRequest, NextResponse } from "next/server";
export const runtime = "nodejs";
export async function POST(request: NextRequest) {
 const expected = process.env.ALERT_WEBHOOK_SECRET;
 if (expected) { const supplied=request.headers.get("x-alert-secret"); if (!supplied || supplied!==expected) return NextResponse.json({error:"Unauthorized"},{status:401}); }
 let body:unknown; try { body=await request.json(); } catch { return NextResponse.json({error:"Expected JSON body"},{status:400}); }
 if (!body || typeof body!=="object" || Array.isArray(body)) return NextResponse.json({error:"Invalid alert payload"},{status:400});
 const data=body as Record<string,unknown>;
 const ticker=typeof data.ticker==="string"?data.ticker.slice(0,40):"";
 const price=typeof data.price==="string"||typeof data.price==="number"?String(data.price).slice(0,40):"";
 const exchange=typeof data.exchange==="string"?data.exchange.slice(0,40):"UNKNOWN";
 if (!ticker || !price) return NextResponse.json({error:"ticker and price are required"},{status:422});
 // Alert-only: deliberately does not call an exchange or place orders.
 console.info("WORLCORE_ALERT_RECEIVED",{exchange,ticker,price,receivedAt:new Date().toISOString()});
 return NextResponse.json({ok:true,mode:"alert-only",received:{exchange,ticker,price}},{status:202});
}
