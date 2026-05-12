import { setPasswordController }
    from "@/src/controllers/auth/setPassword.controller";

export async function POST(
    req: Request
) {

    return setPasswordController(req);
}