import { calendarDays } from "../data/mockData";
import type { CalendarData, CalendarEntry, Theme } from "../types/crm";

export function CalendarView({
  calendarData,
  savedDay,
  onUpdateEntry,
  onSaveDay,
  theme,
}: {
  calendarData: CalendarData;
  savedDay: string | null;
  onUpdateEntry: (
    day: string,
    field: keyof CalendarEntry,
    value: string,
  ) => void;
  onSaveDay: (day: string) => void;
  theme: Theme;
}) {
  const darkThemeEnabled = theme === "dark";

  return (
    <section
      className={`mt-10 rounded-3xl border p-6 shadow-sm ${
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
            Weekly calendar
          </h3>
          <p
            className={`mt-1 text-sm ${
              darkThemeEnabled ? "text-slate-400" : "text-slate-500"
            }`}
          >
            Add a time and notes for each day of the week.
          </p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            darkThemeEnabled
              ? "bg-blue-950 text-blue-300"
              : "bg-blue-50 text-blue-700"
          }`}
        >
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
                className={`min-h-[420px] rounded-2xl border p-4 ${
                  darkThemeEnabled
                    ? "border-slate-800 bg-slate-950"
                    : "border-slate-200 bg-slate-50"
                }`}
              >
                <div
                  className={`border-b pb-3 ${
                    darkThemeEnabled
                      ? "border-slate-800"
                      : "border-slate-200"
                  }`}
                >
                  <p
                    className={`text-sm font-semibold ${
                      darkThemeEnabled ? "text-slate-100" : "text-slate-900"
                    }`}
                  >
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
                      onUpdateEntry(day, "time", event.target.value)
                    }
                    aria-label={`Time for ${day}`}
                    className={`w-full rounded-xl border px-3 py-2 text-sm outline-none ${
                      darkThemeEnabled
                        ? "border-slate-800 bg-slate-900 text-slate-100 focus:border-slate-600"
                        : "border-slate-200 bg-white text-slate-900 focus:border-slate-400"
                    }`}
                  />

                  <textarea
                    rows={5}
                    value={entry.notes}
                    onChange={(event) =>
                      onUpdateEntry(day, "notes", event.target.value)
                    }
                    aria-label={`Notes for ${day}`}
                    placeholder="Notes..."
                    className={`w-full resize-none rounded-xl border px-3 py-2 text-sm outline-none ${
                      darkThemeEnabled
                        ? "border-slate-800 bg-slate-900 text-slate-100 placeholder:text-slate-500 focus:border-slate-600"
                        : "border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:border-slate-400"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => onSaveDay(day)}
                    className={`w-full rounded-xl px-4 py-2 text-sm font-medium ${
                      darkThemeEnabled
                        ? "bg-white text-slate-950 hover:bg-slate-200"
                        : "bg-slate-950 text-white hover:bg-slate-800"
                    }`}
                  >
                    Save
                  </button>

                  <p
                    aria-live="polite"
                    className={`min-h-5 text-center text-xs font-medium ${
                      darkThemeEnabled
                        ? "text-emerald-400"
                        : "text-emerald-600"
                    }`}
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
  );
}
