import prisma from "../lib/prisma";

interface VerifyOtpData {
  email: string;
  otp: string;
}

export const verifyOtpRepository = async ({
  email,
  otp,
}: VerifyOtpData) => {

  const pendingUser = await prisma.pendingUser.findFirst({
    where: {
      email,
      otp,
    },
  });

  if (!pendingUser) {
    return {
      success: false,
      status: 400,
      message: "Invalid or expired OTP",
    };
  }


  const existingUser = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (existingUser) {
    return {
      success: false,
      status: 409,
      message: "User already exists",
    };
  }


  await prisma.user.create({
    data: {
      phone: pendingUser.phone,
      email: pendingUser.email,
      username: pendingUser.username,
      password: pendingUser.password,
    },
  });

 
  await prisma.pendingUser.delete({
    where: {
      id: pendingUser.id,
    },
  });

  return {
    success: true,
    status: 200,
    message: "OTP verified successfully",
  };
};