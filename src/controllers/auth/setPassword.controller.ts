import { setPasswordService }
from "@/src/services/setPassword.service";

export const setPasswordController =
  async (req: Request) => {

    try {

      const body = await req.json();

      const response =
        await setPasswordService(body);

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

      console.error(
        "SET PASSWORD ERROR:",
        error
      );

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