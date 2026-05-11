import { verifyOtpController } from "@/src/controllers/auth/verifyOtp.controller";
import { verify } from "crypto";

export async function POST(req: Request) 
{
    return verifyOtpController(req);
}