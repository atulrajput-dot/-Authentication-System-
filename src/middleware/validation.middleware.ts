import { ZodType } from "zod";

export const validateRequest = async (
  req: Request,
  schema: ZodType
) => {

  const body = await req.json();

  return schema.parse(body);

};