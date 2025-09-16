import Link from 'next/link';
import LanguageSwitcher from './LanguageSwitcher';

export default function Header() {
  return (
    <header className="w-full border-b bg-white">
      <nav className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-semibold">Smart Crop Advisor</Link>
        <div className="flex gap-4 items-center">
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/soil-entry">Soil Entry</Link>
          <Link href="/recommendations">Recommendations</Link>
          <Link href="/market-prices">Market</Link>
          <Link href="/settings">Settings</Link>
          <LanguageSwitcher />
        </div>
      </nav>
    </header>
  );
}
