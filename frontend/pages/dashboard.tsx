import Header from '../components/Header';
import Footer from '../components/Footer';
import { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function Dashboard() {
  const [weather, setWeather] = useState<any>(null);
  const [market, setMarket] = useState<any>(null);
  useEffect(()=>{
    (async()=>{
      try {
        setWeather(await api.weather(28.6, 77.2));
        setMarket(await api.market('wheat'));
      } catch {}
    })();
  },[]);
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto p-4 space-y-4">
        <h1 className="text-xl font-semibold">Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border p-3 rounded"><div className="font-medium mb-2">Weather</div><pre className="text-sm">{JSON.stringify(weather, null, 2)}</pre></div>
          <div className="border p-3 rounded"><div className="font-medium mb-2">Market</div><pre className="text-sm">{JSON.stringify(market, null, 2)}</pre></div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
