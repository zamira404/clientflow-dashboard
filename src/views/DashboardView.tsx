import { ClientCard } from "../components/ClientCard";
import { RevenueChart } from "../components/RevenueChart";
import { StatCard } from "../components/StatCard";
import { calendarEvents } from "../data/mockData";
import type { Client, Theme } from "../types/crm";
import { currencyFormatter } from "../utils/currency";

export function DashboardView({
  totalRevenue,
  clientCount,
  activeProjects,
  newLeads,
  completedProjects,
  selectedClient,
  onOpenCalendar,
  onEditClient,
  onDeleteClient,
  theme,
}: {
  totalRevenue: number;
  clientCount: number;
  activeProjects: number;
  newLeads: number;
  completedProjects: number;
  selectedClient: Client | null;
  onOpenCalendar: () => void;
  onEditClient: (client: Client) => void;
  onDeleteClient: (client: Client) => void;
  theme: Theme;
}) {
  return (
    <>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard
          label="Total revenue"
          value={currencyFormatter.format(totalRevenue)}
          detail="Across all clients"
          detailClassName={
            theme === "dark" ? "text-emerald-400" : "text-emerald-600"
          }
          theme={theme}
        />
        <StatCard
          label="Clients"
          value={clientCount}
          detail="Total contacts"
          theme={theme}
        />
        <StatCard
          label="Active projects"
          value={activeProjects}
          detail="In progress"
          theme={theme}
        />
        <StatCard
          label="New leads"
          value={newLeads}
          detail="Waiting for follow-up"
          detailClassName={
            theme === "dark" ? "text-blue-400" : "text-blue-600"
          }
          theme={theme}
        />
        <StatCard
          label="Completed projects"
          value={completedProjects}
          detail="Delivered"
          detailClassName={
            theme === "dark" ? "text-emerald-400" : "text-emerald-600"
          }
          theme={theme}
        />
      </div>

      <RevenueChart theme={theme} />

      <div className="mt-10 grid gap-6 xl:grid-cols-2">
        <section
          className={`rounded-3xl border p-6 shadow-sm ${
            theme === "dark"
              ? "border-slate-800 bg-slate-900"
              : "border-slate-200 bg-white"
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3
                className={`text-xl font-bold ${
                  theme === "dark" ? "text-slate-100" : "text-slate-950"
                }`}
              >
                Upcoming schedule
              </h3>
              <p
                className={`mt-1 text-sm ${
                  theme === "dark" ? "text-slate-400" : "text-slate-500"
                }`}
              >
                Calls, deadlines and project reviews.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenCalendar}
              className={`rounded-full border px-4 py-2 text-sm ${
                theme === "dark"
                  ? "border-slate-700 text-slate-200 hover:bg-slate-800"
                  : "border-slate-200 text-slate-700 hover:bg-slate-100"
              }`}
            >
              Open calendar
            </button>
          </div>

          <div className="mt-6 space-y-4">
            {calendarEvents.map((event) => (
              <div
                key={event.title}
                className={`flex items-center gap-4 rounded-2xl border p-4 ${
                  theme === "dark"
                    ? "border-slate-800"
                    : "border-slate-200"
                }`}
              >
                <div
                  className={`flex h-14 w-16 shrink-0 flex-col items-center justify-center rounded-2xl text-center ${
                    theme === "dark" ? "bg-slate-950" : "bg-slate-100"
                  }`}
                >
                  <span
                    className={`text-xs ${
                      theme === "dark" ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    {event.date}
                  </span>
                  <span
                    className={`text-sm font-bold ${
                      theme === "dark" ? "text-slate-100" : "text-slate-900"
                    }`}
                  >
                    {event.time}
                  </span>
                </div>

                <div>
                  <p
                    className={`font-medium ${
                      theme === "dark" ? "text-slate-100" : "text-slate-900"
                    }`}
                  >
                    {event.title}
                  </p>
                  <p
                    className={`mt-1 text-sm ${
                      theme === "dark" ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    {event.type}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <ClientCard
          client={selectedClient}
          onEdit={onEditClient}
          onDelete={onDeleteClient}
          theme={theme}
        />
      </div>
    </>
  );
}
