import { forgotPasswordRepository }
from "../repositories/forgotPassword.repositorie";

import { sendResetPasswordEmail }
from "../utils/sendResetPasswordEmail";

export const forgotPasswordService =
  async (email: string) => {

    if (!email) {

      return {
        success: false,
        status: 400,
        message: "Email is required",
      };
    }

    const response =
      await forgotPasswordRepository(email);

    if (!response) {

      return {
        success: true,
        status: 200,
        message:
          "If an account exists, a reset link has been sent.",
      };
    }

    const { user, resetToken } = response;

    const resetLink =
      `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;

    await sendResetPasswordEmail(
      user.email,
      resetLink
    );

    return {
      success: true,
      status: 200,
      message:
        "If an account exists, a reset link has been sent.",
    };
};