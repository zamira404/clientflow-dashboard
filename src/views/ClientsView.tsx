import { ClientCard } from "../components/ClientCard";
import { StatusBadge } from "../components/StatusBadge";
import type { Client, Theme } from "../types/crm";
import { getClientKey } from "../utils/client";

export function ClientsView({
  filteredClients,
  search,
  selectedClient,
  onSearchChange,
  onSelectClient,
  onEditClient,
  onDeleteClient,
  theme,
}: {
  filteredClients: Client[];
  search: string;
  selectedClient: Client | null;
  onSearchChange: (value: string) => void;
  onSelectClient: (client: Client) => void;
  onEditClient: (client: Client) => void;
  onDeleteClient: (client: Client) => void;
  theme: Theme;
}) {
  const darkThemeEnabled = theme === "dark";

  return (
    <div className="mt-10 grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.65fr)]">
      <section
        className={`min-w-0 rounded-3xl border p-6 shadow-sm ${
          darkThemeEnabled
            ? "border-slate-800 bg-slate-900"
            : "border-slate-200 bg-white"
        }`}
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h3
              className={`text-xl font-bold ${
                darkThemeEnabled ? "text-slate-100" : "text-slate-950"
              }`}
            >
              All clients
            </h3>
            <p
              className={`mt-1 text-sm ${
                darkThemeEnabled ? "text-slate-400" : "text-slate-500"
              }`}
            >
              Search by name, project or email.
            </p>
          </div>

          <input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            aria-label="Search clients"
            placeholder="Search client..."
            className={`rounded-full border px-4 py-3 text-sm outline-none ${
              darkThemeEnabled
                ? "border-slate-800 bg-slate-950 text-slate-100 placeholder:text-slate-500 focus:border-slate-600"
                : "border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:border-slate-400"
            }`}
          />
        </div>

        <div
          className={`mt-6 overflow-hidden rounded-2xl border ${
            darkThemeEnabled ? "border-slate-800" : "border-slate-200"
          }`}
        >
          {filteredClients.length > 0 ? (
            filteredClients.map((client) => (
              <div
                key={getClientKey(client)}
                className={`grid gap-4 border-b p-5 last:border-b-0 md:grid-cols-4 md:items-center ${
                  darkThemeEnabled
                    ? "border-slate-800 bg-slate-900"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div>
                  <p
                    className={`font-medium ${
                      darkThemeEnabled ? "text-slate-100" : "text-slate-950"
                    }`}
                  >
                    {client.name}
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    {client.project}
                  </p>
                </div>

                <div>
                  <StatusBadge status={client.status} theme={theme} />
                </div>

                <p
                  className={`text-sm font-medium ${
                    darkThemeEnabled ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  {client.value}
                </p>

                <button
                  type="button"
                  onClick={() => onSelectClient(client)}
                  className={`rounded-full border px-4 py-2 text-sm ${
                    darkThemeEnabled
                      ? "border-slate-700 text-slate-200 hover:bg-slate-800"
                      : "border-slate-200 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  View details
                </button>
              </div>
            ))
          ) : (
            <p
              className={`p-8 text-center text-sm ${
                darkThemeEnabled ? "text-slate-400" : "text-slate-500"
              }`}
            >
              No clients match your search.
            </p>
          )}
        </div>
      </section>

      <ClientCard
        client={selectedClient}
        onEdit={onEditClient}
        onDelete={onDeleteClient}
        theme={theme}
      />
    </div>
  );
}
