import { googleLoginController } from "@/src/controllers/auth/google-login.controller";

export function Post(req:Request) {

    return googleLoginController(req);
  
}