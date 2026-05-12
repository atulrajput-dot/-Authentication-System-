import { rateLimitMiddleware } from "@/src/middleware/rateLimit.middleware";
import { verifyOtpService } from "@/src/services/verifyOtp.service";
import { headers } from "next/headers";

export const verifyOtpController = async (req: Request) => {

  try {

    const ip =
      (await headers()).get("x-forwarded-for")
      || "unknown";

    const rateLimitResponse =
      await rateLimitMiddleware(ip);

    if (rateLimitResponse) {
      return rateLimitResponse;
    }

    const body = await req.json();

    const response = await verifyOtpService(body);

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
        message: "Something went wrong. Please try again later.",
      },
      {
        status: 500,
      }
    );
  }
};