import type { Client, Theme } from "../types/crm";
import { StatusBadge } from "./StatusBadge";

export function ClientCard({
  client,
  onEdit,
  onDelete,
  theme,
}: {
  client: Client | null;
  onEdit: (client: Client) => void;
  onDelete: (client: Client) => void;
  theme: Theme;
}) {
  const darkThemeEnabled = theme === "dark";
  const cardClassName = darkThemeEnabled
    ? "border-slate-800 bg-slate-900"
    : "border-slate-200 bg-white";
  const titleClassName = darkThemeEnabled
    ? "text-slate-100"
    : "text-slate-900";
  const secondaryClassName = darkThemeEnabled
    ? "text-slate-400"
    : "text-slate-500";

  if (!client) {
    return (
      <section
        className={`flex min-h-72 items-center justify-center rounded-3xl border p-8 text-center shadow-sm ${cardClassName}`}
      >
        <div>
          <h3 className={`text-xl font-bold ${titleClassName}`}>
            No clients yet
          </h3>
          <p className={`mt-2 max-w-sm text-sm leading-6 ${secondaryClassName}`}>
            Add a client to see contact details and project information here.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      className={`rounded-3xl border p-6 shadow-sm ${cardClassName}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className={`text-sm ${secondaryClassName}`}>Selected client</p>
          <h3 className={`mt-2 text-2xl font-bold ${titleClassName}`}>
            {client.name}
          </h3>
          <p className={`mt-1 text-sm ${secondaryClassName}`}>
            {client.project}
          </p>
        </div>

        <StatusBadge status={client.status} theme={theme} />
      </div>

      <div
        className={`mt-6 grid gap-4 rounded-2xl p-5 sm:grid-cols-2 ${
          darkThemeEnabled ? "bg-slate-950" : "bg-slate-50"
        }`}
      >
        <div>
          <p className={`text-xs uppercase tracking-wide ${secondaryClassName}`}>
            Status
          </p>
          <p className={`mt-1 font-medium ${titleClassName}`}>
            {client.status}
          </p>
        </div>
        <div>
          <p className={`text-xs uppercase tracking-wide ${secondaryClassName}`}>
            Value
          </p>
          <p className={`mt-1 font-medium ${titleClassName}`}>
            {client.value}
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-5 text-sm">
        <div>
          <p className={secondaryClassName}>Phone</p>
          <p className={`mt-1 font-medium ${titleClassName}`}>
            {client.phone}
          </p>
        </div>

        <div>
          <p className={secondaryClassName}>Email</p>
          <p className={`mt-1 break-all font-medium ${titleClassName}`}>
            {client.email}
          </p>
        </div>

        <div>
          <p className={secondaryClassName}>Notes</p>
          <p
            className={`mt-1 leading-6 ${
              darkThemeEnabled ? "text-slate-300" : "text-slate-700"
            }`}
          >
            {client.notes}
          </p>
        </div>
      </div>

      <div
        className={`mt-6 flex flex-wrap gap-3 border-t pt-6 ${
          darkThemeEnabled ? "border-slate-800" : "border-slate-200"
        }`}
      >
        <button
          type="button"
          onClick={() => onEdit(client)}
          className={`rounded-full border px-4 py-2 text-sm font-medium ${
            darkThemeEnabled
              ? "border-slate-700 text-slate-200 hover:bg-slate-800"
              : "border-slate-200 text-slate-700 hover:bg-slate-100"
          }`}
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(client)}
          className={`rounded-full border px-4 py-2 text-sm font-medium ${
            darkThemeEnabled
              ? "border-red-900 text-red-300 hover:bg-red-950"
              : "border-red-200 text-red-700 hover:bg-red-50"
          }`}
        >
          Delete
        </button>
      </div>
    </section>
  );
}
