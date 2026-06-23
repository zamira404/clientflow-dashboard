"use client";

import { type FormEvent, useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type ActiveView =
  | "dashboard"
  | "calendar"
  | "clients"
  | "profile"
  | "settings";

type ClientStatus = "Completed" | "In progress" | "New lead";

type Client = {
  name: string;
  project: string;
  status: ClientStatus;
  value: string;
  phone: string;
  email: string;
  notes: string;
};

type CalendarEntry = {
  time: string;
  notes: string;
};

type CalendarData = Record<string, CalendarEntry>;

const clients: Client[] = [
  {
    name: "Eleonora Studio",
    project: "Website redesign",
    status: "In progress",
    value: "€750",
    phone: "+39 333 123 4567",
    email: "eleonora@studio.it",
    notes:
      "Needs a clean website with portfolio section and easy content updates.",
  },
  {
    name: "Casa Clo",
    project: "Restaurant landing page",
    status: "New lead",
    value: "€600",
    phone: "+39 320 987 6543",
    email: "info@casaclo.it",
    notes:
      "Potential home restaurant project. Wants a warm visual identity and simple booking flow.",
  },
  {
    name: "Tattoo Artist Roma",
    project: "Portfolio website",
    status: "Completed",
    value: "€850",
    phone: "+39 347 555 2190",
    email: "booking@tattooroma.it",
    notes:
      "Portfolio website completed. Possible future maintenance package.",
  },
];

const emptyClient: Client = {
  name: "",
  project: "",
  status: "New lead",
  value: "",
  phone: "",
  email: "",
  notes: "",
};

const calendarDays = [
  "Monday 12",
  "Tuesday 13",
  "Wednesday 14",
  "Thursday 15",
  "Friday 16",
  "Saturday 17",
  "Sunday 18",
];

const initialCalendarData: CalendarData = Object.fromEntries(
  calendarDays.map((day) => [day, { time: "", notes: "" }]),
);

const calendarEvents = [
  {
    date: "Today",
    title: "Call with Casa Clo",
    time: "10:30",
    type: "Call",
  },
  {
    date: "Tomorrow",
    title: "Send proposal to Eleonora",
    time: "15:00",
    type: "Proposal",
  },
  {
    date: "Friday",
    title: "Website review",
    time: "11:00",
    type: "Review",
  },
];

const revenueData = [
  { month: "Jan", revenue: 1200 },
  { month: "Feb", revenue: 1650 },
  { month: "Mar", revenue: 1420 },
  { month: "Apr", revenue: 2100 },
  { month: "May", revenue: 2450 },
  { month: "Jun", revenue: 2800 },
];

const CLIENTS_STORAGE_KEY = "clientflow-client-list";
const CALENDAR_STORAGE_KEY = "clientflow-calendar-data";

const profile = {
  name: "Sara Onori",
  role: "Web Developer",
  email: "sara@email.com",
  phone: "+39 333 1234567",
};

const viewCopy: Record<
  ActiveView,
  { eyebrow: string; title: string; description: string }
> = {
  dashboard: {
    eyebrow: "Welcome back",
    title: "Manage clients, projects and revenue.",
    description: "An overview of your current business activity.",
  },
  calendar: {
    eyebrow: "Annual planner",
    title: "Calendar management",
    description: "Plan calls, deadlines and project notes day by day.",
  },
  clients: {
    eyebrow: "Client management",
    title: "Clients and project details",
    description: "Search contacts and keep project information organized.",
  },
  profile: {
    eyebrow: "Personal area",
    title: "Profile",
    description: "Your contact information and business statistics.",
  },
  settings: {
    eyebrow: "Workspace",
    title: "Settings",
    description: "Manage your workspace details and notifications.",
  },
};

const statusStyles: Record<ClientStatus, string> = {
  Completed: "bg-emerald-100 text-emerald-700",
  "In progress": "bg-amber-100 text-amber-700",
  "New lead": "bg-blue-100 text-blue-700",
};

const currencyFormatter = new Intl.NumberFormat("it-IT", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

function parseCurrencyValue(value: string) {
  const digits = value.replace(/[^0-9-]/g, "");
  const amount = Number(digits);

  return Number.isFinite(amount) ? amount : 0;
}

function isClient(value: unknown): value is Client {
  if (!value || typeof value !== "object") {
    return false;
  }

  const client = value as Record<string, unknown>;
  const validStatuses: ClientStatus[] = [
    "Completed",
    "In progress",
    "New lead",
  ];

  return (
    typeof client.name === "string" &&
    typeof client.project === "string" &&
    typeof client.status === "string" &&
    validStatuses.includes(client.status as ClientStatus) &&
    typeof client.value === "string" &&
    typeof client.phone === "string" &&
    typeof client.email === "string" &&
    typeof client.notes === "string"
  );
}

function getClientKey(client: Client) {
  return `${client.email}::${client.name}::${client.project}`;
}

function StatusBadge({ status }: { status: ClientStatus }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
}

function NavigationButton({
  label,
  isActive,
  onClick,
}: {
  label: string;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`block w-full rounded-xl px-4 py-3 text-left transition-colors ${
        isActive
          ? "bg-slate-950 text-white"
          : "text-slate-600 hover:bg-slate-100"
      }`}
    >
      {label}
    </button>
  );
}

function ClientCard({
  client,
  onEdit,
  onDelete,
}: {
  client: Client | null;
  onEdit: (client: Client) => void;
  onDelete: (client: Client) => void;
}) {
  if (!client) {
    return (
      <section className="flex min-h-72 items-center justify-center rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div>
          <h3 className="text-xl font-bold text-slate-900">No clients yet</h3>
          <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
            Add a client to see contact details and project information here.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">Selected client</p>
          <h3 className="mt-2 text-2xl font-bold">{client.name}</h3>
          <p className="mt-1 text-sm text-slate-500">{client.project}</p>
        </div>

        <StatusBadge status={client.status} />
      </div>

      <div className="mt-6 grid gap-4 rounded-2xl bg-slate-50 p-5 sm:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-400">
            Status
          </p>
          <p className="mt-1 font-medium text-slate-900">{client.status}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-400">
            Value
          </p>
          <p className="mt-1 font-medium text-slate-900">{client.value}</p>
        </div>
      </div>

      <div className="mt-6 space-y-5 text-sm">
        <div>
          <p className="text-slate-400">Phone</p>
          <p className="mt-1 font-medium text-slate-900">{client.phone}</p>
        </div>

        <div>
          <p className="text-slate-400">Email</p>
          <p className="mt-1 break-all font-medium text-slate-900">
            {client.email}
          </p>
        </div>

        <div>
          <p className="text-slate-400">Notes</p>
          <p className="mt-1 leading-6 text-slate-700">{client.notes}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-200 pt-6">
        <button
          type="button"
          onClick={() => onEdit(client)}
          className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(client)}
          className="rounded-full border border-red-200 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-50"
        >
          Delete
        </button>
      </div>
    </section>
  );
}

function StatCard({
  label,
  value,
  detail,
  detailClassName = "text-slate-500",
}: {
  label: string;
  value: string | number;
  detail: string;
  detailClassName?: string;
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-3 text-3xl font-bold">{value}</p>
      <p className={`mt-2 text-sm ${detailClassName}`}>{detail}</p>
    </div>
  );
}

export default function Home() {
  const [activeView, setActiveView] = useState<ActiveView>("dashboard");
  const [clientList, setClientList] = useState<Client[]>(clients);
  const [selectedClient, setSelectedClient] = useState<Client | null>(
    clients[0],
  );
  const [search, setSearch] = useState("");
  const [showAddClientForm, setShowAddClientForm] = useState(false);
  const [newClient, setNewClient] = useState<Client>({ ...emptyClient });
  const [formError, setFormError] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [calendarData, setCalendarData] =
    useState<CalendarData>(initialCalendarData);
  const [savedDay, setSavedDay] = useState<string | null>(null);
  const [editingClientKey, setEditingClientKey] = useState<string | null>(null);
  const [editClient, setEditClient] = useState<Client | null>(null);
  const [editError, setEditError] = useState("");
  const [storageLoaded, setStorageLoaded] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const restoreStorage = window.setTimeout(() => {
      try {
        const savedClients = window.localStorage.getItem(CLIENTS_STORAGE_KEY);

        if (savedClients) {
          const parsedClients: unknown = JSON.parse(savedClients);

          if (Array.isArray(parsedClients) && parsedClients.every(isClient)) {
            setClientList(parsedClients);
            setSelectedClient(parsedClients[0] ?? null);
          }
        }

        const savedCalendar = window.localStorage.getItem(CALENDAR_STORAGE_KEY);

        if (savedCalendar) {
          const parsedCalendar: unknown = JSON.parse(savedCalendar);

          if (parsedCalendar && typeof parsedCalendar === "object") {
            const storedCalendar = parsedCalendar as Record<string, unknown>;
            const restoredCalendar = { ...initialCalendarData };

            calendarDays.forEach((day) => {
              const entry = storedCalendar[day];

              if (entry && typeof entry === "object") {
                const storedEntry = entry as Record<string, unknown>;

                if (
                  typeof storedEntry.time === "string" &&
                  typeof storedEntry.notes === "string"
                ) {
                  restoredCalendar[day] = {
                    time: storedEntry.time,
                    notes: storedEntry.notes,
                  };
                }
              }
            });

            setCalendarData(restoredCalendar);
          }
        }
      } catch {
        window.localStorage.removeItem(CLIENTS_STORAGE_KEY);
        window.localStorage.removeItem(CALENDAR_STORAGE_KEY);
      } finally {
        setStorageLoaded(true);
      }
    }, 0);

    return () => window.clearTimeout(restoreStorage);
  }, []);

  useEffect(() => {
    if (!storageLoaded || typeof window === "undefined") {
      return;
    }

    window.localStorage.setItem(
      CLIENTS_STORAGE_KEY,
      JSON.stringify(clientList),
    );
  }, [clientList, storageLoaded]);

  useEffect(() => {
    if (!storageLoaded || typeof window === "undefined") {
      return;
    }

    window.localStorage.setItem(
      CALENDAR_STORAGE_KEY,
      JSON.stringify(calendarData),
    );
  }, [calendarData, storageLoaded]);

  const filteredClients = clientList.filter((client) =>
    [client.name, client.project, client.email].some((value) =>
      value.toLowerCase().includes(search.trim().toLowerCase()),
    ),
  );

  const totalRevenue = clientList.reduce(
    (total, client) => total + parseCurrencyValue(client.value),
    0,
  );
  const activeProjects = clientList.filter(
    (client) => client.status === "In progress",
  ).length;
  const newLeads = clientList.filter(
    (client) => client.status === "New lead",
  ).length;
  const completedProjects = clientList.filter(
    (client) => client.status === "Completed",
  ).length;

  const currentView = viewCopy[activeView];

  function changeView(view: ActiveView) {
    setActiveView(view);
    setMobileMenuOpen(false);

    if (view !== "dashboard" && view !== "clients") {
      setShowAddClientForm(false);
      setFormError("");
      cancelEditingClient();
    }
  }

  function toggleAddClientForm() {
    if (!showAddClientForm) {
      cancelEditingClient();
    }

    setShowAddClientForm((isOpen) => !isOpen);
    setFormError("");
  }

  function updateNewClient<K extends keyof Client>(
    field: K,
    value: Client[K],
  ) {
    setNewClient((currentClient) => ({
      ...currentClient,
      [field]: value,
    }));
  }

  function handleAddClient(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const name = newClient.name.trim();
    const project = newClient.project.trim();
    const email = newClient.email.trim();

    if (!name || !project || !email) {
      setFormError("Client name, project name and email are required.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setFormError("Enter a valid email address.");
      return;
    }

    const clientToAdd: Client = {
      ...newClient,
      name,
      project,
      email,
      phone: newClient.phone.trim(),
      notes: newClient.notes.trim(),
      value: currencyFormatter.format(Number(newClient.value) || 0),
    };

    setClientList((currentClients) => [...currentClients, clientToAdd]);
    setSelectedClient(clientToAdd);
    setNewClient({ ...emptyClient });
    setFormError("");
    setShowAddClientForm(false);
  }

  function startEditingClient(client: Client) {
    setEditingClientKey(getClientKey(client));
    setEditClient({
      ...client,
      value: String(parseCurrencyValue(client.value)),
    });
    setEditError("");
    setShowAddClientForm(false);
  }

  function cancelEditingClient() {
    setEditingClientKey(null);
    setEditClient(null);
    setEditError("");
  }

  function updateEditClient<K extends keyof Client>(
    field: K,
    value: Client[K],
  ) {
    setEditClient((currentClient) =>
      currentClient
        ? {
            ...currentClient,
            [field]: value,
          }
        : currentClient,
    );
  }

  function handleSaveEdit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!editClient || !editingClientKey) {
      return;
    }

    const name = editClient.name.trim();
    const project = editClient.project.trim();
    const email = editClient.email.trim();

    if (!name || !project || !email) {
      setEditError("Client name, project name and email are required.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setEditError("Enter a valid email address.");
      return;
    }

    const updatedClient: Client = {
      ...editClient,
      name,
      project,
      email,
      phone: editClient.phone.trim(),
      notes: editClient.notes.trim(),
      value: currencyFormatter.format(Number(editClient.value) || 0),
    };

    setClientList((currentClients) =>
      currentClients.map((client) =>
        getClientKey(client) === editingClientKey ? updatedClient : client,
      ),
    );
    setSelectedClient(updatedClient);
    cancelEditingClient();
  }

  function deleteClient(clientToDelete: Client) {
    const clientKey = getClientKey(clientToDelete);
    const remainingClients = clientList.filter(
      (client) => getClientKey(client) !== clientKey,
    );

    setClientList(remainingClients);
    setSelectedClient((currentClient) => {
      if (!currentClient || getClientKey(currentClient) === clientKey) {
        return remainingClients[0] ?? null;
      }

      return (
        remainingClients.find(
          (client) => getClientKey(client) === getClientKey(currentClient),
        ) ??
        remainingClients[0] ??
        null
      );
    });

    if (editingClientKey === clientKey) {
      cancelEditingClient();
    }
  }

  function updateCalendarEntry(
    day: string,
    field: keyof CalendarEntry,
    value: string,
  ) {
    setCalendarData((currentData) => ({
      ...currentData,
      [day]: {
        ...currentData[day],
        [field]: value,
      },
    }));

    if (savedDay === day) {
      setSavedDay(null);
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 text-slate-950">
      <div className="flex min-h-screen">
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-slate-200 bg-white p-6 lg:block">
          <h1 className="text-2xl font-bold">ClientFlow</h1>
          <p className="mt-2 text-sm text-slate-400">CRM Dashboard</p>

          <nav className="mt-10 space-y-2 text-sm">
            <NavigationButton
              label="Dashboard"
              isActive={activeView === "dashboard"}
              onClick={() => changeView("dashboard")}
            />
            <NavigationButton
              label="Calendar"
              isActive={activeView === "calendar"}
              onClick={() => changeView("calendar")}
            />
            <NavigationButton
              label="Clients"
              isActive={activeView === "clients"}
              onClick={() => changeView("clients")}
            />
            <NavigationButton
              label="Profile"
              isActive={activeView === "profile"}
              onClick={() => changeView("profile")}
            />
            <NavigationButton
              label="Settings"
              isActive={activeView === "settings"}
              onClick={() => changeView("settings")}
            />
          </nav>
        </aside>

        <section className="min-w-0 flex-1 px-4 py-5 sm:px-6 sm:py-8 lg:px-10">
          <div className="lg:hidden">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
                aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
                aria-expanded={mobileMenuOpen}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-950 shadow-sm hover:bg-slate-50"
              >
                {mobileMenuOpen ? (
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M4 7h16M4 12h16M4 17h16" />
                  </svg>
                )}
              </button>
              <span className="text-xl font-bold">ClientFlow</span>
            </div>

            {mobileMenuOpen && (
              <nav className="mt-4 space-y-2 rounded-2xl border border-slate-200 bg-white p-3 text-sm shadow-sm">
                <NavigationButton
                  label="Dashboard"
                  isActive={activeView === "dashboard"}
                  onClick={() => changeView("dashboard")}
                />
                <NavigationButton
                  label="Calendar"
                  isActive={activeView === "calendar"}
                  onClick={() => changeView("calendar")}
                />
                <NavigationButton
                  label="Clients"
                  isActive={activeView === "clients"}
                  onClick={() => changeView("clients")}
                />
                <NavigationButton
                  label="Profile"
                  isActive={activeView === "profile"}
                  onClick={() => changeView("profile")}
                />
                <NavigationButton
                  label="Settings"
                  isActive={activeView === "settings"}
                  onClick={() => changeView("settings")}
                />
              </nav>
            )}
          </div>

          <header className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-end lg:mt-0">
            <div>
              <p className="text-sm text-slate-500">{currentView.eyebrow}</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">
                {currentView.title}
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                {currentView.description}
              </p>
            </div>

            {(activeView === "dashboard" || activeView === "clients") && (
              <button
                type="button"
                onClick={toggleAddClientForm}
                aria-expanded={showAddClientForm}
                className="rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white hover:bg-slate-800"
              >
                {showAddClientForm ? "Close form" : "Add client"}
              </button>
            )}
          </header>

          {showAddClientForm &&
            (activeView === "dashboard" || activeView === "clients") && (
              <form
                onSubmit={handleAddClient}
                noValidate
                className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div>
                  <h3 className="text-xl font-bold">New client</h3>
                  <p className="mt-1 text-sm text-slate-400">
                    Add contact and project information.
                  </p>
                </div>

                <div className="mt-6 grid gap-5 md:grid-cols-2">
                  <label className="text-sm font-medium text-slate-700">
                    Client name
                    <input
                      type="text"
                      value={newClient.name}
                      onChange={(event) =>
                        updateNewClient("name", event.target.value)
                      }
                      className="mt-2 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400"
                    />
                  </label>

                  <label className="text-sm font-medium text-slate-700">
                    Project name
                    <input
                      type="text"
                      value={newClient.project}
                      onChange={(event) =>
                        updateNewClient("project", event.target.value)
                      }
                      className="mt-2 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400"
                    />
                  </label>

                  <label className="text-sm font-medium text-slate-700">
                    Status
                    <select
                      value={newClient.status}
                      onChange={(event) =>
                        updateNewClient(
                          "status",
                          event.target.value as ClientStatus,
                        )
                      }
                      className="mt-2 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400"
                    >
                      <option value="New lead">New lead</option>
                      <option value="In progress">In progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </label>

                  <label className="text-sm font-medium text-slate-700">
                    Value
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={newClient.value}
                      onChange={(event) =>
                        updateNewClient("value", event.target.value)
                      }
                      placeholder="750"
                      className="mt-2 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none placeholder:text-slate-400 focus:border-slate-400"
                    />
                  </label>

                  <label className="text-sm font-medium text-slate-700">
                    Phone
                    <input
                      type="tel"
                      value={newClient.phone}
                      onChange={(event) =>
                        updateNewClient("phone", event.target.value)
                      }
                      className="mt-2 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400"
                    />
                  </label>

                  <label className="text-sm font-medium text-slate-700">
                    Email
                    <input
                      type="email"
                      value={newClient.email}
                      onChange={(event) =>
                        updateNewClient("email", event.target.value)
                      }
                      className="mt-2 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400"
                    />
                  </label>

                  <label className="text-sm font-medium text-slate-700 md:col-span-2">
                    Notes
                    <textarea
                      rows={4}
                      value={newClient.notes}
                      onChange={(event) =>
                        updateNewClient("notes", event.target.value)
                      }
                      className="mt-2 block w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400"
                    />
                  </label>
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
                  >
                    {formError}
                  </p>
                )}

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="submit"
                    className="rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white hover:bg-slate-800"
                  >
                    Save client
                  </button>
                  <button
                    type="button"
                    onClick={toggleAddClientForm}
                    className="rounded-full border border-slate-200 px-5 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

          {editClient &&
            (activeView === "dashboard" || activeView === "clients") && (
              <form
                onSubmit={handleSaveEdit}
                noValidate
                className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div>
                  <h3 className="text-xl font-bold">Edit client</h3>
                  <p className="mt-1 text-sm text-slate-400">
                    Update contact and project information.
                  </p>
                </div>

                <div className="mt-6 grid gap-5 md:grid-cols-2">
                  <label className="text-sm font-medium text-slate-700">
                    Client name
                    <input
                      type="text"
                      value={editClient.name}
                      onChange={(event) =>
                        updateEditClient("name", event.target.value)
                      }
                      className="mt-2 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400"
                    />
                  </label>

                  <label className="text-sm font-medium text-slate-700">
                    Project name
                    <input
                      type="text"
                      value={editClient.project}
                      onChange={(event) =>
                        updateEditClient("project", event.target.value)
                      }
                      className="mt-2 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400"
                    />
                  </label>

                  <label className="text-sm font-medium text-slate-700">
                    Status
                    <select
                      value={editClient.status}
                      onChange={(event) =>
                        updateEditClient(
                          "status",
                          event.target.value as ClientStatus,
                        )
                      }
                      className="mt-2 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400"
                    >
                      <option value="New lead">New lead</option>
                      <option value="In progress">In progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </label>

                  <label className="text-sm font-medium text-slate-700">
                    Value
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={editClient.value}
                      onChange={(event) =>
                        updateEditClient("value", event.target.value)
                      }
                      className="mt-2 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400"
                    />
                  </label>

                  <label className="text-sm font-medium text-slate-700">
                    Phone
                    <input
                      type="tel"
                      value={editClient.phone}
                      onChange={(event) =>
                        updateEditClient("phone", event.target.value)
                      }
                      className="mt-2 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400"
                    />
                  </label>

                  <label className="text-sm font-medium text-slate-700">
                    Email
                    <input
                      type="email"
                      value={editClient.email}
                      onChange={(event) =>
                        updateEditClient("email", event.target.value)
                      }
                      className="mt-2 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400"
                    />
                  </label>

                  <label className="text-sm font-medium text-slate-700 md:col-span-2">
                    Notes
                    <textarea
                      rows={4}
                      value={editClient.notes}
                      onChange={(event) =>
                        updateEditClient("notes", event.target.value)
                      }
                      className="mt-2 block w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400"
                    />
                  </label>
                </div>

                {editError && (
                  <p
                    role="alert"
                    className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
                  >
                    {editError}
                  </p>
                )}

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="submit"
                    className="rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white hover:bg-slate-800"
                  >
                    Save changes
                  </button>
                  <button
                    type="button"
                    onClick={cancelEditingClient}
                    className="rounded-full border border-slate-200 px-5 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100"
                  >
                    Cancel edit
                  </button>
                </div>
              </form>
            )}

          {activeView === "dashboard" && (
            <>
              <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-5">
                <StatCard
                  label="Total revenue"
                  value={currencyFormatter.format(totalRevenue)}
                  detail="Across all clients"
                  detailClassName="text-emerald-600"
                />
                <StatCard
                  label="Clients"
                  value={clientList.length}
                  detail="Total contacts"
                />
                <StatCard
                  label="Active projects"
                  value={activeProjects}
                  detail="In progress"
                />
                <StatCard
                  label="New leads"
                  value={newLeads}
                  detail="Waiting for follow-up"
                  detailClassName="text-blue-600"
                />
                <StatCard
                  label="Completed projects"
                  value={completedProjects}
                  detail="Delivered"
                  detailClassName="text-emerald-600"
                />
              </div>

              <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div>
                  <h3 className="text-xl font-bold">Revenue overview</h3>
                  <p className="mt-1 text-sm text-slate-400">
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
                        tick={{ fill: "#64748b", fontSize: 12 }}
                      />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "#64748b", fontSize: 12 }}
                        width={48}
                      />
                      <Tooltip
                        cursor={{ fill: "#f1f5f9" }}
                        contentStyle={{
                          border: "1px solid #e2e8f0",
                          borderRadius: "12px",
                          boxShadow: "0 1px 2px rgb(15 23 42 / 0.08)",
                        }}
                      />
                      <Bar
                        dataKey="revenue"
                        fill="#0f172a"
                        radius={[8, 8, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </section>

              <div className="mt-10 grid gap-6 xl:grid-cols-2">
                <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-bold">Upcoming schedule</h3>
                      <p className="mt-1 text-sm text-slate-400">
                        Calls, deadlines and project reviews.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => changeView("calendar")}
                      className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
                    >
                      Open calendar
                    </button>
                  </div>

                  <div className="mt-6 space-y-4">
                    {calendarEvents.map((event) => (
                      <div
                        key={event.title}
                        className="flex items-center gap-4 rounded-2xl border border-slate-200 p-4"
                      >
                        <div className="flex h-14 w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-slate-100 text-center">
                          <span className="text-xs text-slate-500">
                            {event.date}
                          </span>
                          <span className="text-sm font-bold text-slate-900">
                            {event.time}
                          </span>
                        </div>

                        <div>
                          <p className="font-medium text-slate-900">
                            {event.title}
                          </p>
                          <p className="mt-1 text-sm text-slate-500">
                            {event.type}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <ClientCard
                  client={selectedClient}
                  onEdit={startEditingClient}
                  onDelete={deleteClient}
                />
              </div>
            </>
          )}

          {activeView === "calendar" && (
            <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <div>
                  <h3 className="text-xl font-bold">Weekly calendar</h3>
                  <p className="mt-1 text-sm text-slate-400">
                    Add a time and notes for each day of the week.
                  </p>
                </div>

                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                  This week
                </span>
              </div>

              <div className="mt-8 overflow-x-auto pb-2">
                <div className="grid min-w-[1100px] grid-cols-7 gap-4">
                  {calendarDays.map((day) => {
                    const entry = calendarData[day];

                    return (
                      <div
                        key={day}
                        className="min-h-[420px] rounded-2xl border border-slate-200 bg-slate-50 p-4"
                      >
                        <div className="border-b border-slate-200 pb-3">
                          <p className="text-sm font-semibold text-slate-900">
                            {day}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            Daily schedule
                          </p>
                        </div>

                        <div className="mt-4 space-y-3">
                          <input
                            type="time"
                            value={entry.time}
                            onChange={(event) =>
                              updateCalendarEntry(
                                day,
                                "time",
                                event.target.value,
                              )
                            }
                            aria-label={`Time for ${day}`}
                            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-slate-400"
                          />

                          <textarea
                            rows={5}
                            value={entry.notes}
                            onChange={(event) =>
                              updateCalendarEntry(
                                day,
                                "notes",
                                event.target.value,
                              )
                            }
                            aria-label={`Notes for ${day}`}
                            placeholder="Notes..."
                            className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none placeholder:text-slate-400 focus:border-slate-400"
                          />

                          <button
                            type="button"
                            onClick={() => setSavedDay(day)}
                            className="w-full rounded-xl bg-slate-950 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
                          >
                            Save
                          </button>

                          <p
                            aria-live="polite"
                            className="min-h-5 text-center text-xs font-medium text-emerald-600"
                          >
                            {savedDay === day ? "Saved" : ""}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {activeView === "clients" && (
            <div className="mt-10 grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.65fr)]">
              <section className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                  <div>
                    <h3 className="text-xl font-bold">All clients</h3>
                    <p className="mt-1 text-sm text-slate-400">
                      Search by name, project or email.
                    </p>
                  </div>

                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    aria-label="Search clients"
                    placeholder="Search client..."
                    className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-slate-400"
                  />
                </div>

                <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
                  {filteredClients.length > 0 ? (
                    filteredClients.map((client) => (
                      <div
                        key={getClientKey(client)}
                        className="grid gap-4 border-b border-slate-200 bg-white p-5 last:border-b-0 md:grid-cols-4 md:items-center"
                      >
                        <div>
                          <p className="font-medium">{client.name}</p>
                          <p className="mt-1 text-sm text-slate-400">
                            {client.project}
                          </p>
                        </div>

                        <div>
                          <StatusBadge status={client.status} />
                        </div>

                        <p className="text-sm font-medium text-slate-700">
                          {client.value}
                        </p>

                        <button
                          type="button"
                          onClick={() => setSelectedClient(client)}
                          className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
                        >
                          View details
                        </button>
                      </div>
                    ))
                  ) : (
                    <p className="p-8 text-center text-sm text-slate-500">
                      No clients match your search.
                    </p>
                  )}
                </div>
              </section>

              <ClientCard
                client={selectedClient}
                onEdit={startEditingClient}
                onDelete={deleteClient}
              />
            </div>
          )}

          {activeView === "profile" && (
            <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-slate-200 text-3xl font-bold">
                  S
                </div>

                <div>
                  <h3 className="text-3xl font-bold">{profile.name}</h3>
                  <p className="mt-1 text-slate-500">{profile.role}</p>
                </div>
              </div>

              <div className="mt-10 grid gap-6 md:grid-cols-2">
                <div>
                  <p className="text-sm text-slate-400">Email</p>
                  <p className="mt-1 font-medium">{profile.email}</p>
                </div>

                <div>
                  <p className="text-sm text-slate-400">Phone</p>
                  <p className="mt-1 font-medium">{profile.phone}</p>
                </div>
              </div>

              <div className="mt-10 grid gap-6 md:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 p-5">
                  <p className="text-sm text-slate-400">Revenue</p>
                  <p className="mt-2 text-2xl font-bold">
                    {currencyFormatter.format(totalRevenue)}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 p-5">
                  <p className="text-sm text-slate-400">Clients</p>
                  <p className="mt-2 text-2xl font-bold">
                    {clientList.length}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 p-5">
                  <p className="text-sm text-slate-400">Projects</p>
                  <p className="mt-2 text-2xl font-bold">
                    {activeProjects + completedProjects}
                  </p>
                </div>
              </div>
            </section>
          )}

          {activeView === "settings" && (
            <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <div>
                <h3 className="text-xl font-bold">Workspace preferences</h3>
                <p className="mt-1 text-sm text-slate-400">
                  Update the basic settings for your ClientFlow workspace.
                </p>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <label className="text-sm font-medium text-slate-700">
                  Workspace name
                  <input
                    type="text"
                    defaultValue="ClientFlow"
                    className="mt-2 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400"
                  />
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Contact email
                  <input
                    type="email"
                    defaultValue={profile.email}
                    className="mt-2 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400"
                  />
                </label>
              </div>

              <div className="mt-8 space-y-4 rounded-2xl border border-slate-200 p-5">
                <label className="flex items-center gap-3 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 rounded border-slate-300"
                  />
                  Email notifications for new leads
                </label>

                <label className="flex items-center gap-3 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 rounded border-slate-300"
                  />
                  Weekly project summary
                </label>
              </div>

              <button
                type="button"
                className="mt-8 rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white hover:bg-slate-800"
              >
                Save settings
              </button>
            </section>
          )}
        </section>
      </div>
    </main>
  );
}
