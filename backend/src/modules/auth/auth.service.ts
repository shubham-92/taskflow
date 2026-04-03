import crypto from "node:crypto";

import { StatusCodes } from "http-status-codes";

import { env } from "../../config/env.js";
import { AppError } from "../../shared/app-error.js";
import { compareHash, hashValue } from "../../utils/hash.util.js";
import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from "../../utils/token.util.js";
import { AuthRepository } from "./auth.repository.js";

const parseRefreshExpiryDate = () => {
  const now = new Date();
  const value = env.REFRESH_TOKEN_EXPIRES_IN;

  if (value.endsWith("d")) {
    now.setDate(now.getDate() + Number(value.slice(0, -1)));
    return now;
  }

  if (value.endsWith("h")) {
    now.setHours(now.getHours() + Number(value.slice(0, -1)));
    return now;
  }

  now.setDate(now.getDate() + 7);
  return now;
};

export class AuthService {
  constructor(private readonly authRepository: AuthRepository) {}

  async register(email: string, password: string) {
    const existingUser = await this.authRepository.findUserByEmail(email);

    if (existingUser) {
      throw new AppError(StatusCodes.BAD_REQUEST, "Email is already registered");
    }

    const passwordHash = await hashValue(password);
    const user = await this.authRepository.createUser({
      email,
      password: passwordHash,
    });

    const tokens = await this.issueTokens(user.id, user.email);

    return {
      user: {
        id: user.id,
        email: user.email,
        createdAt: user.createdAt,
      },
      tokens,
    };
  }

  async login(email: string, password: string) {
    const user = await this.authRepository.findUserByEmail(email);

    if (!user) {
      throw new AppError(StatusCodes.UNAUTHORIZED, "Invalid email or password");
    }

    const isPasswordValid = await compareHash(password, user.password);

    if (!isPasswordValid) {
      throw new AppError(StatusCodes.UNAUTHORIZED, "Invalid email or password");
    }

    const tokens = await this.issueTokens(user.id, user.email);

    return {
      user: {
        id: user.id,
        email: user.email,
        createdAt: user.createdAt,
      },
      tokens,
    };
  }

  async refresh(rawRefreshToken: string) {
    let decodedToken;

    try {
      decodedToken = verifyRefreshToken(rawRefreshToken);
    } catch {
      throw new AppError(StatusCodes.UNAUTHORIZED, "Invalid or expired refresh token");
    }

    const storedRefreshToken = await this.authRepository.findActiveRefreshTokenByUserId(
      decodedToken.sub,
    );

    if (!storedRefreshToken || storedRefreshToken.expiresAt < new Date()) {
      throw new AppError(StatusCodes.UNAUTHORIZED, "Refresh token is no longer valid");
    }

    const isRefreshTokenValid = await compareHash(rawRefreshToken, storedRefreshToken.tokenHash);

    if (!isRefreshTokenValid) {
      await this.authRepository.revokeAllRefreshTokensForUser(decodedToken.sub);
      throw new AppError(StatusCodes.UNAUTHORIZED, "Refresh token reuse detected");
    }

    await this.authRepository.revokeRefreshToken(storedRefreshToken.id);

    const user = await this.authRepository.findUserById(decodedToken.sub);

    if (!user) {
      throw new AppError(StatusCodes.UNAUTHORIZED, "User not found");
    }

    const tokens = await this.issueTokens(user.id, user.email);

    return {
      user: {
        id: user.id,
        email: user.email,
        createdAt: user.createdAt,
      },
      tokens,
    };
  }

  async logout(rawRefreshToken?: string) {
    if (!rawRefreshToken) {
      return;
    }

    try {
      const decodedToken = verifyRefreshToken(rawRefreshToken);
      await this.authRepository.revokeAllRefreshTokensForUser(decodedToken.sub);
    } catch {
      return;
    }
  }

  private async issueTokens(userId: string, email: string) {
    const refreshTokenId = crypto.randomUUID();
    const accessToken = signAccessToken({
      sub: userId,
      email,
    });
    const refreshToken = signRefreshToken({
      sub: userId,
      email,
      jti: refreshTokenId,
    });

    await this.authRepository.createRefreshToken({
      tokenHash: await hashValue(refreshToken),
      userId,
      expiresAt: parseRefreshExpiryDate(),
    });

    return {
      accessToken,
      refreshToken,
    };
  }
}
