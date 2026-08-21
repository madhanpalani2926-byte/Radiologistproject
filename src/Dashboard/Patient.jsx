import React from "react";
import { useNavigate } from "react-router-dom";

export default function Patient() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-50">

      <header className="border-b bg-white px-8 py-5">

        <div className="flex items-center justify-between">

          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              ScanCare
            </h1>

            <p className="text-sm text-slate-500">
              Patient Portal
            </p>
          </div>

          <button
            onClick={logout}
            className="rounded-xl bg-red-50 px-4 py-2 text-sm font-bold text-red-600"
          >
            Logout
          </button>

        </div>

      </header>

      <main className="mx-auto max-w-6xl p-8">

        <div className="rounded-3xl bg-gradient-to-r from-emerald-500 to-cyan-600 p-8 text-white">

          <p className="text-sm text-emerald-100">
            Welcome
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            John Doe 👋
          </h2>

          <p className="mt-2 text-emerald-50">
            Manage your medical imaging records and reports.
          </p>

        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">

          <PatientCard
            title="My Studies"
            value="12"
          />

          <PatientCard
            title="Reports"
            value="8"
          />

          <PatientCard
            title="Appointments"
            value="2"
          />

        </div>

        <div className="mt-8 rounded-3xl bg-white p-6 shadow-sm">

          <h3 className="text-xl font-bold">
            My Recent Reports
          </h3>

          <div className="mt-5 space-y-3">

            <div className="rounded-xl bg-slate-50 p-4">
              CT Chest — Completed
            </div>

            <div className="rounded-xl bg-slate-50 p-4">
              MRI Brain — Available
            </div>

            <div className="rounded-xl bg-slate-50 p-4">
              X-Ray Chest — Completed
            </div>

          </div>

        </div>

      </main>

    </div>
  );
}

function PatientCard({ title, value }) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">

      <p className="text-sm text-slate-500">
        {title}
      </p>

      <p className="mt-3 text-3xl font-bold text-slate-900">
        {value}
      </p>

    </div>
  );
}