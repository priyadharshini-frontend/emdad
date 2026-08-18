import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      name,
      email,
      phone,
      message,
    } = body;

    // Validation
    if (!name || !email || !message) {
      return Response.json(
        {
          error: "Name, email and message are required",
        },
        {
          status: 400,
        }
      );
    }

    // Send email
    const { data, error } = await resend.emails.send({
      from: "Website Contact <onboarding@resend.dev>",
      to: [process.env.CONTACT_EMAIL!],
      subject: `New enquiry from ${name}`,
      html: `
        <h2>New Website Enquiry</h2>

        <p><strong>Name:</strong> ${name}</p>

        <p><strong>Email:</strong> ${email}</p>

        <p><strong>Phone:</strong> ${phone || "Not provided"}</p>

        <p><strong>Message:</strong></p>

        <p>${message}</p>
      `,
    });

    if (error) {
      console.error("Resend error:", error);

      return Response.json(
        {
          error: error instanceof Error ? error.message : String(error),
        },
        {
          status: 500,
        }
      );
    }

    return Response.json(
      {
        success: true,
        data,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error("Contact API error:", error);

    return Response.json(
      {
              error: error instanceof Error ? error.message : String(error),

      },
      {
        status: 500,
      }
    );
  }
}