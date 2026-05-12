import { verifyOtpRepository } from "../repositories/verifyOtp.repositorie";

interface VerifyOtpData {
  email: string;
  otp: string;
}

export const verifyOtpService = async (data: VerifyOtpData) => {

  const { email, otp } = data;

  if (!email || !otp) {
    return {
      success: false,
      status: 400,
      message: "Email and OTP are required",
    };
  }

  if (otp.length !== 6) {
    return {
      success: false,
      status: 400,
      message: "OTP must be 6 digits",
    };
  }

  return await verifyOtpRepository(data);
};