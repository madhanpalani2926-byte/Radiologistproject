import React from "react";
import { useNavigate } from "react-router-dom";

export default function Doctor() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#f5f8fc]">

      <header className="border-b bg-white px-8 py-5">
        <div className="flex items-center justify-between">

          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              ScanCare
            </h1>

            <p className="text-sm text-slate-500">
              Doctor Dashboard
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

      <main className="p-8">

        <div className="mb-8 rounded-3xl bg-gradient-to-r from-cyan-600 to-blue-600 p-8 text-white">

          <p className="text-sm text-cyan-100">
            Welcome back
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            Dr. Radiologist 👋
          </h2>

          <p className="mt-2 text-cyan-100">
            You have 8 studies waiting for review.
          </p>

        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          <DoctorCard title="Today's Studies" value="24" />
          <DoctorCard title="Pending Reports" value="08" />
          <DoctorCard title="Completed Reports" value="156" />
          <DoctorCard title="Critical Cases" value="03" />

        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">

          <Action
            title="Studies"
            description="Review medical images"
            onClick={() => navigate("/doctor/studies")}
          />

          <Action
            title="Patients"
            description="View patient information"
            onClick={() => navigate("/doctor/patients")}
          />

          <Action
            title="Reports"
            description="Create and manage reports"
            onClick={() => navigate("/doctor/reports")}
          />

        </div>

      </main>

    </div>
  );
}

function DoctorCard({ title, value }) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">

      <p className="text-sm text-slate-500">
        {title}
      </p>

      <h2 className="mt-3 text-3xl font-bold text-slate-900">
        {value}
      </h2>

    </div>
  );
}

function Action({ title, description, onClick }) {
  return (
    <button
      onClick={onClick}
      className="rounded-3xl border border-slate-200 bg-white p-6 text-left transition hover:border-cyan-300 hover:shadow-lg"
    >
      <h3 className="text-xl font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        {description}
      </p>

      <p className="mt-5 font-bold text-cyan-600">
        Open →
      </p>

    </button>
  );
}