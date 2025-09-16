import Header from '../components/Header';
import Footer from '../components/Footer';
import { useEffect, useState } from 'react';

export default function Recommendations() {
  const [data, setData] = useState<any>({});
  useEffect(()=>{
    if (typeof window !== 'undefined') {
      const raw = sessionStorage.getItem('last_reco') || '{}';
      setData(JSON.parse(raw));
    }
  },[]);
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto p-4 space-y-3">
        <h1 className="text-xl font-semibold">Recommendations</h1>
        <pre className="text-sm border p-3 rounded bg-gray-50">{JSON.stringify(data, null, 2)}</pre>
      </main>
      <Footer />
    </div>
  );
}
