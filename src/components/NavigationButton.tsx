import type { Theme } from "../types/crm";

export function NavigationButton({
  label,
  isActive,
  onClick,
  theme,
}: {
  label: string;
  isActive: boolean;
  onClick: () => void;
  theme: Theme;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`block w-full rounded-xl px-4 py-3 text-left transition-colors ${
        isActive
          ? theme === "dark"
            ? "bg-white text-slate-950"
            : "bg-slate-950 text-white"
          : theme === "dark"
            ? "text-slate-300 hover:bg-slate-800"
            : "text-slate-600 hover:bg-slate-100"
      }`}
    >
      {label}
    </button>
  );
}
