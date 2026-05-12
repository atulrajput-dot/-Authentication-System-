import bcrypt from "bcrypt";

import { setPasswordRepository }
from "../repositories/setPassword.repositorie";

export const setPasswordService =
  async (data: any) => {

    const {
      token,
      newPassword,
      confirmPassword,
    } = data;

    if (
      !token ||
      !newPassword ||
      !confirmPassword
    ) {

      return {
        success: false,
        status: 400,
        message: "All fields are required",
      };
    }

    if (
      newPassword !== confirmPassword
    ) {

      return {
        success: false,
        status: 400,
        message: "Passwords do not match",
      };
    }

    if (newPassword.length < 8) {

      return {
        success: false,
        status: 400,
        message:
          "Password must be at least 8 characters",
      };
    }

    const hashedPassword =
      await bcrypt.hash(newPassword, 10);

    return await setPasswordRepository(
      hashedPassword,
      token
    );
};