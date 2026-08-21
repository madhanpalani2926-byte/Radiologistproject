import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Superadmin() {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState("Dashboard");

  const menuItems = [
    { name: "Dashboard", icon: "▦" },
    { name: "Doctors", icon: "◉" },
    { name: "Patients", icon: "♙" },
    { name: "Reports", icon: "▤" },
    { name: "Analytics", icon: "◫" },
    { name: "Settings", icon: "⚙" },
  ];

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-[#f6f8fc] text-slate-800">

      {/* ================= SIDEBAR ================= */}
      <aside className="hidden w-72 flex-col bg-[#071d2b] text-white lg:flex">

        {/* Logo */}
        <div className="flex h-20 items-center gap-3 border-b border-white/10 px-7">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 shadow-lg shadow-cyan-500/20">
            <span className="text-xl font-bold">S</span>
          </div>

          <div>
            <h1 className="font-bold tracking-wide">
              ScanCare
            </h1>

            <p className="text-[10px] text-cyan-200/60">
              ADMIN CONSOLE
            </p>
          </div>

        </div>

        {/* Navigation */}
        <div className="flex-1 px-4 py-7">

          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
            Main Menu
          </p>

          <nav className="space-y-1">

            {menuItems.map((item) => (
              <button
                key={item.name}
                onClick={() => setActiveMenu(item.name)}
                className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  activeMenu === item.name
                    ? "bg-cyan-500 text-white shadow-lg shadow-cyan-900/20"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/5">
                  {item.icon}
                </span>

                {item.name}
              </button>
            ))}

          </nav>

        </div>

        {/* Admin profile */}
        <div className="border-t border-white/10 p-4">

          <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 text-sm font-bold">
              SA
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold">
                Super Admin
              </p>

              <p className="truncate text-[11px] text-slate-500">
                Administrator
              </p>
            </div>

          </div>

          <button
            onClick={logout}
            className="mt-3 w-full rounded-xl px-4 py-3 text-left text-sm font-semibold text-red-400 transition hover:bg-red-500/10"
          >
            ↪ &nbsp; Logout
          </button>

        </div>

      </aside>

      {/* ================= MAIN ================= */}
      <div className="flex min-w-0 flex-1 flex-col">

        {/* Header */}
        <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-5 lg:px-8">

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-cyan-600">
              Administration
            </p>

            <h2 className="text-xl font-bold text-slate-900">
              {activeMenu}
            </h2>
          </div>

          <div className="flex items-center gap-3">

            {/* Search */}
            <div className="hidden items-center rounded-xl bg-slate-100 px-4 py-2.5 md:flex">
              <span className="mr-2 text-slate-400">
                ⌕
              </span>

              <input
                placeholder="Search..."
                className="w-40 bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
            </div>

            {/* Notification */}
            <button className="relative rounded-xl border border-slate-200 p-3 hover:bg-slate-50">
              🔔

              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
            </button>

            {/* Profile */}
            <div className="hidden items-center gap-3 sm:flex">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 text-sm font-bold text-white">
                SA
              </div>

              <div>
                <p className="text-sm font-bold">
                  Super Admin
                </p>

                <p className="text-[11px] text-slate-400">
                  Administrator
                </p>
              </div>

            </div>

          </div>

        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-5 lg:p-8">

          {/* Welcome */}
          <section className="relative mb-7 overflow-hidden rounded-[28px] bg-gradient-to-r from-[#073b5c] via-[#075985] to-[#0891b2] p-7 text-white shadow-xl lg:p-9">

            <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full bg-white/5" />
            <div className="absolute -bottom-32 right-40 h-80 w-80 rounded-full bg-cyan-300/10" />

            <div className="relative z-10">

              <span className="inline-flex rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-semibold">
                ● System Operational
              </span>

              <h1 className="mt-5 text-3xl font-bold lg:text-4xl">
                Good morning, Super Admin 👋
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-cyan-50/75">
                Manage your medical imaging platform, doctors,
                patients and reporting activity from one place.
              </p>

            </div>

          </section>

          {/* Statistics */}
          <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

            <StatCard
              title="Total Doctors"
              value="48"
              change="+8.2%"
              color="cyan"
              icon="◉"
            />

            <StatCard
              title="Total Patients"
              value="1,248"
              change="+12.4%"
              color="blue"
              icon="♙"
            />

            <StatCard
              title="Total Reports"
              value="3,842"
              change="+18.7%"
              color="green"
              icon="▤"
            />

            <StatCard
              title="Pending Approval"
              value="12"
              change="Needs action"
              color="orange"
              icon="!"
            />

          </section>

          {/* Main grid */}
          <section className="mt-7 grid gap-7 xl:grid-cols-[1fr_360px]">

            {/* Doctors */}
            <div className="rounded-[26px] border border-slate-200 bg-white p-6 shadow-sm">

              <div className="mb-6 flex items-center justify-between">

                <div>
                  <h3 className="text-lg font-bold">
                    Recent Doctors
                  </h3>

                  <p className="mt-1 text-xs text-slate-400">
                    Recently registered doctors
                  </p>
                </div>

                <button className="text-sm font-bold text-cyan-600 hover:text-cyan-700">
                  View all →
                </button>

              </div>

              <div className="overflow-x-auto">

                <table className="w-full min-w-[600px]">

                  <thead>
                    <tr className="border-b border-slate-100 text-left text-[11px] uppercase tracking-wider text-slate-400">

                      <th className="pb-4">
                        Doctor
                      </th>

                      <th className="pb-4">
                        Department
                      </th>

                      <th className="pb-4">
                        Status
                      </th>

                      <th className="pb-4">
                        Joined
                      </th>

                    </tr>
                  </thead>

                  <tbody>

                    <DoctorRow
                      name="Dr. Arun Kumar"
                      department="Radiology"
                      status="Active"
                      joined="Today"
                      initials="AK"
                    />

                    <DoctorRow
                      name="Dr. Priya Sharma"
                      department="MRI Imaging"
                      status="Active"
                      joined="Yesterday"
                      initials="PS"
                    />

                    <DoctorRow
                      name="Dr. Ravi Kumar"
                      department="CT Imaging"
                      status="Pending"
                      joined="2 days ago"
                      initials="RK"
                    />

                    <DoctorRow
                      name="Dr. Meena Raj"
                      department="Radiology"
                      status="Active"
                      joined="4 days ago"
                      initials="MR"
                    />

                  </tbody>

                </table>

              </div>

            </div>

            {/* Activity */}
            <div className="rounded-[26px] border border-slate-200 bg-white p-6 shadow-sm">

              <h3 className="text-lg font-bold">
                Recent Activity
              </h3>

              <p className="mt-1 text-xs text-slate-400">
                Latest platform activity
              </p>

              <div className="mt-6 space-y-5">

                <Activity
                  color="cyan"
                  title="New doctor registered"
                  text="Dr. Arun Kumar joined the platform."
                  time="10 min ago"
                />

                <Activity
                  color="green"
                  title="Report completed"
                  text="CT Chest report was completed."
                  time="32 min ago"
                />

                <Activity
                  color="blue"
                  title="Patient registered"
                  text="New patient account created."
                  time="1 hour ago"
                />

                <Activity
                  color="orange"
                  title="Doctor approval"
                  text="3 doctors are waiting for approval."
                  time="2 hours ago"
                />

              </div>

            </div>

          </section>

          {/* Bottom cards */}
          <section className="mt-7 grid gap-5 md:grid-cols-3">

            <QuickCard
              icon="+"
              title="Add Doctor"
              description="Register a new doctor"
            />

            <QuickCard
              icon="♙"
              title="View Patients"
              description="Manage patient accounts"
            />

            <QuickCard
              icon="▤"
              title="View Reports"
              description="Review platform reports"
            />

          </section>

        </main>

      </div>

    </div>
  );
}


/* ================= STAT CARD ================= */

function StatCard({
  title,
  value,
  change,
  color,
  icon,
}) {
  const colors = {
    cyan: "bg-cyan-50 text-cyan-600",
    blue: "bg-blue-50 text-blue-600",
    green: "bg-emerald-50 text-emerald-600",
    orange: "bg-orange-50 text-orange-600",
  };

  return (
    <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

      <div className="flex items-start justify-between">

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl text-lg font-bold ${colors[color]}`}
        >
          {icon}
        </div>

        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-600">
          {change}
        </span>

      </div>

      <p className="mt-5 text-sm text-slate-400">
        {title}
      </p>

      <p className="mt-1 text-3xl font-bold text-slate-900">
        {value}
      </p>

    </div>
  );
}


/* ================= DOCTOR ROW ================= */

function DoctorRow({
  name,
  department,
  status,
  joined,
  initials,
}) {
  return (
    <tr className="border-b border-slate-100 last:border-0">

      <td className="py-4">

        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-100 to-blue-100 text-xs font-bold text-cyan-700">
            {initials}
          </div>

          <div>
            <p className="text-sm font-bold text-slate-800">
              {name}
            </p>

            <p className="text-[11px] text-slate-400">
              Radiologist
            </p>
          </div>

        </div>

      </td>

      <td className="py-4 text-xs font-medium text-slate-500">
        {department}
      </td>

      <td className="py-4">

        <span
          className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
            status === "Active"
              ? "bg-emerald-50 text-emerald-600"
              : "bg-orange-50 text-orange-600"
          }`}
        >
          {status}
        </span>

      </td>

      <td className="py-4 text-xs text-slate-400">
        {joined}
      </td>

    </tr>
  );
}


/* ================= ACTIVITY ================= */

function Activity({
  title,
  text,
  time,
  color,
}) {
  const colors = {
    cyan: "bg-cyan-500",
    green: "bg-emerald-500",
    blue: "bg-blue-500",
    orange: "bg-orange-500",
  };

  return (
    <div className="flex gap-3">

      <div
        className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${colors[color]}`}
      />

      <div>

        <p className="text-sm font-bold text-slate-800">
          {title}
        </p>

        <p className="mt-1 text-xs leading-5 text-slate-500">
          {text}
        </p>

        <p className="mt-1 text-[10px] text-slate-400">
          {time}
        </p>

      </div>

    </div>
  );
}


/* ================= QUICK CARD ================= */

function QuickCard({
  icon,
  title,
  description,
}) {
  return (
    <button className="group rounded-[24px] border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-cyan-200 hover:shadow-lg">

      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-lg font-bold text-slate-600 transition group-hover:bg-cyan-500 group-hover:text-white">
        {icon}
      </div>

      <h3 className="mt-4 text-sm font-bold text-slate-800">
        {title}
      </h3>

      <p className="mt-1 text-xs text-slate-400">
        {description}
      </p>

    </button>
  );
}