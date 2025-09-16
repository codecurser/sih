import Header from '../components/Header';
import Footer from '../components/Footer';
import { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function MarketPrices() {
  const [data, setData] = useState<any>(null);
  useEffect(()=>{ (async()=> setData(await api.market('wheat')))(); },[]);
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto p-4">
        <h1 className="text-xl font-semibold mb-2">Market Prices</h1>
        <pre className="text-sm border p-3 rounded bg-gray-50">{JSON.stringify(data, null, 2)}</pre>
      </main>
      <Footer />
    </div>
  );
}
