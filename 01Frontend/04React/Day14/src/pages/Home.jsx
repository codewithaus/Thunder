
import { useEffect, useState } from "react";
import { Navigate } from "react-router";
import api from "../api.js";

export default function Home() {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    async function getProfile() {
      try {
        const response = await api.get("/user/profile");
        setUser(response.data);
        setStatus("logged-in");
      } catch (error) {
        if (error.response?.status === 401) {
          setStatus("logged-out");
        } else {
          setStatus("error");
        }
      }
    }

    getProfile();
  }, []);

  if (status === "loading") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="text-center">
          <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
          <p className="text-sm font-medium text-slate-600">
            Loading your account...
          </p>
        </div>
      </main>
    );
  }

  if (status === "logged-out") {
    return <Navigate to="/Signup" replace />;
  }

  if (status === "error") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
            !
          </div>
          <h1 className="text-xl font-semibold text-slate-900">
            Something went wrong
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            We couldn't load your account information. Please try again.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            Try again
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <nav className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-lg font-bold text-white">
              C
            </div>
            <span className="text-lg font-semibold tracking-tight text-slate-900">
              ChatApp
            </span>
          </div>

          <span className="rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
            Account active
          </span>
        </div>
      </nav>

      <section className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
        <div className="mb-10">
          <p className="text-sm font-medium text-blue-600">
            Dashboard
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Welcome back{user?.name ? `, ${user.name}` : ""}
          </h1>
          <p className="mt-3 text-base text-slate-500">
            Here's an overview of your account.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium text-slate-500">
                Account status
              </h2>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
                ✓
              </div>
            </div>
            <p className="mt-5 text-2xl font-semibold text-slate-900">
              Active
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Your account is authenticated and ready to use.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium text-slate-500">
                Profile information
              </h2>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <span className="text-lg font-semibold">U</span>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                  Name
                </p>
                <p className="mt-1 font-medium text-slate-900">
                  {user?.name || "Not available"}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                  Email
                </p>
                <p className="mt-1 break-all font-medium text-slate-900">
                  {user?.email || "Not available"}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-semibold text-slate-900">
            You're all set
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Your account is successfully connected. You can continue using
            ChatApp and explore its features.
          </p>
        </div>
      </section>
    </main>
  );
}