import { verifyOtpController } from "@/src/controllers/auth/verifyOtp.controller";

export async function POST(req: Request) 
{
    return verifyOtpController(req);
}