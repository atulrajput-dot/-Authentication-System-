import { registerSchema } from "@/src/middleware/register.validation";
import { validateRequest } from "@/src/middleware/validation.middleware";
import { registerService } from "@/src/services/register.service";
import { ZodError } from "zod";

export const registerController = async (
  req: Request
) => {

  try {

    const userData =
      await validateRequest(
        req,
        registerSchema
      );

    await registerService(userData);

    return Response.json({
      success: true,
      message: "Register Process",
    });

  } catch (error: any) {


    if (error instanceof ZodError) {

      return Response.json(
        {
          success: false,
          message: "Validation failed",
          errors: error.issues,
        },
        {
          status: 400,
        }
      );
    }

    return Response.json(
      {
        success: false,
        message:
          error.message ||
          "Internal server error",
      },
      {
        status: 500,
      }
    );
  }
};