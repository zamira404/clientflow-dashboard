import { ThemeToggle } from "../components/ThemeToggle";
import { profile } from "../data/mockData";
import type { Theme } from "../types/crm";

export function SettingsView({
  theme,
  onThemeChange,
}: {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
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
    <section
      className={`mt-10 rounded-3xl border p-8 shadow-sm ${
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
          Workspace preferences
        </h3>
        <p className="mt-1 text-sm text-slate-400">
          Update the basic settings for your ClientFlow workspace.
        </p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <label className={labelClassName}>
          Workspace name
          <input
            type="text"
            defaultValue="ClientFlow"
            className={inputClassName}
          />
        </label>

        <label className={labelClassName}>
          Contact email
          <input
            type="email"
            defaultValue={profile.email}
            className={inputClassName}
          />
        </label>
      </div>

      <div
        className={`mt-8 rounded-2xl border p-5 ${
          darkThemeEnabled ? "border-slate-800" : "border-slate-200"
        }`}
      >
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p
              className={`text-sm font-medium ${
                darkThemeEnabled ? "text-slate-100" : "text-slate-900"
              }`}
            >
              Appearance
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Apply the selected palette to the entire CRM.
            </p>
          </div>

          <ThemeToggle theme={theme} onThemeChange={onThemeChange} />
        </div>
      </div>

      <div
        className={`mt-8 space-y-4 rounded-2xl border p-5 ${
          darkThemeEnabled ? "border-slate-800" : "border-slate-200"
        }`}
      >
        <label className={`flex items-center gap-3 ${labelClassName}`}>
          <input
            type="checkbox"
            defaultChecked
            className={`h-4 w-4 rounded ${
              darkThemeEnabled ? "border-slate-700" : "border-slate-300"
            }`}
          />
          Email notifications for new leads
        </label>

        <label className={`flex items-center gap-3 ${labelClassName}`}>
          <input
            type="checkbox"
            defaultChecked
            className={`h-4 w-4 rounded ${
              darkThemeEnabled ? "border-slate-700" : "border-slate-300"
            }`}
          />
          Weekly project summary
        </label>
      </div>

      <button
        type="button"
        className={`mt-8 rounded-full px-5 py-3 text-sm font-medium ${
          darkThemeEnabled
            ? "bg-white text-slate-950 hover:bg-slate-200"
            : "bg-slate-950 text-white hover:bg-slate-800"
        }`}
      >
        Save settings
      </button>
    </section>
  );
}
