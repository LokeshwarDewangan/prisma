import type { Request, Response } from 'express';
import {
  userLoginSchema,
  userRegisterSchema,
} from '../validation/auth.validations.js';
import {
  findUserByEmail,
  createUser,
  validateUserLogin,
} from '../services/auth.services.js';
import { ApiError, ApiResponse } from '../utils/response.js';

export const registerUser = async (req: Request, res: Response) => {
  try {
    const validatedUser = userRegisterSchema.parse(req.body);
    const isUserExist = await findUserByEmail(validatedUser.email);
    if (isUserExist) {
      return res
        .status(400)
        .json(new ApiError(400, null, 'User already exist !'));
    }
    const createdUser = await createUser(validatedUser);
    if (!createdUser) {
      return res
        .status(400)
        .json(new ApiError(500, null, 'Something went wrong'));
    }
    const { password, ...userWithoutPassword } = createdUser;
    return res
      .status(201)
      .json(
        new ApiResponse(
          201,
          userWithoutPassword,
          'User created successfully !',
        ),
      );
  } catch (error: unknown) {
    console.log('Error on register user : ', error);
    return res
      .status(500)
      .json(new ApiError(500, null, 'Internal server error'));
  }
};

export const loginUser = async (req: Request, res: Response) => {
  try {
    const validatedUser = userLoginSchema.parse(req.body);
    const user = await validateUserLogin(validatedUser);
    if (!user) {
      return res
        .status(400)
        .json(new ApiError(400, null, 'Invalid credentials !'));
    }


    


  } catch (error: unknown) {
    console.log('Error on register user : ', error);
    return res
      .status(500)
      .json(new ApiError(500, null, 'Internal server error'));
  }
};
