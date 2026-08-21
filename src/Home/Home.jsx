import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();


  

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* ================= NAVBAR ================= */}
      <nav className="border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

          {/* Logo */}
          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500 shadow-lg shadow-cyan-500/20">
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3v18M3 12h18"
                />
                <circle cx="12" cy="12" r="8" />
              </svg>
            </div>

            <div>
              <h1 className="text-lg font-bold">
                ScanCare
              </h1>

              <p className="text-xs text-slate-400">
                Medical Imaging Platform
              </p>
            </div>

          </div>


          {/* Navigation */}
          <div className="hidden items-center gap-8 md:flex">

            <a
              href="#home"
              className="text-sm font-medium text-cyan-400"
            >
              Home
            </a>

            <a
              href="#services"
              className="text-sm text-slate-400 transition hover:text-white"
            >
              Services
            </a>

            <a
              href="#about"
              className="text-sm text-slate-400 transition hover:text-white"
            >
              About
            </a>

            <a
              href="#contact"
              className="text-sm text-slate-400 transition hover:text-white"
            >
              Contact
            </a>

          </div>


          {/* Login */}
          <button
            onClick={() => navigate("/Login")}
            className="rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-slate-900 transition hover:bg-cyan-400"
          >
            Login
          </button>

        </div>
      </nav>


      {/* ================= HERO ================= */}
      <section
        id="home"
        className="relative overflow-hidden"
      >

        {/* Background glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(6,182,212,0.18),transparent_35%)]" />


        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2 lg:py-32">


          {/* ================= LEFT CONTENT ================= */}
          <div>

            {/* Trusted badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2">

              <span className="relative flex h-2 w-2">

                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-60" />

                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />

              </span>

              <span className="text-xs font-semibold text-cyan-300">
                Trusted Medical Imaging Platform
              </span>

            </div>


            {/* Heading */}
            <h2 className="mt-6 max-w-3xl text-5xl font-bold leading-tight tracking-tight lg:text-6xl">

              Smarter Imaging.

              <span className="block text-cyan-400">
                Better Healthcare.
              </span>

            </h2>


            {/* Description */}
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-400 lg:text-lg">

              ScanCare connects radiologists, doctors and patients
              through a secure medical imaging platform designed
              to make diagnosis faster, simpler and more efficient.

            </p>


            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">

              <button
                onClick={() => navigate("/Login")}
                className="rounded-xl bg-cyan-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-cyan-500/20 transition hover:-translate-y-1 hover:bg-cyan-400"
              >
                Get Started →
              </button>


              <button
                onClick={() =>
                  document
                    .getElementById("services")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="rounded-xl border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
              >
                Explore Services
              </button>

            </div>


            {/* Stats */}
            <div className="mt-12 grid max-w-lg grid-cols-3 gap-6">

              <div>
                <p className="text-2xl font-bold text-white">
                  10K+
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Studies Managed
                </p>
              </div>


              <div>
                <p className="text-2xl font-bold text-white">
                  500+
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Medical Professionals
                </p>
              </div>


              <div>
                <p className="text-2xl font-bold text-white">
                  99.9%
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Platform Uptime
                </p>
              </div>

            </div>

          </div>


          {/* ================= RIGHT MEDICAL VISUALIZATION ================= */}
          <div className="relative">

            {/* Background glow */}
            <div className="absolute -inset-10 rounded-full bg-cyan-500/10 blur-3xl" />


            {/* Workspace Card */}
            <div className="relative rounded-[32px] border border-white/10 bg-white/[0.04] p-5 shadow-2xl backdrop-blur">


              {/* Workspace Header */}
              <div className="mb-5 flex items-center justify-between">

                <div>

                  <p className="text-xs text-slate-500">
                    IMAGING WORKSPACE
                  </p>

                  <p className="mt-1 text-sm font-bold">
                    Patient Study
                  </p>

                </div>


                <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                  Secure
                </span>

              </div>


              {/* ================= FAKE SCAN ================= */}
              <div className="relative h-[340px] overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-cyan-950">


                {/* Scanner rings */}
                <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/20" />

                <div className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/20" />

                <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/30" />


                {/* Center glow */}
                <div className="absolute left-1/2 top-1/2 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cyan-400/10 shadow-[0_0_80px_rgba(34,211,238,0.25)]">

                  <div className="h-20 w-20 rounded-full border-4 border-cyan-300/40" />

                </div>


                {/* ================= RED SCANNER ================= */}

                <div className="scanner-line absolute left-0 right-0 z-20">

                  {/* Red line */}
                  <div className="relative h-[2px] w-full bg-red-500 shadow-[0_0_8px_2px_rgba(239,68,68,0.8)]">

                    {/* Red beam glow */}
                    <div className="absolute -top-8 h-16 w-full bg-gradient-to-b from-transparent via-red-500/10 to-transparent" />

                    {/* Bright scanner point */}
                    <div className="absolute right-0 -top-[3px] h-2 w-2 rounded-full bg-red-300 shadow-[0_0_12px_4px_rgba(248,113,113,0.8)]" />

                  </div>

                </div>


                {/* Scan label */}
                <div className="absolute bottom-4 left-4 rounded-lg bg-black/40 px-3 py-2 text-[10px] font-medium text-cyan-300 backdrop-blur">

                  CT · CHEST · SC-10482

                </div>

              </div>


              {/* ================= BOTTOM INFO ================= */}
              <div className="mt-4 grid grid-cols-3 gap-3">


                <div className="rounded-xl bg-white/5 p-3">

                  <p className="text-[10px] text-slate-500">
                    MODALITY
                  </p>

                  <p className="mt-1 text-sm font-bold">
                    CT Scan
                  </p>

                </div>


                <div className="rounded-xl bg-white/5 p-3">

                  <p className="text-[10px] text-slate-500">
                    STATUS
                  </p>

                  <p className="mt-1 text-sm font-bold text-emerald-400">
                    Reviewed
                  </p>

                </div>


                <div className="rounded-xl bg-white/5 p-3">

                  <p className="text-[10px] text-slate-500">
                    REPORT
                  </p>

                  <p className="mt-1 text-sm font-bold">
                    Ready
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= SERVICES ================= */}
      <section
        id="services"
        className="border-t border-white/10 bg-slate-900 py-24"
      >

        <div className="mx-auto max-w-7xl px-6">

          <div className="max-w-2xl">

            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-400">
              Our Services
            </p>

            <h3 className="mt-3 text-3xl font-bold lg:text-4xl">
              Complete medical imaging workflow
            </h3>

            <p className="mt-4 text-slate-400">
              Manage imaging studies, reports and patient information
              from one secure platform.
            </p>

          </div>


          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">

            <ServiceCard
              number="01"
              title="MRI Imaging"
              text="Manage MRI studies and radiology workflows efficiently."
            />

            <ServiceCard
              number="02"
              title="CT Scanning"
              text="Organize CT studies and make reporting workflows faster."
            />

            <ServiceCard
              number="03"
              title="X-Ray"
              text="Access and manage X-Ray studies from one workspace."
            />

            <ServiceCard
              number="04"
              title="Reports"
              text="Create, review and securely manage medical reports."
            />

          </div>

        </div>

      </section>


      {/* ================= ABOUT ================= */}
      <section
        id="about"
        className="bg-slate-950 py-24"
      >

        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center">

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-400">
              Why ScanCare
            </p>

            <h3 className="mt-3 text-3xl font-bold lg:text-4xl">
              Built for modern healthcare teams
            </h3>

            <p className="mt-5 leading-7 text-slate-400">
              ScanCare provides a centralized environment where
              medical professionals can manage imaging studies,
              reports and patient information with a simple workflow.
            </p>

          </div>


          <div className="grid gap-4 sm:grid-cols-2">

            <Feature
              title="Secure"
              text="Role-based access keeps sensitive information protected."
            />

            <Feature
              title="Efficient"
              text="Reduce unnecessary steps in your imaging workflow."
            />

            <Feature
              title="Connected"
              text="Doctors, radiologists and patients stay connected."
            />

            <Feature
              title="Simple"
              text="Clean interfaces designed for everyday healthcare use."
            />

          </div>

        </div>

      </section>


      {/* ================= CTA ================= */}
      <section className="px-6 py-20">

        <div className="mx-auto max-w-7xl rounded-[32px] bg-gradient-to-r from-cyan-600 to-blue-600 px-8 py-14 text-center">

          <h3 className="text-3xl font-bold">
            Ready to get started?
          </h3>

          <p className="mx-auto mt-4 max-w-xl text-sm text-cyan-50/80">
            Access your ScanCare workspace and manage your
            medical imaging workflow from one place.
          </p>

          <button
            onClick={() => navigate("/login")}
            className="mt-7 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-cyan-700 transition hover:-translate-y-1"
          >
            Sign in to ScanCare
          </button>

        </div>

      </section>


      {/* ================= FOOTER ================= */}
      <footer
        id="contact"
        className="border-t border-white/10 bg-slate-950"
      >

        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">

          <div>

            <p className="font-bold">
              ScanCare
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Medical Imaging Platform
            </p>

          </div>


          <p className="text-xs text-slate-600">
            © 2026 ScanCare. All rights reserved.
          </p>

        </div>

      </footer>

    </div>
  );
}


/* ================= SERVICE CARD ================= */

function ServiceCard({ number, title, text }) {

  return (
    <div className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/30 hover:bg-cyan-400/[0.05]">

      <span className="text-xs font-bold text-cyan-400">
        {number}
      </span>

      <h4 className="mt-8 text-lg font-bold">
        {title}
      </h4>

      <p className="mt-3 text-sm leading-6 text-slate-500">
        {text}
      </p>

      <div className="mt-6 text-cyan-400 opacity-0 transition group-hover:opacity-100">
        Explore →
      </div>

    </div>
  );
}


/* ================= FEATURE ================= */

function Feature({ title, text }) {

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">

      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/10 text-sm font-bold text-cyan-400">
        ✓
      </div>

      <h4 className="mt-4 font-bold">
        {title}
      </h4>

      <p className="mt-2 text-sm leading-6 text-slate-500">
        {text}
      </p>

    </div>
  );
}