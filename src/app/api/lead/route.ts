import { supabase } from "@/lib/supabase";

import { Resend } from "resend";

const resend = new Resend(
  process.env.RESEND_API_KEY
);

export async function POST(
  req: Request
) {
  try {
    const body =
      await req.json();

    // Honeypot protection

    if (body.website) {
      return Response.json({
        success: true,
      });
    }

    // Save lead

    const { error } =
      await supabase
        .from("leads")
        .insert({
          email: body.email,

          company:
            body.company,

          role: body.role,

          team_size:
            Number(
              body.teamSize
            ),

          monthly_savings:
            body.monthlySavings,

          annual_savings:
            body.annualSavings,
        });

    if (error) {
      console.error(error);

      throw error;
    }

    // Send email

    await resend.emails.send({
      from:
        "onboarding@resend.dev",

      to: body.email,

      subject:
        "Your AI Stack Audit",

      html: `
        <h1>Your audit has been saved</h1>

        <p>Monthly savings opportunity: $${body.monthlySavings}</p>

        <p>Annual savings opportunity: $${body.annualSavings}</p>

        ${
          body.monthlySavings >
          500
            ? "<p>Credex will reach out regarding additional optimization opportunities.</p>"
            : ""
        }
      `,
    });

    return Response.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}