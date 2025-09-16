import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Settings() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto p-4">
        <h1 className="text-xl font-semibold">Settings</h1>
        <p className="text-gray-600">PWA installed? Add to Home Screen on mobile to install.</p>
      </main>
      <Footer />
    </div>
  );
}
