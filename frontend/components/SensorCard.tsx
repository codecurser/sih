type Props = { soil_ph: number; moisture: number; temperature_c: number; timestamp: string };
export default function SensorCard(p: Props) {
  return (
    <div className="border rounded p-3">
      <div className="font-medium">Last Sensor Reading</div>
      <div className="text-sm text-gray-600">{new Date(p.timestamp).toLocaleString()}</div>
      <div className="mt-2 grid grid-cols-3 gap-2 text-center">
        <div><div className="text-xl">{p.soil_ph.toFixed(1)}</div><div className="text-xs">pH</div></div>
        <div><div className="text-xl">{p.moisture.toFixed(1)}%</div><div className="text-xs">Moisture</div></div>
        <div><div className="text-xl">{p.temperature_c.toFixed(1)}°C</div><div className="text-xs">Temp</div></div>
      </div>
    </div>
  );
}
