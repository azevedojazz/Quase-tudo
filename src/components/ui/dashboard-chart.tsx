"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type ChartData = {
  date: string;
  in: number;
  out: number;
};

export function DashboardChart({ data }: { data: ChartData[] }) {
  if (!data || data.length === 0) return null;

  return (
    <section className="rounded-[32px] border border-[var(--color-line)] bg-surface p-6 shadow-[0_20px_60px_rgba(7,30,54,0.07)]">
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
          Desempenho da semana
        </p>
        <h2 className="mt-2 font-display text-3xl text-[var(--color-ink)]">
          Entradas e Saídas (Últimos 7 dias)
        </h2>
      </div>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-line)" />
            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--color-muted)", fontSize: 13 }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--color-muted)", fontSize: 13 }}
            />
            <Tooltip
              cursor={{ fill: "var(--color-soft)" }}
              contentStyle={{
                borderRadius: "20px",
                border: "1px solid var(--color-line)",
                boxShadow: "0 10px 40px rgba(7,30,54,0.08)",
              }}
              labelStyle={{ fontWeight: 600, color: "var(--color-ink)", marginBottom: "4px" }}
              itemStyle={{ fontWeight: 500 }}
            />
            <Bar dataKey="in" name="Entradas" fill="var(--color-ink)" radius={[6, 6, 0, 0]} />
            <Bar dataKey="out" name="Saídas" fill="var(--color-accent)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
