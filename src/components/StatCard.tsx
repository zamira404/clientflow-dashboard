import type { Theme } from "../types/crm";

export function StatCard({
  label,
  value,
  detail,
  detailClassName,
  theme,
}: {
  label: string;
  value: string | number;
  detail: string;
  detailClassName?: string;
  theme: Theme;
}) {
  const resolvedDetailClassName =
    detailClassName ??
    (theme === "dark" ? "text-slate-400" : "text-slate-500");

  return (
    <div
      className={`rounded-3xl border p-6 shadow-sm ${
        theme === "dark"
          ? "border-slate-800 bg-slate-900"
          : "border-slate-200 bg-white"
      }`}
    >
      <p
        className={`text-sm ${
          theme === "dark" ? "text-slate-400" : "text-slate-500"
        }`}
      >
        {label}
      </p>
      <p
        className={`mt-3 text-3xl font-bold ${
          theme === "dark" ? "text-slate-100" : "text-slate-950"
        }`}
      >
        {value}
      </p>
      <p className={`mt-2 text-sm ${resolvedDetailClassName}`}>{detail}</p>
    </div>
  );
}
