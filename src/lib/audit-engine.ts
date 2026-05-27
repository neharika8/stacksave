import { pricing } from "@/data/pricing";

export function generateAudit(
  tools: any[]
) {
  let monthlySavings = 0;

  const recommendations: any[] =
    [];

  tools.forEach((tool) => {
    if (!tool.enabled) return;

    const currentPrice =
      Number(tool.spend);

    const seats =
      Number(tool.seats);

    // CHATGPT

    if (
      tool.tool === "ChatGPT"
    ) {
      // TEAM TOO SMALL

      if (
        tool.plan === "Team" &&
        seats <= 2
      ) {
        const recommended =
          pricing.ChatGPT.Plus *
          seats;

        const savings =
          currentPrice -
          recommended;

        if (savings > 0) {
          monthlySavings +=
            savings;

          recommendations.push({
            tool:
              "ChatGPT",

            currentSpend:
              currentPrice,

            recommendedPlan:
              "ChatGPT Plus",

            savings,

            reason:
              "ChatGPT Team becomes inefficient for teams under 3 seats.",
          });
        }
      }

      // ENTERPRISE OVERKILL

      if (
        tool.plan ===
          "Enterprise" &&
        seats < 10
      ) {
        const recommended =
          pricing.ChatGPT.Team *
          seats;

        const savings =
          currentPrice -
          recommended;

        if (savings > 0) {
          monthlySavings +=
            savings;

          recommendations.push({
            tool:
              "ChatGPT",

            currentSpend:
              currentPrice,

            recommendedPlan:
              "ChatGPT Team",

            savings,

            reason:
              "Enterprise governance features appear underutilized for current headcount.",
          });
        }
      }
    }

    // CLAUDE

    if (
      tool.tool === "Claude"
    ) {
      if (
        tool.plan === "Team" &&
        seats <= 2
      ) {
        const recommended =
          pricing.Claude.Pro *
          seats;

        const savings =
          currentPrice -
          recommended;

        if (savings > 0) {
          monthlySavings +=
            savings;

          recommendations.push({
            tool: "Claude",

            currentSpend:
              currentPrice,

            recommendedPlan:
              "Claude Pro",

            savings,

            reason:
              "Claude Team collaboration features appear unnecessary for smaller teams.",
          });
        }
      }

      // ALTERNATIVE TOOL

      if (
        tool.plan === "Max"
      ) {
        const recommended =
          pricing.ChatGPT.Team *
          seats;

        const savings =
          currentPrice -
          recommended;

        if (savings > 0) {
          monthlySavings +=
            savings;

          recommendations.push({
            tool: "Claude",

            currentSpend:
              currentPrice,

            recommendedPlan:
              "ChatGPT Team",

            savings,

            reason:
              "Comparable writing/research capability available at lower blended seat cost.",
          });
        }
      }
    }

    // CURSOR

    if (
      tool.tool === "Cursor"
    ) {
      if (
        tool.plan ===
          "Business" &&
        seats <= 3
      ) {
        const recommended =
          pricing.Cursor.Pro *
          seats;

        const savings =
          currentPrice -
          recommended;

        if (savings > 0) {
          monthlySavings +=
            savings;

          recommendations.push({
            tool: "Cursor",

            currentSpend:
              currentPrice,

            recommendedPlan:
              "Cursor Pro",

            savings,

            reason:
              "Business plan administration features appear oversized for current engineering team size.",
          });
        }
      }
    }

    // GITHUB COPILOT

    if (
      tool.tool ===
      "GitHub Copilot"
    ) {
      if (
        tool.plan ===
          "Enterprise" &&
        seats < 5
      ) {
        const recommended =
          pricing[
            "GitHub Copilot"
          ].Business * seats;

        const savings =
          currentPrice -
          recommended;

        if (savings > 0) {
          monthlySavings +=
            savings;

          recommendations.push({
            tool:
              "GitHub Copilot",

            currentSpend:
              currentPrice,

            recommendedPlan:
              "Business",

            savings,

            reason:
              "Enterprise administration features appear underutilized.",
          });
        }
      }
    }

    // API CREDIT LOGIC

    if (
      tool.tool ===
        "OpenAI API" ||
      tool.tool ===
        "Anthropic API"
    ) {
      if (currentPrice > 100) {
        const savings =
          currentPrice * 0.2;

        monthlySavings +=
          savings;

        recommendations.push({
          tool: tool.tool,

          currentSpend:
            currentPrice,

          recommendedPlan:
            "Startup Credits",

          savings,

          reason:
            "Usage may qualify for startup or cloud platform AI credits reducing effective API spend.",
        });
      }
    }
  });

  return {
    monthlySavings:
      Math.round(
        monthlySavings
      ),

    annualSavings:
      Math.round(
        monthlySavings * 12
      ),

    recommendations,
  };
}