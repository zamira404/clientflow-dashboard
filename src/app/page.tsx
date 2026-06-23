"use client";

import { type FormEvent, useEffect, useState } from "react";

import { ClientForm } from "../components/ClientForm";
import { EditClientForm } from "../components/EditClientForm";
import { NavigationButton } from "../components/NavigationButton";
import {
  CALENDAR_STORAGE_KEY,
  CLIENTS_STORAGE_KEY,
  PROFILE_STORAGE_KEY,
  THEME_STORAGE_KEY,
  calendarDays,
  clients,
  emptyClient,
  initialCalendarData,
  profile,
  viewCopy,
} from "../data/mockData";
import type {
  ActiveView,
  CalendarData,
  CalendarEntry,
  Client,
  Profile,
  Theme,
} from "../types/crm";
import { getClientKey, isClient } from "../utils/client";
import { currencyFormatter, parseCurrencyValue } from "../utils/currency";
import { isProfile } from "../utils/profile";
import { CalendarView } from "../views/CalendarView";
import { ClientsView } from "../views/ClientsView";
import { DashboardView } from "../views/DashboardView";
import { ProfileView } from "../views/ProfileView";
import { SettingsView } from "../views/SettingsView";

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
  const [profileData, setProfileData] = useState<Profile>(profile);
  const [theme, setTheme] = useState<Theme>("light");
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

        const savedProfile = window.localStorage.getItem(PROFILE_STORAGE_KEY);

        if (savedProfile) {
          const parsedProfile: unknown = JSON.parse(savedProfile);

          if (isProfile(parsedProfile)) {
            setProfileData(parsedProfile);
          }
        }

        const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);

        if (savedTheme === "light" || savedTheme === "dark") {
          setTheme(savedTheme);
        }
      } catch {
        window.localStorage.removeItem(CLIENTS_STORAGE_KEY);
        window.localStorage.removeItem(CALENDAR_STORAGE_KEY);
        window.localStorage.removeItem(PROFILE_STORAGE_KEY);
        window.localStorage.removeItem(THEME_STORAGE_KEY);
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

  useEffect(() => {
    if (!storageLoaded || typeof window === "undefined") {
      return;
    }

    window.localStorage.setItem(
      PROFILE_STORAGE_KEY,
      JSON.stringify(profileData),
    );
  }, [profileData, storageLoaded]);

  useEffect(() => {
    if (!storageLoaded || typeof window === "undefined") {
      return;
    }

    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [storageLoaded, theme]);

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
    <main
      data-theme={theme}
      style={{ colorScheme: theme }}
      className={
        theme === "dark"
          ? "min-h-screen bg-slate-950 text-slate-100"
          : "min-h-screen bg-slate-100 text-slate-950"
      }
    >
      <div className="flex min-h-screen">
        <aside
          className={`sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r p-6 lg:flex ${
            theme === "dark"
              ? "border-slate-800 bg-slate-900"
              : "border-slate-200 bg-white"
          }`}
        >
          <h1
            className={`text-2xl font-bold ${
              theme === "dark" ? "text-slate-100" : "text-slate-950"
            }`}
          >
            ClientFlow
          </h1>
          <p className="mt-2 text-sm text-slate-400">CRM Dashboard</p>

          <nav className="mt-10 space-y-2 text-sm">
            <NavigationButton
              label="Dashboard"
              isActive={activeView === "dashboard"}
              onClick={() => changeView("dashboard")}
              theme={theme}
            />
            <NavigationButton
              label="Calendar"
              isActive={activeView === "calendar"}
              onClick={() => changeView("calendar")}
              theme={theme}
            />
            <NavigationButton
              label="Clients"
              isActive={activeView === "clients"}
              onClick={() => changeView("clients")}
              theme={theme}
            />
            <NavigationButton
              label="Profile"
              isActive={activeView === "profile"}
              onClick={() => changeView("profile")}
              theme={theme}
            />
            <NavigationButton
              label="Settings"
              isActive={activeView === "settings"}
              onClick={() => changeView("settings")}
              theme={theme}
            />
          </nav>

        </aside>

        <section className="min-w-0 flex-1 px-4 py-5 sm:px-6 sm:py-8 lg:px-10">
          <div className="lg:hidden">
            <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
                  aria-label={
                    mobileMenuOpen ? "Close navigation" : "Open navigation"
                  }
                  aria-expanded={mobileMenuOpen}
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border shadow-sm ${
                    theme === "dark"
                      ? "border-slate-800 bg-slate-900 text-slate-100 hover:bg-slate-800"
                      : "border-slate-200 bg-white text-slate-950 hover:bg-slate-50"
                  }`}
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
                <span
                  className={`text-xl font-bold ${
                    theme === "dark" ? "text-slate-100" : "text-slate-950"
                  }`}
                >
                  ClientFlow
                </span>
            </div>

            {mobileMenuOpen && (
              <nav
                className={`mt-4 space-y-2 rounded-2xl border p-3 text-sm shadow-sm ${
                  theme === "dark"
                    ? "border-slate-800 bg-slate-900"
                    : "border-slate-200 bg-white"
                }`}
              >
                <NavigationButton
                  label="Dashboard"
                  isActive={activeView === "dashboard"}
                  onClick={() => changeView("dashboard")}
                  theme={theme}
                />
                <NavigationButton
                  label="Calendar"
                  isActive={activeView === "calendar"}
                  onClick={() => changeView("calendar")}
                  theme={theme}
                />
                <NavigationButton
                  label="Clients"
                  isActive={activeView === "clients"}
                  onClick={() => changeView("clients")}
                  theme={theme}
                />
                <NavigationButton
                  label="Profile"
                  isActive={activeView === "profile"}
                  onClick={() => changeView("profile")}
                  theme={theme}
                />
                <NavigationButton
                  label="Settings"
                  isActive={activeView === "settings"}
                  onClick={() => changeView("settings")}
                  theme={theme}
                />
              </nav>
            )}
          </div>

          <header className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-end lg:mt-0">
            <div>
              <p
                className={`text-sm ${
                  theme === "dark" ? "text-slate-400" : "text-slate-500"
                }`}
              >
                {currentView.eyebrow}
              </p>
              <h2
                className={`mt-2 text-3xl font-bold tracking-tight ${
                  theme === "dark" ? "text-slate-100" : "text-slate-950"
                }`}
              >
                {currentView.title}
              </h2>
              <p
                className={`mt-2 text-sm ${
                  theme === "dark" ? "text-slate-400" : "text-slate-500"
                }`}
              >
                {currentView.description}
              </p>
            </div>

            {(activeView === "dashboard" || activeView === "clients") && (
              <button
                type="button"
                onClick={toggleAddClientForm}
                aria-expanded={showAddClientForm}
                className={`rounded-full px-5 py-3 text-sm font-medium ${
                  theme === "dark"
                    ? "bg-white text-slate-950 hover:bg-slate-200"
                    : "bg-slate-950 text-white hover:bg-slate-800"
                }`}
              >
                {showAddClientForm ? "Close form" : "Add client"}
              </button>
            )}
          </header>

          {showAddClientForm &&
            (activeView === "dashboard" || activeView === "clients") && (
              <ClientForm
                client={newClient}
                error={formError}
                onSubmit={handleAddClient}
                onChange={updateNewClient}
                onCancel={toggleAddClientForm}
                theme={theme}
              />
            )}

          {editClient &&
            (activeView === "dashboard" || activeView === "clients") && (
              <EditClientForm
                client={editClient}
                error={editError}
                onSubmit={handleSaveEdit}
                onChange={updateEditClient}
                onCancel={cancelEditingClient}
                theme={theme}
              />
            )}

          {activeView === "dashboard" && (
            <DashboardView
              totalRevenue={totalRevenue}
              clientCount={clientList.length}
              activeProjects={activeProjects}
              newLeads={newLeads}
              completedProjects={completedProjects}
              selectedClient={selectedClient}
              onOpenCalendar={() => changeView("calendar")}
              onEditClient={startEditingClient}
              onDeleteClient={deleteClient}
              theme={theme}
            />
          )}

          {activeView === "calendar" && (
            <CalendarView
              calendarData={calendarData}
              savedDay={savedDay}
              onUpdateEntry={updateCalendarEntry}
              onSaveDay={setSavedDay}
              theme={theme}
            />
          )}

          {activeView === "clients" && (
            <ClientsView
              filteredClients={filteredClients}
              search={search}
              selectedClient={selectedClient}
              onSearchChange={setSearch}
              onSelectClient={setSelectedClient}
              onEditClient={startEditingClient}
              onDeleteClient={deleteClient}
              theme={theme}
            />
          )}

          {activeView === "profile" && (
            <ProfileView
              profile={profileData}
              totalRevenue={totalRevenue}
              clientCount={clientList.length}
              projectCount={activeProjects + completedProjects}
              onSaveProfile={setProfileData}
              theme={theme}
            />
          )}

          {activeView === "settings" && (
            <SettingsView theme={theme} onThemeChange={setTheme} />
          )}
        </section>
      </div>
    </main>
  );
}
