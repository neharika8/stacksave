"use client";

import {
  useEffect,
  useState,
} from "react";

export default function AuditPage() {
  const [audit, setAudit] =
    useState<any>(null);

  const [summary, setSummary] =
    useState("");

  const [lead, setLead] =
    useState({
      email: "",

      company: "",

      role: "",

      teamSize: "",
    });

  useEffect(() => {
    const saved =
      localStorage.getItem(
        "latest-audit"
      );

    async function generateSummary(
      auditData: any
    ) {
      try {
        const response =
          await fetch(
            "/api/summary",
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body: JSON.stringify({
                audit: auditData,
              }),
            }
          );

        const data =
          await response.json();

        setSummary(
          data.summary
        );
      } catch (error) {
        setSummary(
          "Your AI stack shows opportunities to improve operational efficiency and reduce unnecessary spend."
        );
      }
    }

    if (saved) {
      const parsed =
        JSON.parse(saved);

      setAudit(parsed);

      generateSummary(
        parsed
      );
    }
  }, []);

  async function saveLead() {
    await fetch("/api/lead", {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify({
        ...lead,

        monthlySavings:
          audit.monthlySavings,

        annualSavings:
          audit.annualSavings,

        website: "",
      }),
    });

    alert("Audit saved!");
  }

  if (!audit) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        Loading audit...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-black px-6 py-16 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-[40px] border border-white/10 bg-zinc-900 p-10">
          <h1 className="text-6xl font-black">
            $
            {
              audit.monthlySavings
            }
            /mo
          </h1>

          <p className="mt-4 text-2xl text-zinc-400">
            $
            {
              audit.annualSavings
            }{" "}
            annual savings
          </p>
        </div>

        <div className="mt-10 rounded-3xl border border-white/10 bg-zinc-900 p-8">
          <h2 className="text-2xl font-bold">
            AI Generated Summary
          </h2>

          <p className="mt-4 text-zinc-300">
            {summary}
          </p>
        </div>

        <div className="mt-10 space-y-6">
          {audit.recommendations.map(
            (
              rec: any,
              index: number
            ) => (
              <div
                key={index}
                className="rounded-3xl border border-white/10 bg-zinc-900 p-8"
              >
                <h2 className="text-2xl font-bold">
                  {rec.tool}
                </h2>

                <p className="mt-3 text-zinc-400">
                  {rec.reason}
                </p>

                <div className="mt-5 flex gap-10">
                  <div>
                    <p className="text-zinc-500">
                      Current
                    </p>

                    <p className="text-2xl font-bold">
                      $
                      {
                        rec.currentSpend
                      }
                    </p>
                  </div>

                  <div>
                    <p className="text-zinc-500">
                      Recommended
                    </p>

                    <p className="text-2xl font-bold text-emerald-400">
                      {
                        rec.recommendedPlan
                      }
                    </p>
                  </div>

                  <div>
                    <p className="text-zinc-500">
                      Savings
                    </p>

                    <p className="text-3xl font-black text-emerald-400">
                      $
                      {rec.savings}
                    </p>
                  </div>
                </div>
              </div>
            )
          )}
        </div>

        <div className="mt-16 rounded-3xl border border-white/10 bg-zinc-900 p-10">
          <h2 className="text-4xl font-bold">
            Save Your Audit
          </h2>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <input
              placeholder="Email"
              value={lead.email}
              onChange={(e) =>
                setLead({
                  ...lead,
                  email:
                    e.target.value,
                })
              }
              className="rounded-2xl border border-white/10 bg-black p-4"
            />

            <input
              placeholder="Company"
              value={lead.company}
              onChange={(e) =>
                setLead({
                  ...lead,
                  company:
                    e.target.value,
                })
              }
              className="rounded-2xl border border-white/10 bg-black p-4"
            />

            <input
              placeholder="Role"
              value={lead.role}
              onChange={(e) =>
                setLead({
                  ...lead,
                  role: e.target.value,
                })
              }
              className="rounded-2xl border border-white/10 bg-black p-4"
            />

            <input
              placeholder="Team Size"
              value={lead.teamSize}
              onChange={(e) =>
                setLead({
                  ...lead,
                  teamSize:
                    e.target.value,
                })
              }
              className="rounded-2xl border border-white/10 bg-black p-4"
            />
          </div>

          <button
            onClick={saveLead}
            className="mt-6 rounded-2xl bg-white px-8 py-4 font-semibold text-black"
          >
            Save My Audit
          </button>
        </div>
      </div>
    </main>
  );
}