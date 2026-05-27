"use client";

import {
  useEffect,
  useState,
} from "react";

import { useRouter } from "next/navigation";

const defaultTools = [
  {
    tool: "ChatGPT",
    enabled: false,
    plan: "Plus",
    spend: 20,
    seats: 1,
    plans: [
      "Plus",
      "Team",
      "Enterprise",
      "API direct",
    ],
  },

  {
    tool: "Claude",
    enabled: false,
    plan: "Pro",
    spend: 20,
    seats: 1,
    plans: [
      "Free",
      "Pro",
      "Max",
      "Team",
      "Enterprise",
      "API direct",
    ],
  },

  {
    tool: "Cursor",
    enabled: false,
    plan: "Pro",
    spend: 20,
    seats: 1,
    plans: [
      "Hobby",
      "Pro",
      "Business",
      "Enterprise",
    ],
  },

  {
    tool: "GitHub Copilot",
    enabled: false,
    plan: "Individual",
    spend: 10,
    seats: 1,
    plans: [
      "Individual",
      "Business",
      "Enterprise",
    ],
  },

  {
    tool: "Gemini",
    enabled: false,
    plan: "Pro",
    spend: 20,
    seats: 1,
    plans: [
      "Pro",
      "Ultra",
      "API",
    ],
  },

  {
    tool: "Anthropic API",
    enabled: false,
    plan: "API direct",
    spend: 50,
    seats: 1,
    plans: ["API direct"],
  },

  {
    tool: "OpenAI API",
    enabled: false,
    plan: "API direct",
    spend: 50,
    seats: 1,
    plans: ["API direct"],
  },

  {
    tool: "Windsurf",
    enabled: false,
    plan: "Pro",
    spend: 15,
    seats: 1,
    plans: [
      "Free",
      "Pro",
      "Teams",
    ],
  },
];

export default function SpendForm() {
  const router = useRouter();

  const [tools, setTools] =
    useState(defaultTools);

  useEffect(() => {
    const saved =
      localStorage.getItem(
        "tools"
      );

    if (saved) {
      setTools(
        JSON.parse(saved)
      );
    }
  }, []);

  function saveTools(
    updatedTools: any
  ) {
    setTools(updatedTools);

    localStorage.setItem(
      "tools",
      JSON.stringify(
        updatedTools
      )
    );
  }

  function updateTool(
    index: number,
    field: string,
    value: any
  ) {
    const updated: any = [
      ...tools,
    ];

    updated[index][field] =
      value;

    saveTools(updated);
  }

  function handleGenerateAudit() {
    let monthlySavings = 0;

    const recommendations: any[] =
      [];

    tools.forEach((tool: any) => {
      if (!tool.enabled)
        return;

      // CHATGPT

      if (
        tool.tool ===
          "ChatGPT" &&
        tool.plan === "Team" &&
        Number(tool.seats) <= 2
      ) {
        const expected =
          20 *
          Number(tool.seats);

        const savings =
          Number(tool.spend) -
          expected;

        if (savings > 0) {
          monthlySavings +=
            savings;

          recommendations.push(
            {
              tool:
                "ChatGPT",

              currentSpend:
                Number(
                  tool.spend
                ),

              recommendedPlan:
                "ChatGPT Plus",

              savings,

              reason:
                "Team plan appears oversized for a smaller team.",
            }
          );
        }
      }

      // CLAUDE

      if (
        tool.tool ===
          "Claude" &&
        tool.plan === "Team" &&
        Number(tool.seats) <= 2
      ) {
        const expected =
          20 *
          Number(tool.seats);

        const savings =
          Number(tool.spend) -
          expected;

        if (savings > 0) {
          monthlySavings +=
            savings;

          recommendations.push(
            {
              tool: "Claude",

              currentSpend:
                Number(
                  tool.spend
                ),

              recommendedPlan:
                "Claude Pro",

              savings,

              reason:
                "Claude Team collaboration features appear underutilized.",
            }
          );
        }
      }

      // CURSOR

      if (
        tool.tool ===
          "Cursor" &&
        tool.plan ===
          "Business" &&
        Number(tool.seats) <= 3
      ) {
        const expected =
          20 *
          Number(tool.seats);

        const savings =
          Number(tool.spend) -
          expected;

        if (savings > 0) {
          monthlySavings +=
            savings;

          recommendations.push(
            {
              tool: "Cursor",

              currentSpend:
                Number(
                  tool.spend
                ),

              recommendedPlan:
                "Cursor Pro",

              savings,

              reason:
                "Business plan appears oversized for current engineering headcount.",
            }
          );
        }
      }

      // GITHUB COPILOT

      if (
        tool.tool ===
          "GitHub Copilot" &&
        tool.plan ===
          "Enterprise" &&
        Number(tool.seats) < 5
      ) {
        const expected =
          19 *
          Number(tool.seats);

        const savings =
          Number(tool.spend) -
          expected;

        if (savings > 0) {
          monthlySavings +=
            savings;

          recommendations.push(
            {
              tool:
                "GitHub Copilot",

              currentSpend:
                Number(
                  tool.spend
                ),

              recommendedPlan:
                "Business",

              savings,

              reason:
                "Enterprise administration features appear underutilized.",
            }
          );
        }
      }
    });

    const audit = {
      monthlySavings,

      annualSavings:
        monthlySavings * 12,

      recommendations,
    };

    localStorage.setItem(
      "latest-audit",
      JSON.stringify(audit)
    );

    router.push("/audit");
  }

  return (
    <div className="mx-auto max-w-6xl rounded-3xl border border-white/10 bg-zinc-900/60 p-8 text-white">
      <h1 className="mb-10 text-5xl font-black">
        AI Stack Audit
      </h1>

      <div className="space-y-6">
        {tools.map(
          (
            tool: any,
            index: number
          ) => (
            <div
              key={tool.tool}
              className="rounded-3xl border border-white/10 bg-black p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">
                    {tool.tool}
                  </h2>

                  <p className="text-zinc-500">
                    AI subscription
                    analysis
                  </p>
                </div>

                <input
                  type="checkbox"
                  checked={
                    !!tool.enabled
                  }
                  onChange={(e) =>
                    updateTool(
                      index,
                      "enabled",
                      e.target.checked
                    )
                  }
                  className="h-5 w-5"
                />
              </div>

              {tool.enabled && (
                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  <div>
                    <label className="mb-2 block text-sm text-zinc-400">
                      Plan
                    </label>

                    <select
                      value={
                        tool.plan
                      }
                      onChange={(e) =>
                        updateTool(
                          index,
                          "plan",
                          e.target.value
                        )
                      }
                      className="w-full rounded-xl border border-white/10 bg-zinc-900 p-3"
                    >
                      {tool.plans.map(
                        (
                          plan: string
                        ) => (
                          <option
                            key={
                              plan
                            }
                            value={
                              plan
                            }
                          >
                            {plan}
                          </option>
                        )
                      )}
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm text-zinc-400">
                      Monthly Spend
                    </label>

                    <input
                      type="number"
                      value={
                        tool.spend
                      }
                      onChange={(e) =>
                        updateTool(
                          index,
                          "spend",
                          Number(
                            e.target.value
                          )
                        )
                      }
                      className="w-full rounded-xl border border-white/10 bg-zinc-900 p-3"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm text-zinc-400">
                      Seats
                    </label>

                    <input
                      type="number"
                      value={
                        tool.seats
                      }
                      onChange={(e) =>
                        updateTool(
                          index,
                          "seats",
                          Number(
                            e.target.value
                          )
                        )
                      }
                      className="w-full rounded-xl border border-white/10 bg-zinc-900 p-3"
                    />
                  </div>
                </div>
              )}
            </div>
          )
        )}
      </div>

      <button
        onClick={
          handleGenerateAudit
        }
        className="mt-10 w-full rounded-2xl bg-white py-5 text-lg font-bold text-black transition hover:scale-[1.01]"
      >
        Generate Audit
      </button>
    </div>
  );
}