"use client";
import { useMemo, useState } from "react";
type Alert = { id:string; exchange:string; ticker:string; price:string; message:string; time:string };
const samples:Alert[]=[
{id:"a1",exchange:"BYBIT",ticker:"BTCUSDT",price:"92,450.20",message:"Demo momentum alert",time:"Just now"},
{id:"a2",exchange:"BYBIT",ticker:"ETHUSDT",price:"3,180.75",message:"Demo price-level alert",time:"2 min ago"},
{id:"a3",exchange:"BYBIT",ticker:"BNBUSDT",price:"912.40",message:"Demo trend-watch alert",time:"8 min ago"}];
export default function Home(){
 const [alerts,setAlerts]=useState(samples),[filter,setFilter]=useState(""),[ticker,setTicker]=useState("BTCUSDT"),[price,setPrice]=useState("92450");
 const visible=useMemo(()=>alerts.filter(a=>a.ticker.toLowerCase().includes(filter.toLowerCase())),[alerts,filter]);
 function addDemo(){setAlerts(a=>[{id:crypto.randomUUID(),exchange:"BYBIT",ticker,price:Number(price).toLocaleString(),message:"Manually generated demo alert",time:new Date().toLocaleTimeString()},...a]);}
 return <main className="shell">
 <header className="top"><a className="brand"><span className="mark">W</span><span>WORLCORE <b>AMBUSH</b><small>MARKET INTELLIGENCE</small></span></a><div className="status"><i/> DEMO MODE · ALERT ONLY</div></header>
 <section className="hero"><div><p className="eyebrow">TRADING INTELLIGENCE TERMINAL</p><h1>See the signal.<br/><em>Stay in control.</em></h1><p className="sub">A unified workspace for TradingView and Bybit market alerts.</p></div><div className="heroCard"><span>PLATFORM STATUS</span><strong>OPERATIONAL</strong><small>Simulation environment · No live orders</small></div></section>
 <section className="stats"><article><span>ALERTS TODAY</span><strong>{alerts.length.toString().padStart(2,"0")}</strong><small>Demo + received alerts</small></article><article><span>CONNECTED EXCHANGE</span><strong>BYBIT</strong><small>Display integration only</small></article><article><span>EXECUTION STATUS</span><strong className="gold">DISABLED</strong><small>No trades can be placed</small></article></section>
 <section className="panel"><div className="panelHead"><div><p className="eyebrow">SIGNAL STREAM</p><h2>Recent market alerts</h2></div><input aria-label="Filter ticker" placeholder="Filter ticker…" value={filter} onChange={e=>setFilter(e.target.value)}/></div>
 <div className="tableWrap"><table><thead><tr><th>MARKET</th><th>EXCHANGE</th><th>LAST PRICE</th><th>MESSAGE</th><th>TIME</th><th>TYPE</th></tr></thead><tbody>{visible.map(a=><tr key={a.id}><td className="ticker">{a.ticker}</td><td>{a.exchange}</td><td className="price">{a.price}</td><td>{a.message}</td><td>{a.time}</td><td><span className="tag">SIMULATED</span></td></tr>)}</tbody></table>{visible.length===0&&<p className="empty">No matching alerts.</p>}</div></section>
 <section className="panel demo"><div><p className="eyebrow">LOCAL TEST TOOL</p><h2>Generate a sample alert</h2><p className="muted">Add a local demo event to verify the dashboard display.</p></div><div className="controls"><input value={ticker} onChange={e=>setTicker(e.target.value.toUpperCase())} aria-label="Ticker"/><input value={price} onChange={e=>setPrice(e.target.value)} aria-label="Price" inputMode="decimal"/><button onClick={addDemo}>＋ Add demo alert</button></div></section>
 <footer>WORLCORE AMBUSH <span>Built for visibility. No automated execution.</span></footer></main>;
}
