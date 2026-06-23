import type { FormEventHandler } from "react";

import type { Client, ClientStatus, Theme } from "../types/crm";

type ClientChangeHandler = <K extends keyof Client>(
  field: K,
  value: Client[K],
) => void;

export function ClientForm({
  client,
  error,
  onSubmit,
  onChange,
  onCancel,
  theme,
}: {
  client: Client;
  error: string;
  onSubmit: FormEventHandler<HTMLFormElement>;
  onChange: ClientChangeHandler;
  onCancel: () => void;
  theme: Theme;
}) {
  const darkThemeEnabled = theme === "dark";
  const labelClassName = `text-sm font-medium ${
    darkThemeEnabled ? "text-slate-300" : "text-slate-700"
  }`;
  const inputClassName = `mt-2 block w-full rounded-xl border px-4 py-3 outline-none ${
    darkThemeEnabled
      ? "border-slate-800 bg-slate-950 text-slate-100 focus:border-slate-600"
      : "border-slate-200 bg-white text-slate-900 focus:border-slate-400"
  }`;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className={`mt-8 rounded-3xl border p-6 shadow-sm ${
        darkThemeEnabled
          ? "border-slate-800 bg-slate-900"
          : "border-slate-200 bg-white"
      }`}
    >
      <div>
        <h3
          className={`text-xl font-bold ${
            darkThemeEnabled ? "text-slate-100" : "text-slate-950"
          }`}
        >
          New client
        </h3>
        <p className="mt-1 text-sm text-slate-400">
          Add contact and project information.
        </p>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <label className={labelClassName}>
          Client name
          <input
            type="text"
            value={client.name}
            onChange={(event) => onChange("name", event.target.value)}
            className={inputClassName}
          />
        </label>

        <label className={labelClassName}>
          Project name
          <input
            type="text"
            value={client.project}
            onChange={(event) => onChange("project", event.target.value)}
            className={inputClassName}
          />
        </label>

        <label className={labelClassName}>
          Status
          <select
            value={client.status}
            onChange={(event) =>
              onChange("status", event.target.value as ClientStatus)
            }
            className={inputClassName}
          >
            <option value="New lead">New lead</option>
            <option value="In progress">In progress</option>
            <option value="Completed">Completed</option>
          </select>
        </label>

        <label className={labelClassName}>
          Value
          <input
            type="number"
            min="0"
            step="1"
            value={client.value}
            onChange={(event) => onChange("value", event.target.value)}
            placeholder="750"
            className={`${inputClassName} ${
              darkThemeEnabled
                ? "placeholder:text-slate-500"
                : "placeholder:text-slate-400"
            }`}
          />
        </label>

        <label className={labelClassName}>
          Phone
          <input
            type="tel"
            value={client.phone}
            onChange={(event) => onChange("phone", event.target.value)}
            className={inputClassName}
          />
        </label>

        <label className={labelClassName}>
          Email
          <input
            type="email"
            value={client.email}
            onChange={(event) => onChange("email", event.target.value)}
            className={inputClassName}
          />
        </label>

        <label className={`${labelClassName} md:col-span-2`}>
          Notes
          <textarea
            rows={4}
            value={client.notes}
            onChange={(event) => onChange("notes", event.target.value)}
            className={`${inputClassName} resize-none`}
          />
        </label>
      </div>

      {error && (
        <p
          role="alert"
          className={`mt-5 rounded-xl px-4 py-3 text-sm ${
            darkThemeEnabled
              ? "bg-red-950 text-red-300"
              : "bg-red-50 text-red-700"
          }`}
        >
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="submit"
          className={`rounded-full px-5 py-3 text-sm font-medium ${
            darkThemeEnabled
              ? "bg-white text-slate-950 hover:bg-slate-200"
              : "bg-slate-950 text-white hover:bg-slate-800"
          }`}
        >
          Save client
        </button>
        <button
          type="button"
          onClick={onCancel}
          className={`rounded-full border px-5 py-3 text-sm font-medium ${
            darkThemeEnabled
              ? "border-slate-700 text-slate-200 hover:bg-slate-800"
              : "border-slate-200 text-slate-700 hover:bg-slate-100"
          }`}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
