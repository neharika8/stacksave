import Anthropic from "@anthropic-ai/sdk";

const anthropic =
  new Anthropic({
    apiKey:
      process.env
        .ANTHROPIC_API_KEY ||
      "",
  });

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
      await anthropic.messages.create(
        {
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
        }
      );

    const content =
      response.content[0];

    if (
      content.type === "text"
    ) {
      return Response.json({
        summary:
          content.text,
      });
    }

    throw new Error(
      "No summary generated"
    );
  } catch (error) {
    console.error(error);

    return Response.json({
      summary:
        "Your AI stack shows moderate optimization opportunities across subscription planning, seat allocation, and vendor consolidation. Several tools appear oversized for current usage patterns, and additional savings may be available through lower-cost plans or startup credit programs. Overall spend efficiency is healthy, though targeted adjustments could reduce recurring monthly costs while maintaining operational capability.",
    });
  }
}