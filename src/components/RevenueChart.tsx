import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { revenueData } from "../data/mockData";
import type { Theme } from "../types/crm";

export function RevenueChart({ theme }: { theme: Theme }) {
  const darkThemeEnabled = theme === "dark";
  const axisColor = darkThemeEnabled ? "#94a3b8" : "#64748b";

  return (
    <section
      className={`mt-10 rounded-3xl border p-6 shadow-sm ${
        darkThemeEnabled
          ? "border-slate-800 bg-slate-900"
          : "border-slate-200 bg-white"
      }`}
    >
      <div>
        <h3
          className={`text-xl font-bold ${
            darkThemeEnabled ? "text-slate-100" : "text-slate-950"
          }`}
        >
          Revenue overview
        </h3>
        <p
          className={`mt-1 text-sm ${
            darkThemeEnabled ? "text-slate-400" : "text-slate-500"
          }`}
        >
          Monthly revenue performance from January to June.
        </p>
      </div>

      <div className="mt-6 h-80 w-full">
        <ResponsiveContainer
          width="100%"
          height="100%"
          minWidth={0}
          initialDimension={{ width: 800, height: 320 }}
        >
          <BarChart
            data={revenueData}
            margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
          >
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: axisColor, fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: axisColor, fontSize: 12 }}
              width={48}
            />
            <Tooltip
              cursor={{ fill: darkThemeEnabled ? "#1e293b" : "#f1f5f9" }}
              contentStyle={{
                backgroundColor: darkThemeEnabled ? "#0f172a" : "#ffffff",
                border: `1px solid ${
                  darkThemeEnabled ? "#334155" : "#e2e8f0"
                }`,
                borderRadius: "12px",
                color: darkThemeEnabled ? "#f8fafc" : "#0f172a",
                boxShadow: "0 1px 2px rgb(15 23 42 / 0.08)",
              }}
            />
            <Bar
              dataKey="revenue"
              fill={darkThemeEnabled ? "#94a3b8" : "#0f172a"}
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
