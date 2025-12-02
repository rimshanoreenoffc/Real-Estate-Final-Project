export default function TrendGraph({ trend }: { trend: "up" | "down" | "neutral" }) {
  return (
    <span className={trend === "up" ? "text-green-500" : trend === "down" ? "text-red-500" : "text-gray-500"}>
      {trend === "up" ? "↑" : trend === "down" ? "↓" : "→"}
    </span>
  );
}