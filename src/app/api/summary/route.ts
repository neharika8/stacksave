import { NextResponse } from "next/server";

export async function POST(
  req: Request
) {
  try {
    const body =
      await req.json();

    const audit = body.audit;

    const prompt = `
You are an AI infrastructure cost consultant.

Generate a concise professional audit summary in approximately 100 words.

Focus on:
- overspending risks
- optimization opportunities
- vendor consolidation
- API credit opportunities
- realistic savings potential

Audit Data:
${JSON.stringify(audit)}
`;

    const response =
      await fetch(
        "https://api.anthropic.com/v1/messages",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",

            "x-api-key":
              process.env
                .ANTHROPIC_API_KEY || "",

            "anthropic-version":
              "2023-06-01",
          },

          body: JSON.stringify({
            model:
              "claude-3-5-sonnet-20241022",

            max_tokens: 200,

            messages: [
              {
                role: "user",

                content:
                  prompt,
              },
            ],
          }),
        }
      );

    const data =
      await response.json();

    return NextResponse.json({
      summary:
        data?.content?.[0]
          ?.text ||
        "Your AI stack shows optimization opportunities.",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json({
      summary:
        "Your AI stack shows moderate optimization opportunities across subscription planning, seat allocation, and vendor consolidation.",
    });
  }
}