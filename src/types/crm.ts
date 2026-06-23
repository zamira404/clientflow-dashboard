export type ActiveView =
  | "dashboard"
  | "calendar"
  | "clients"
  | "profile"
  | "settings";

export type Theme = "light" | "dark";

export type ClientStatus = "Completed" | "In progress" | "New lead";

export type Client = {
  name: string;
  project: string;
  status: ClientStatus;
  value: string;
  phone: string;
  email: string;
  notes: string;
};

export type CalendarEntry = {
  time: string;
  notes: string;
};

export type CalendarData = Record<string, CalendarEntry>;

export type Profile = {
  name: string;
  role: string;
  email: string;
  phone: string;
  bio: string;
};
