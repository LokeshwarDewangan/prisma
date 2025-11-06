import * as z from 'zod';

export const userRegisterSchema = z.object({
  name: z.string().min(3).max(30),
  email: z.string().email(),
  password: z.string(),
});

export const userLoginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});
