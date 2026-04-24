import nodemailer from "nodemailer";

export async function POST(request) {
  const { to, subject, message } = await request.json();

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject,
      html: `<p>${message}</p>`,
    });

    return Response.json({ success: true, message: "Correo enviado" });
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}