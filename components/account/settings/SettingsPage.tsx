"use client";

import Container from "@/components/layout/Container";
import AccountSidebar from "@/components/Sidebar/AccountSidebar";

import ProfileCard from "./ProfileCard";
import PreferencesCard from "./PreferencesCard";
import DangerZone from "./DangerZone";

export default function SettingsPage() {
  return (
    <section className="bg-gray-50 py-10">
      <Container>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
          {/* Sidebar */}
          <AccountSidebar />

          {/* Main Content */}
          <div className="min-w-0">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                Account Settings
              </h1>

              <p className="mt-2 text-gray-500">
                Manage your profile, security and account preferences.
              </p>
            </div>

            {/* Profile + Avatar + Security */}
            <ProfileCard />

            {/* Preferences + Notifications */}
            <div className="mt-6">
              <PreferencesCard />
            </div>

            {/* Danger Zone */}
            <div className="mt-6">
              <DangerZone />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}