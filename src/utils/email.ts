import nodemailer from "nodemailer";

export const sendOtpEmail = async (
  email: string,
  otp: string
) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Auth System" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your OTP Verification Code",
      html: `
        <div style="font-family: Arial;">
          <h2>Email Verification</h2>
          <p>Your OTP code is:</p>
          <h1 style="color:blue">${otp}</h1>
          <p>This OTP will expire in 10 minutes.</p>
        </div>
      `,
    });

    return true;
  } catch (error) {
    console.error("Email send error:", error);
    throw new Error("Failed to send OTP email");
  }
};