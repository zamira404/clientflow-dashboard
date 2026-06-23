import type {
  ActiveView,
  CalendarData,
  Client,
  ClientStatus,
  Profile,
} from "../types/crm";

export const clients: Client[] = [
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

export const emptyClient: Client = {
  name: "",
  project: "",
  status: "New lead",
  value: "",
  phone: "",
  email: "",
  notes: "",
};

export const calendarDays = [
  "Monday 12",
  "Tuesday 13",
  "Wednesday 14",
  "Thursday 15",
  "Friday 16",
  "Saturday 17",
  "Sunday 18",
];

export const initialCalendarData: CalendarData = Object.fromEntries(
  calendarDays.map((day) => [day, { time: "", notes: "" }]),
);

export const calendarEvents = [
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

export const revenueData = [
  { month: "Jan", revenue: 1200 },
  { month: "Feb", revenue: 1650 },
  { month: "Mar", revenue: 1420 },
  { month: "Apr", revenue: 2100 },
  { month: "May", revenue: 2450 },
  { month: "Jun", revenue: 2800 },
];

export const profile: Profile = {
  name: "Sara Onori",
  role: "Web Developer",
  email: "sara@email.com",
  phone: "+39 333 1234567",
  bio: "Front-end developer focused on modern dashboards, landing pages and CRM interfaces.",
};

export const viewCopy: Record<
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

export const statusStyles: Record<ClientStatus, string> = {
  Completed: "bg-emerald-100 text-emerald-700",
  "In progress": "bg-amber-100 text-amber-700",
  "New lead": "bg-blue-100 text-blue-700",
};

export const CLIENTS_STORAGE_KEY = "clientflow-client-list";
export const CALENDAR_STORAGE_KEY = "clientflow-calendar-data";
export const PROFILE_STORAGE_KEY = "clientflow-profile";
export const THEME_STORAGE_KEY = "clientflow-theme";
