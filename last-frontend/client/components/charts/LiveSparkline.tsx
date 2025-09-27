import { useEffect, useMemo, useRef, useState } from "react";
import { Line, LineChart, ResponsiveContainer } from "recharts";

export default function LiveSparkline({
  color = "#22d3ee",
  initial = 50,
}: {
  color?: string;
  initial?: number;
}) {
  const [data, setData] = useState(() =>
    Array.from({ length: 30 }, (_, i) => ({ x: i, y: initial + Math.sin(i / 2) * 4 })),
  );
  const t = useRef(30);

  useEffect(() => {
    const id = setInterval(() => {
      t.current += 1;
      setData((d) => {
        const next = Math.max(0, d[d.length - 1].y + (Math.random() - 0.5) * 2.5);
        const arr = [...d.slice(1), { x: t.current, y: next }];
        return arr;
      });
    }, 800);
    return () => clearInterval(id);
  }, []);

  const stroke = useMemo(() => color, [color]);

  return (
    <ResponsiveContainer width="100%" height={40}>
      <LineChart data={data} margin={{ left: 0, right: 0, top: 0, bottom: 0 }}>
        <Line type="monotone" dataKey="y" stroke={stroke} strokeWidth={2} dot={false} isAnimationActive />
      </LineChart>
    </ResponsiveContainer>
  );
}
