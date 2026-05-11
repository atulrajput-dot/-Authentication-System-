import bcrypt from "bcrypt";
import prisma from "../lib/prisma";
import { generateOTP } from "../utils/otp";
import { sendOtpEmail } from "../utils/email";

export const registerService = async (userData: any) => {


  const existingUser = await prisma.user.findUnique({
    where: { email: userData.email },
  });

  if (existingUser) {
    throw new Error("Email already exists");
  }


  const hashedPassword = await bcrypt.hash(userData.password, 10);


  const otp = generateOTP();


  const expiresAt = new Date(Date.now() + 10 * 60 * 1000);


  await prisma.pendingUser.create({
    data: {
      username: userData.username,
      email: userData.email,
      phone: userData.phone,
      password: hashedPassword,
      otp,
      expiresAt,
    },
  });


  await sendOtpEmail(userData.email, otp);

  return {
    message: "OTP sent successfully to email",
  };
};