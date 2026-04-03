import type { Response } from "express";

import { env } from "../config/env.js";

const parseRefreshMaxAge = () => {
  const raw = env.REFRESH_TOKEN_EXPIRES_IN;
  if (raw.endsWith("d")) {
    return Number(raw.slice(0, -1)) * 24 * 60 * 60 * 1000;
  }

  if (raw.endsWith("h")) {
    return Number(raw.slice(0, -1)) * 60 * 60 * 1000;
  }

  return 7 * 24 * 60 * 60 * 1000;
};

export const setRefreshTokenCookie = (res: Response, token: string) => {
  const isProduction = env.NODE_ENV === "production";

  res.cookie("refreshToken", token, {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    maxAge: parseRefreshMaxAge(),
    path: "/auth",
  });
};

export const clearRefreshTokenCookie = (res: Response) => {
  const isProduction = env.NODE_ENV === "production";

  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    path: "/auth",
  });
};
