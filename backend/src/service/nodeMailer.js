import nodemailer from "nodemailer";

// Create transporter with Ethereal credentials
const transporter = nodemailer.createTransport({
  host: "smtp.ethereal.email",
  port: 587,
  secure: false,
  auth: {
    user: "maddiso53@ethereal.email",
    pass: "jn7jnAPss4f63QBp6D",
  },
});

// Function to send email
export const sendVerificationEmail = async (to, subject, html) => {
  console.log("Sending email to:", to);
  console.log("Email subject:", subject);
  console.log("Email HTML content:", html);
  const info = await transporter.sendMail({
    from: '"Auth System" <no-reply@yourapp.com>',
    to,
    subject,
    html,
  });
  console.log("Message sent:", info.messageId);
  console.log("Preview URL:", nodemailer.getTestMessageUrl(info));
  return info;
};
