import { useState } from 'react';
import { api } from '../services/api';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Login() {
  const [username, setUsername] = useState('farmer');
  const [password, setPassword] = useState('password');
  const [token, setToken] = useState<string | null>(null);

  const submit = async (e: any) => {
    e.preventDefault();
    const r = await api.login(username, password);
    setToken(r.token);
    if (typeof window !== 'undefined') localStorage.setItem('jwt', r.token);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-md mx-auto p-4">
        <h1 className="text-xl font-semibold mb-4">Login</h1>
        <form onSubmit={submit} className="space-y-3">
          <input className="border p-2 w-full" value={username} onChange={e=>setUsername(e.target.value)} placeholder="Username"/>
          <input className="border p-2 w-full" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password"/>
          <button className="px-3 py-2 bg-green-600 text-white rounded" type="submit">Login</button>
        </form>
        {token && <div className="mt-3 break-all">Token: {token}</div>}
      </main>
      <Footer />
    </div>
  );
}
