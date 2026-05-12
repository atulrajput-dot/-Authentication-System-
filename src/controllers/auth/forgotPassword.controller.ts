import { forgotPasswordService }
from "@/src/services/forgotPassword.service";

export const forgotPasswordController =
  async (req: Request) => {

    try {

      const body = await req.json();

      const { email } = body;

      const response =
        await forgotPasswordService(email);

      return Response.json(
        {
          success: response.success,
          message: response.message,
        },
        {
          status: response.status,
        }
      );

    } catch (error) {


      return Response.json(
        {
          success: false,
          message: "Internal Server Error",
        },
        {
          status: 500,
        }
      );
    }
};