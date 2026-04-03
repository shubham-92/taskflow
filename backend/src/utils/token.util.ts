import jwt, { type SignOptions } from "jsonwebtoken";

import { env } from "../config/env.js";

export type UserJwtPayload = {
  sub: string;
  email: string;
};

export type RefreshJwtPayload = UserJwtPayload & {
  jti: string;
};

const accessTokenOptions: SignOptions = {
  expiresIn: env.ACCESS_TOKEN_EXPIRES_IN as SignOptions["expiresIn"],
};

const refreshTokenOptions: SignOptions = {
  expiresIn: env.REFRESH_TOKEN_EXPIRES_IN as SignOptions["expiresIn"],
};

export const signAccessToken = (payload: UserJwtPayload) =>
  jwt.sign(payload, env.ACCESS_TOKEN_SECRET, accessTokenOptions);

export const signRefreshToken = (payload: RefreshJwtPayload) =>
  jwt.sign(payload, env.REFRESH_TOKEN_SECRET, refreshTokenOptions);

export const verifyAccessToken = (token: string) =>
  jwt.verify(token, env.ACCESS_TOKEN_SECRET) as UserJwtPayload;

export const verifyRefreshToken = (token: string) =>
  jwt.verify(token, env.REFRESH_TOKEN_SECRET) as RefreshJwtPayload;
