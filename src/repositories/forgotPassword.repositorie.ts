import prisma from "../lib/prisma";

import crypto from "crypto";

export const forgotPasswordRepository =
  async (email: string) => {

    const user = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (!user) {
      return null;
    }

    await prisma.passwordResetToken.deleteMany({
      where: {
        userId: user.id,
      },
    });


    const resetToken =
      crypto.randomBytes(32).toString("hex");


    await prisma.passwordResetToken.create({
      data: {
        userId: user.id,
        token: resetToken,

        expiresAt: new Date(
          Date.now() + 1000 * 60 * 15
        ),
      },
    });

    return {
      user,
      resetToken,
    };
};