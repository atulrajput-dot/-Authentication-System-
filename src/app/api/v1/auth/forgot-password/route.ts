import { forgotPasswordController }
    from "@/src/controllers/auth/forgotPassword.controller";

export async function POST(
    req: Request
) {

    return forgotPasswordController(req);
}