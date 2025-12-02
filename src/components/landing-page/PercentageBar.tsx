export default function PercentageBar({ percent }: { percent: number }) {
  return (
    <div className="w-20 h-2 bg-gray-200 rounded-full">
      <div className="h-2 bg-blue-500 rounded-full" style={{ width: `${percent}%` }}></div>
    </div>
  );
}