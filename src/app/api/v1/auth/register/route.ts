import { registerController } from "@/src/controllers/auth/register.controller";


export async function POST(req: Request) {
  return registerController(req);
}