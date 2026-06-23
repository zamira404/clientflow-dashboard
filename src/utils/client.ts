import type { Client, ClientStatus } from "../types/crm";

export function isClient(value: unknown): value is Client {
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

export function getClientKey(client: Client) {
  return `${client.email}::${client.name}::${client.project}`;
}
