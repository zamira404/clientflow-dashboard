"use client";

import { type FormEvent, useState } from "react";

import type { Profile, Theme } from "../types/crm";
import { currencyFormatter } from "../utils/currency";

type ProfileViewProps = {
  profile: Profile;
  totalRevenue: number;
  clientCount: number;
  projectCount: number;
  onSaveProfile: (profile: Profile) => void;
  theme: Theme;
};

export function ProfileView({
  profile,
  totalRevenue,
  clientCount,
  projectCount,
  onSaveProfile,
  theme,
}: ProfileViewProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftProfile, setDraftProfile] = useState<Profile>({ ...profile });
  const [formError, setFormError] = useState("");

  const profileInitial = profile.name.trim().charAt(0).toUpperCase() || "?";
  const darkThemeEnabled = theme === "dark";
  const titleClassName = darkThemeEnabled
    ? "text-slate-100"
    : "text-slate-900";
  const secondaryClassName = darkThemeEnabled
    ? "text-slate-400"
    : "text-slate-500";
  const labelClassName = `text-sm font-medium ${
    darkThemeEnabled ? "text-slate-300" : "text-slate-700"
  }`;
  const inputClassName = `mt-2 block w-full rounded-xl border px-4 py-3 outline-none ${
    darkThemeEnabled
      ? "border-slate-800 bg-slate-950 text-slate-100 focus:border-slate-600"
      : "border-slate-200 bg-white text-slate-900 focus:border-slate-400"
  }`;

  function startEditing() {
    setDraftProfile({ ...profile });
    setFormError("");
    setIsEditing(true);
  }

  function cancelEditing() {
    setDraftProfile({ ...profile });
    setFormError("");
    setIsEditing(false);
  }

  function updateDraft<K extends keyof Profile>(
    field: K,
    value: Profile[K],
  ) {
    setDraftProfile((currentProfile) => ({
      ...currentProfile,
      [field]: value,
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const name = draftProfile.name.trim();
    const email = draftProfile.email.trim();

    if (!name || !email) {
      setFormError("Name and email are required.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setFormError("Enter a valid email address.");
      return;
    }

    const updatedProfile: Profile = {
      name,
      email,
      role: draftProfile.role.trim(),
      phone: draftProfile.phone.trim(),
      bio: draftProfile.bio.trim(),
    };

    onSaveProfile(updatedProfile);
    setDraftProfile(updatedProfile);
    setFormError("");
    setIsEditing(false);
  }

  return (
    <section
      className={`mt-10 rounded-3xl border p-8 shadow-sm ${
        darkThemeEnabled
          ? "border-slate-800 bg-slate-900"
          : "border-slate-200 bg-white"
      }`}
    >
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <div
            className={`flex h-24 w-24 shrink-0 items-center justify-center rounded-full text-3xl font-bold ${
              darkThemeEnabled
                ? "bg-slate-800 text-slate-100"
                : "bg-slate-200 text-slate-900"
            }`}
          >
            {profileInitial}
          </div>

          <div>
            <h3 className={`text-3xl font-bold ${titleClassName}`}>
              {profile.name}
            </h3>
            <p className={`mt-1 ${secondaryClassName}`}>{profile.role}</p>
          </div>
        </div>

        {!isEditing && (
          <button
            type="button"
            onClick={startEditing}
            className={`rounded-full px-5 py-3 text-sm font-medium ${
              darkThemeEnabled
                ? "bg-white text-slate-950 hover:bg-slate-200"
                : "bg-slate-950 text-white hover:bg-slate-800"
            }`}
          >
            Edit profile
          </button>
        )}
      </div>

      {isEditing ? (
        <form onSubmit={handleSubmit} noValidate className="mt-10">
          <div className="grid gap-6 md:grid-cols-2">
            <label className={labelClassName}>
              Name
              <input
                type="text"
                value={draftProfile.name}
                onChange={(event) => updateDraft("name", event.target.value)}
                className={inputClassName}
              />
            </label>

            <label className={labelClassName}>
              Role
              <input
                type="text"
                value={draftProfile.role}
                onChange={(event) => updateDraft("role", event.target.value)}
                className={inputClassName}
              />
            </label>

            <label className={labelClassName}>
              Email
              <input
                type="email"
                value={draftProfile.email}
                onChange={(event) => updateDraft("email", event.target.value)}
                className={inputClassName}
              />
            </label>

            <label className={labelClassName}>
              Phone
              <input
                type="tel"
                value={draftProfile.phone}
                onChange={(event) => updateDraft("phone", event.target.value)}
                className={inputClassName}
              />
            </label>

            <label className={`${labelClassName} md:col-span-2`}>
              Bio
              <textarea
                rows={4}
                value={draftProfile.bio}
                onChange={(event) => updateDraft("bio", event.target.value)}
                className={`${inputClassName} resize-none`}
              />
            </label>
          </div>

          {formError && (
            <p
              role="alert"
              className={`mt-5 rounded-xl px-4 py-3 text-sm ${
                darkThemeEnabled
                  ? "bg-red-950 text-red-300"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {formError}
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
              Save profile
            </button>
            <button
              type="button"
              onClick={cancelEditing}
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
      ) : (
        <div className="mt-10 space-y-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <p className={`text-sm ${secondaryClassName}`}>Email</p>
              <p className={`mt-1 break-all font-medium ${titleClassName}`}>
                {profile.email}
              </p>
            </div>

            <div>
              <p className={`text-sm ${secondaryClassName}`}>Phone</p>
              <p className={`mt-1 font-medium ${titleClassName}`}>
                {profile.phone}
              </p>
            </div>
          </div>

          <div>
            <p className={`text-sm ${secondaryClassName}`}>Bio</p>
            <p
              className={`mt-2 max-w-3xl leading-7 ${
                darkThemeEnabled ? "text-slate-300" : "text-slate-700"
              }`}
            >
              {profile.bio}
            </p>
          </div>
        </div>
      )}

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <div
          className={`rounded-2xl border p-5 ${
            darkThemeEnabled ? "border-slate-800" : "border-slate-200"
          }`}
        >
          <p className={`text-sm ${secondaryClassName}`}>Revenue</p>
          <p className={`mt-2 text-2xl font-bold ${titleClassName}`}>
            {currencyFormatter.format(totalRevenue)}
          </p>
        </div>

        <div
          className={`rounded-2xl border p-5 ${
            darkThemeEnabled ? "border-slate-800" : "border-slate-200"
          }`}
        >
          <p className={`text-sm ${secondaryClassName}`}>Clients</p>
          <p className={`mt-2 text-2xl font-bold ${titleClassName}`}>
            {clientCount}
          </p>
        </div>

        <div
          className={`rounded-2xl border p-5 ${
            darkThemeEnabled ? "border-slate-800" : "border-slate-200"
          }`}
        >
          <p className={`text-sm ${secondaryClassName}`}>Projects</p>
          <p className={`mt-2 text-2xl font-bold ${titleClassName}`}>
            {projectCount}
          </p>
        </div>
      </div>
    </section>
  );
}
