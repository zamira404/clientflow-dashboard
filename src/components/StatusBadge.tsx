import { statusStyles } from "../data/mockData";
import type { ClientStatus, Theme } from "../types/crm";

const darkStatusStyles: Record<ClientStatus, string> = {
  Completed: "bg-emerald-950 text-emerald-300",
  "In progress": "bg-amber-950 text-amber-300",
  "New lead": "bg-blue-950 text-blue-300",
};

export function StatusBadge({
  status,
  theme,
}: {
  status: ClientStatus;
  theme: Theme;
}) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
        theme === "dark" ? darkStatusStyles[status] : statusStyles[status]
      }`}
    >
      {status}
    </span>
  );
}
