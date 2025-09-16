import { useState } from 'react';
import { useRouter } from 'next/router';
import { api } from '../services/api';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function SoilEntry() {
  const router = useRouter();
  const [form, setForm] = useState({ farmer_id: 'f123', soil_ph: 6.2, moisture: 22.5, temperature_c: 28.1, rainfall_mm: 100, region: 'north', season: 'kharif' });
  const submit = async (e: any) => {
    e.preventDefault();
    const data = await api.predict(form);
    sessionStorage.setItem('last_reco', JSON.stringify(data));
    router.push('/recommendations');
  };
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-2xl mx-auto p-4">
        <h1 className="text-xl font-semibold mb-4">Enter Soil Data</h1>
        <form onSubmit={submit} className="grid grid-cols-2 gap-3">
          {Object.entries(form).map(([k,v])=> (
            <label key={k} className="text-sm flex flex-col gap-1">
              <span className="capitalize">{k.replace('_',' ')}</span>
              <input className="border p-2" value={v as any} onChange={e=>setForm({...form, [k]: k.includes('id')||k==='region'||k==='season' ? e.target.value : Number(e.target.value)})} />
            </label>
          ))}
          <div className="col-span-2">
            <button className="px-3 py-2 bg-green-600 text-white rounded" type="submit">Get Recommendations</button>
          </div>
        </form>
      </main>
      <Footer />
    </div>
  );
}
