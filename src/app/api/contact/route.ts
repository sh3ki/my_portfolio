import { NextResponse } from "next/server";
// import sgMail from "@sendgrid/mail"; // SendGrid (commented out)
// import mailgun from "mailgun-js"; // Mailgun (commented out)
import { Resend } from "resend";

// Placeholders for credentials
// const SENDGRID_API_KEY = "SENDGRID_API_KEY";
// const MAILGUN_API_KEY = "MAILGUN_API_KEY";
// const MAILGUN_DOMAIN = "MAILGUN_DOMAIN";
const RESEND_API_KEY = "re_GkrASxt5_4aKTx497EJN59DUExeYBQSrx";
const TO_EMAIL = "shekaigarcia@gmail.com";

export async function POST(req: Request) {
  const { name, email, message } = await req.json();
  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing fields." }, { status: 400 });
  }

  // Resend
  try {
    const resend = new Resend(RESEND_API_KEY);
    await resend.emails.send({
      from: "portfolio@sh3ki.online",
      to: TO_EMAIL,
      subject: `Portfolio Contact Form Submission from ${name}`,
      replyTo: email,
      text:
        `You have received a new contact form submission from your portfolio website.\n\n` +
        `Name: ${name}\n` +
        `Email: ${email}\n` +
        `Message:\n${message}\n\n` +
        `---\n` +
        `To reply, simply respond to this email.\n` +
        `This message was sent via your portfolio contact form.`
    });
    return NextResponse.json({ success: true });
  } catch (err) {
    // fallback to SendGrid or Mailgun if needed
    // --- SendGrid Example ---
    // sgMail.setApiKey(SENDGRID_API_KEY);
    // const msg = {
    //   to: TO_EMAIL,
    //   from: "portfolio@yourdomain.com",
    //   subject: `Portfolio Contact Form Submission from ${name}`,
    //   text:
    //     `You have received a new contact form submission from your portfolio website.\n\n` +
    //     `Name: ${name}\n` +
    //     `Email: ${email}\n` +
    //     `Message:\n${message}\n\n` +
    //     `---\n` +
    //     `To reply, simply respond to this email.\n` +
    //     `This message was sent via your portfolio contact form.`,
    //   replyTo: email,
    // };
    // await sgMail.send(msg);

    // --- Mailgun Example ---
    // const mg = mailgun({ apiKey: MAILGUN_API_KEY, domain: MAILGUN_DOMAIN });
    // await mg.messages().send({
    //   from: "portfolio@yourdomain.com",
    //   to: TO_EMAIL,
    //   subject: `Portfolio Contact Form Submission from ${name}`,
    //   text:
    //     `You have received a new contact form submission from your portfolio website.\n\n` +
    //     `Name: ${name}\n` +
    //     `Email: ${email}\n` +
    //     `Message:\n${message}\n\n` +
    //     `---\n` +
    //     `To reply, simply respond to this email.\n` +
    //     `This message was sent via your portfolio contact form.`,
    //   "h:Reply-To": email,
    // });

    return NextResponse.json({ error: "Failed to send message." }, { status: 500 });
  }
}