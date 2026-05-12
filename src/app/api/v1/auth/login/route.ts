import { loginController } from "@/src/controllers/auth/login.controller";

export async function POST(req: Request) {
  return loginController(req);
}