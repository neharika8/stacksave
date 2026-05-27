import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

export async function generateSummary(
  auditData: any
) {
  try {
    const prompt = `
You are an AI infrastructure cost consultant.

Write a concise professional summary
around 100 words.

Your summary should:
- explain where the user is overspending
- identify highest-impact optimizations
- explain efficiency opportunities
- mention estimated savings
- sound financially grounded
- avoid hype

Audit Data:
${JSON.stringify(auditData, null, 2)}
`;

    const response =
      await anthropic.messages.create({
        model:
          "claude-3-5-sonnet-20241022",

        max_tokens: 250,

        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      });

    const content = response.content[0];

    if (content.type === "text") {
      return content.text;
    }

    return fallbackSummary(auditData);
  } catch (error) {
    console.error(
      "Anthropic API Error:",
      error
    );

    return fallbackSummary(auditData);
  }
}

function fallbackSummary(data: any) {
  return `
Your AI stack shows opportunities for cost optimization through plan consolidation, seat optimization, and reducing overlapping subscriptions.

Based on the current configuration, the estimated savings potential is approximately $${data.totalMonthlySavings}/month or $${data.totalAnnualSavings}/year.

The strongest opportunities appear to come from aligning subscription tiers more closely with actual team usage.
`;
}