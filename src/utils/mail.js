import Mailgen from "mailgen";
import nodemailer from "nodemailer";

const sendEmail = async (options) => {
  const mailGenerator = new Mailgen({
    theme: "default",
    product: {
      name: "Task Manager",
      link: "https://task-manager-arghadeepbiswas.vercel.app/",
    },
  });

  // generate email content
  const emailTextual = mailGenerator.generatePlaintext(options.mailgenContent);
  const emailHtml = mailGenerator.generate(options.mailgenContent);

  // create reusable transporter
  const transporter = nodemailer.createTransport({
    host: process.env.MAILTRAP_SMTP_HOST,
    port: process.env.MAILTRAP_SMTP_PORT,
    auth: {
      user: process.env.MAILTRAP_SMTP_USER,
      pass: process.env.MAILTRAP_SMTP_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: '"Task Manager" <mail.taskmanager@example.com>',
      to: options.email,
      subject: options.subject,
      text: emailTextual,
      html: emailHtml,
    });
    console.log("✅ Email sent successfully");
  } catch (error) {
    console.error(
      "❌ Email service failed. Check your Mailtrap credentials in .env",
      error
    );
    throw error;
  }
};

export default sendEmail;

const emailVerificationMailgenContent = (username, verificationUrl) => {
  return {
    body: {
      name: username,
      intro:
        "Welcome to Project Camp! We're very excited to have you on board.",
      action: {
        instructions: "To get started with Project Camp, please click here:",
        button: {
          color: "#22BC66", // Optional action button color
          text: "Verify your email",
          link: verificationUrl,
        },
      },
      outro:
        "Need help, or have questions? Just reply to this email, we'd love to help.",
    },
  };
};

const forgotPasswordMailgenContent = (username, passwordResetUrl) => {
  return {
    body: {
      name: username,
      intro:
        "We got a request to reset your password. Click the button below to reset it.",
      action: {
        instructions:
          "To reset your password click on the following button or link",
        button: {
          color: "#22BC66", // Optional action button color
          text: "Rest your password",
          link: passwordResetUrl,
        },
      },
      outro:
        "Need help, or have questions? Just reply to this email, we'd love to help.",
    },
  };
};

export { emailVerificationMailgenContent, forgotPasswordMailgenContent, sendEmail };
