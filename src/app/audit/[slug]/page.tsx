"use client";

import { useEffect, useState } from "react";

export default function AuditPage() {
  const [audit, setAudit] =
    useState<any>(null);

  useEffect(() => {
    const stored =
      localStorage.getItem(
        "latest-audit"
      );

    if (stored) {
      setAudit(JSON.parse(stored));
    }
  }, []);

  if (!audit) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        No audit found.
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-black px-6 py-12 text-white">
      {/* Hero */}

      <section className="mx-auto max-w-6xl rounded-3xl border border-white/10 bg-zinc-900 p-10">
        <p className="text-sm uppercase tracking-widest text-zinc-500">
          Potential Savings
        </p>

        <h1 className="mt-6 text-6xl font-bold">
          $
          {audit.monthlySavings.toFixed(
            0
          )}
          /mo
        </h1>

        <p className="mt-4 text-2xl text-zinc-300">
          $
          {audit.annualSavings.toFixed(
            0
          )}{" "}
          annual savings opportunity
        </p>

        {audit.monthlySavings >= 500 && (
          <div className="mt-8 rounded-2xl border border-green-500/30 bg-green-500/10 p-6">
            <h2 className="text-2xl font-semibold text-green-400">
              High Savings Opportunity
            </h2>

            <p className="mt-2 text-zinc-300">
              Credex can help optimize
              vendor contracts, API usage,
              and enterprise discounts.
            </p>

            <button className="mt-5 rounded-2xl bg-green-400 px-6 py-3 font-semibold text-black">
              Book Credex Consultation
            </button>
          </div>
        )}
      </section>

      {/* Recommendations */}

      <section className="mx-auto mt-10 max-w-6xl space-y-6">
        {audit.recommendations.length ===
        0 ? (
          <div className="rounded-3xl border border-white/10 bg-zinc-900 p-10">
            <h2 className="text-3xl font-bold">
              Your stack looks optimized
            </h2>

            <p className="mt-4 text-zinc-400">
              We couldn’t identify
              significant savings
              opportunities based on your
              current usage.
            </p>
          </div>
        ) : (
          audit.recommendations.map(
            (
              rec: any,
              index: number
            ) => (
              <div
                key={index}
                className="rounded-3xl border border-white/10 bg-zinc-900 p-8"
              >
                <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h2 className="text-3xl font-bold">
                      {rec.tool}
                    </h2>

                    <p className="mt-3 max-w-2xl text-zinc-400">
                      {rec.reason}
                    </p>
                  </div>

                  <div className="text-left md:text-right">
                    <p className="text-sm text-zinc-500">
                      Recommended Plan
                    </p>

                    <p className="text-2xl font-semibold">
                      {
                        rec.recommendedPlan
                      }
                    </p>
                  </div>
                </div>

                <div className="mt-8 grid gap-4 border-t border-white/10 pt-6 md:grid-cols-3">
                  <div>
                    <p className="text-sm text-zinc-500">
                      Current Spend
                    </p>

                    <p className="mt-1 text-2xl font-semibold">
                      $
                      {
                        rec.currentSpend
                      }
                      /mo
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-zinc-500">
                      Estimated Savings
                    </p>

                    <p className="mt-1 text-2xl font-semibold text-green-400">
                      $
                      {rec.savings}
                      /mo
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-zinc-500">
                      Annual Impact
                    </p>

                    <p className="mt-1 text-2xl font-semibold">
                      $
                      {rec.savings * 12}
                      /yr
                    </p>
                  </div>
                </div>
              </div>
            )
          )
        )}
      </section>

      {/* Lead Capture */}

      <section className="mx-auto mt-10 max-w-6xl rounded-3xl border border-white/10 bg-zinc-900 p-10">
        <h2 className="text-3xl font-bold">
          Get Your Full Audit Report
        </h2>

        <p className="mt-3 text-zinc-400">
          Receive a detailed optimization
          report and future savings alerts.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <input
            type="email"
            placeholder="Email address"
            className="rounded-2xl border border-white/10 bg-black p-4 outline-none"
          />

          <input
            type="text"
            placeholder="Company name"
            className="rounded-2xl border border-white/10 bg-black p-4 outline-none"
          />

          <input
            type="text"
            placeholder="Role"
            className="rounded-2xl border border-white/10 bg-black p-4 outline-none"
          />

          <input
            type="number"
            placeholder="Team size"
            className="rounded-2xl border border-white/10 bg-black p-4 outline-none"
          />
        </div>

        <button className="mt-8 rounded-2xl bg-white px-8 py-4 font-semibold text-black">
          Save My Audit
        </button>
      </section>
    </main>
  );
}