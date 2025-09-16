import Header from '../components/Header';
import Footer from '../components/Footer';
import VoiceButton from '../components/VoiceButton';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto p-4">
        <h1 className="text-2xl font-semibold mb-2">Smart Crop Advisor</h1>
        <p className="text-gray-600 mb-4">Get crop recommendations, soil advice, weather, and market prices.</p>
        <div className="flex gap-2 mb-6">
          <Link href="/login" className="px-3 py-2 border rounded">Login</Link>
          <Link href="/soil-entry" className="px-3 py-2 bg-green-600 text-white rounded">Start</Link>
          <VoiceButton onTranscript={(t)=>console.log('transcript', t)} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
