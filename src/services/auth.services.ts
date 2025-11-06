import prisma from '../../prisma/client.js';
import { comparePassword, hashPassword } from '../lib/hash.js';
import type { UserType } from '../types/auth.types.js';

export const createUser = async (data: UserType) => {
  const hashed = await hashPassword(data.password);
  const user = await prisma.user.create({
    data: { ...data, password: hashed },
  });
  return user;
};

export const findUserByEmail = async (email: string) => {
  return await prisma.user.findUnique({
    where: { email },
  });
};

export const validateUserLogin = async (data: {
  email: string;
  password: string;
}) => {
  const user = await findUserByEmail(data.email);
  if (!user) return null;

  if (!user.password) {
    throw new Error('Please login with Google');
  }

  const isValid = await comparePassword(data.password, user.password);
  if (!isValid) return null;

  return user;
};
