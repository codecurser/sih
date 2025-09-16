import { useEffect, useRef, useState } from 'react';

export default function VoiceButton({ onTranscript }: { onTranscript: (t: string) => void }) {
  const [listening, setListening] = useState(false);
  const synthRef = useRef(typeof window !== 'undefined' ? window.speechSynthesis : null);

  useEffect(() => {
    return () => {
      synthRef.current?.cancel();
    };
  }, []);

  const speak = (text: string) => {
    if (!synthRef.current) return;
    const utter = new SpeechSynthesisUtterance(text);
    synthRef.current.speak(utter);
  };

  const start = () => {
    const SR: any = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    if (!SR) {
      alert('Speech recognition not supported. See README for cloud fallback.');
      return;
    }
    const rec = new SR();
    rec.lang = document.documentElement.lang || 'en-US';
    rec.onresult = (e: any) => {
      const t = e.results[0][0].transcript;
      onTranscript(t);
      speak(`You said: ${t}`);
    };
    rec.onend = () => setListening(false);
    setListening(true);
    rec.start();
  };

  return (
    <button onClick={start} className="px-3 py-2 bg-green-600 text-white rounded">
      {listening ? 'Listening…' : '🎤 Voice'}
    </button>
  );
}
