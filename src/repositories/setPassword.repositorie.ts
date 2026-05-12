import prisma from "../lib/prisma";

export const setPasswordRepository =
  async (
    password: string,
    token: string
  ) => {

    const resetToken =
      await prisma.passwordResetToken.findUnique({
        where: {
          token,
        },
      });

    if (!resetToken) {

      return {
        success: false,
        status: 400,
        message: "Invalid reset token",
      };
    }

    if (
      resetToken.expiresAt < new Date()
    ) {

      await prisma.passwordResetToken.delete({
        where: {
          token,
        },
      });

      return {
        success: false,
        status: 400,
        message: "Reset token expired",
      };
    }

    await prisma.user.update({
      where: {
        id: resetToken.userId,
      },
      data: {
        password,
      },
    });


    await prisma.passwordResetToken.delete({
      where: {
        token,
      },
    });

    await prisma.session.deleteMany({
      where: {
        userId: resetToken.userId,
      },
    });

    return {
      success: true,
      status: 200,
      message: "Password reset successful",
    };
};