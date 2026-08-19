import React from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ loginAction, message }) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-sky-50 to-cyan-50 flex items-center justify-center px-4 py-8 sm:px-6 lg:px-8">

      {/* Main Container */}
      <div className="w-full max-w-5xl overflow-hidden rounded-[28px] bg-white shadow-[0_25px_70px_-20px_rgba(15,23,42,0.25)] ring-1 ring-slate-200/80 lg:grid lg:grid-cols-2">

        {/* LEFT PANEL */}
        <div className="relative hidden min-h-[680px] overflow-hidden bg-gradient-to-br from-[#064e6b] via-[#075985] to-[#0e7490] lg:block">

          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-cyan-300/10" />
          <div className="absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-blue-300/10" />
          <div className="absolute right-10 top-24 h-32 w-32 rounded-full border border-white/10" />
          <div className="absolute bottom-20 left-16 h-20 w-20 rounded-full border border-white/10" />

          {/* Scan lines */}
          <div className="absolute inset-0 opacity-[0.035]">
            <div className="h-full w-full bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:45px_45px]" />
          </div>

          {/* Content */}
          <div className="relative z-10 flex min-h-[680px] flex-col p-10 xl:p-12">

            {/* Logo */}
            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20 backdrop-blur-md">
                <svg
                  className="h-6 w-6 text-cyan-100"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 3v2m6-2v2M4 8h16M5 5h14a1 1 0 011 1v13a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8 12h8M8 16h5"
                  />
                </svg>
              </div>

              <div>
                <p className="text-base font-bold tracking-wide text-white">
                  ScanCare
                </p>

                <p className="text-xs text-cyan-100/70">
                  Medical Imaging Platform
                </p>
              </div>

            </div>

            {/* Center Content */}
            <div className="flex flex-1 flex-col justify-center">

              <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3.5 py-2 text-xs font-medium text-cyan-50 backdrop-blur-md">

                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>

                Secure Medical Platform
              </div>

              <h2 className="max-w-md text-4xl font-bold leading-[1.12] tracking-tight text-white xl:text-[46px]">
                Smarter Imaging.
                <span className="block text-cyan-300">
                  Better Healthcare.
                </span>
              </h2>

              <p className="mt-5 max-w-md text-sm leading-6 text-cyan-50/75 xl:text-base xl:leading-7">
                A secure workspace for radiologists to review medical
                images, manage studies, and collaborate with healthcare
                professionals.
              </p>

              {/* Scan Card */}
              <div className="mt-8 flex items-center gap-4">

                <div className="relative flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-slate-950/30 shadow-inner">

                  <div className="absolute h-[82px] w-[82px] rounded-full border border-cyan-300/25" />
                  <div className="absolute h-[62px] w-[62px] rounded-full border border-cyan-200/20" />
                  <div className="absolute h-9 w-9 rounded-full bg-cyan-300/10 blur-md" />

                  <div className="absolute h-full w-px bg-cyan-200/10" />
                  <div className="absolute h-px w-full bg-cyan-200/10" />

                  <div className="relative flex h-8 w-8 items-center justify-center rounded-full border border-cyan-300/30 text-[9px] font-semibold text-cyan-200">
                    CT
                  </div>

                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    Intelligent Imaging
                  </p>

                  <p className="mt-1 text-xs leading-5 text-cyan-100/60">
                    Secure <span className="mx-1">•</span>
                    Fast <span className="mx-1">•</span>
                    Reliable
                  </p>
                </div>

              </div>

              {/* Feature row */}
              <div className="mt-8 flex gap-6">

                <div>
                  <p className="text-xl font-bold text-white">24/7</p>
                  <p className="mt-1 text-[11px] text-cyan-100/60">
                    Access
                  </p>
                </div>

                <div className="h-9 w-px bg-white/10" />

                <div>
                  <p className="text-xl font-bold text-white">Secure</p>
                  <p className="mt-1 text-[11px] text-cyan-100/60">
                    Platform
                  </p>
                </div>

                <div className="h-9 w-px bg-white/10" />

                <div>
                  <p className="text-xl font-bold text-white">Smart</p>
                  <p className="mt-1 text-[11px] text-cyan-100/60">
                    Workflow
                  </p>
                </div>

              </div>

            </div>

            {/* Footer */}
            <div className="flex items-center gap-2 text-[11px] text-cyan-100/50">

              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3l7.5 3v5.25c0 4.66-3.15 8.73-7.5 9.75-4.35-1.02-7.5-5.09-7.5-9.75V6L12 3z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12l2 2 4-4"
                />
              </svg>

              Secure healthcare access

            </div>

          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="flex min-h-[680px] items-center justify-center bg-white px-6 py-10 sm:px-10 lg:px-12">

          <div className="w-full max-w-[390px]">

            {/* Mobile Logo */}
            <div className="mb-7 flex justify-center lg:hidden">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg shadow-cyan-200/60">

                <svg
                  className="h-7 w-7 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 3v2m6-2v2M4 8h16M5 5h14a1 1 0 011 1v13a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8 12h8M8 16h5"
                  />
                </svg>

              </div>

            </div>

            {/* Heading */}
            <div className="mb-7">

              <p className="mb-2 text-xs font-bold tracking-[0.18em] text-cyan-600">
                WELCOME BACK
              </p>

              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                Diagnosis Login
              </h1>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Sign in to access your radiology workspace.
              </p>

            </div>

            {/* Form */}
            <form
              action={loginAction}
              id="login-form"
              className="space-y-5"
            >

              {/* Email */}
              <div>

                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Email address
                </label>

                <div className="group relative">

                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400 transition-colors group-focus-within:text-cyan-600">

                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0l-7.5-4.615a2.25 2.25 0 01-1.07-1.916V6.75"
                      />
                    </svg>

                  </div>

                  <input
                    type="email"
                    name="email"
                    id="email"
                    placeholder="radiologist@example.com"
                    autoComplete="email"
                    required
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-100"
                  />

                </div>

              </div>

              {/* Password */}
              <div>

                <div className="mb-2 flex items-center justify-between">

                  <label
                    htmlFor="password"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Password
                  </label>

                  <button
                    type="button"
                    onClick={() => navigate("/forgot-password")}
                    className="text-xs font-semibold text-cyan-600 transition-colors hover:text-cyan-700"
                  >
                    Forgot password?
                  </button>

                </div>

                <div className="group relative">

                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400 transition-colors group-focus-within:text-cyan-600">

                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M16.5 10.5V7.125a4.125 4.125 0 00-8.25 0V10.5m-2.25 0h12.75A1.875 1.875 0 0120.625 12.375v6.75A1.875 1.875 0 0118.75 21H5.25a1.875 1.875 0 01-1.875-1.875v-6.75A1.875 1.875 0 015.25 10.5z"
                      />
                    </svg>

                  </div>

                  <input
                    type="password"
                    name="password"
                    id="password"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-100"
                  />

                </div>

              </div>

              {/* Remember */}
              <div className="flex items-center justify-between">

                <label
                  htmlFor="remember"
                  className="flex cursor-pointer items-center gap-2 text-sm text-slate-500"
                >

                  <input
                    type="checkbox"
                    name="remember"
                    id="remember"
                    className="h-4 w-4 rounded border-slate-300 text-cyan-600 focus:ring-2 focus:ring-cyan-500 focus:ring-offset-0"
                  />

                  Remember me

                </label>

                <span className="text-[11px] text-slate-400">
                  Secure login
                </span>

              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-sm font-bold text-white shadow-lg shadow-cyan-200/60 transition-all duration-200 hover:-translate-y-0.5 hover:from-cyan-600 hover:to-blue-700 hover:shadow-xl hover:shadow-cyan-200/70 focus:outline-none focus:ring-4 focus:ring-cyan-100 active:translate-y-0"
              >

                Sign In

                <svg
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>

              </button>

              {/* Error */}
              {!!message && (
                <div className="flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">

                  <svg
                    className="mt-0.5 h-5 w-5 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <circle cx="12" cy="12" r="9" />

                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 8v4m0 4h.01"
                    />
                  </svg>

                  <p className="font-medium">
                    {message}
                  </p>

                </div>
              )}

            </form>

            {/* Divider */}
            <div className="my-6 flex items-center gap-3">

              <div className="h-px flex-1 bg-slate-200" />

              <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                New here?
              </span>

              <div className="h-px flex-1 bg-slate-200" />

            </div>

            {/* Signup */}
            <div className="text-center">

              <p className="text-sm text-slate-500">
                Don't have a radiologist account?
              </p>

              <button
                type="button"
                onClick={() => navigate("/signup")}
                className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-cyan-600 transition-colors hover:text-cyan-700"
              >
                Create an account

                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>

              </button>

            </div>

            {/* Security */}
            <div className="mt-7 flex items-center justify-center gap-2 text-[11px] text-slate-400">

              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50">

                <svg
                  className="h-3.5 w-3.5 text-emerald-500"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3l7.5 3v5.25c0 4.66-3.15 8.73-7.5 9.75-4.35-1.02-7.5-5.09-7.5-9.75V6L12 3z"
                  />

                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12l2 2 4-4"
                  />
                </svg>

              </div>

              Your connection is secure and encrypted

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}