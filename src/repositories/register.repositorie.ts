import prisma from "../lib/prisma";

interface RegisterUserData {
  username: string;
  email: string;
  phone: string;
  password: string;
}

export const registerRepository = async (
  userData: RegisterUserData
) => {

  return prisma.user.create({
    data: {
      email: userData.email,
      password: userData.password,
      username: userData.username,
      phone: userData.phone,
    },
  });
};