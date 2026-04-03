import type { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

import { clearRefreshTokenCookie, setRefreshTokenCookie } from "../../utils/cookies.util.js";
import { apiResponse } from "../../utils/api-response.util.js";
import { AuthService } from "./auth.service.js";

export class AuthController {
  constructor(private readonly authService: AuthService) {}

  register = async (req: Request, res: Response) => {
    const result = await this.authService.register(req.body.email, req.body.password);

    setRefreshTokenCookie(res, result.tokens.refreshToken);

    return res.status(StatusCodes.CREATED).json(
      apiResponse("User registered successfully", {
        user: result.user,
        accessToken: result.tokens.accessToken,
      }),
    );
  };

  login = async (req: Request, res: Response) => {
    const result = await this.authService.login(req.body.email, req.body.password);

    setRefreshTokenCookie(res, result.tokens.refreshToken);

    return res.status(StatusCodes.OK).json(
      apiResponse("Login successful", {
        user: result.user,
        accessToken: result.tokens.accessToken,
      }),
    );
  };

  refresh = async (req: Request, res: Response) => {
    const refreshToken = req.cookies.refreshToken as string | undefined;
    const result = await this.authService.refresh(refreshToken ?? "");

    setRefreshTokenCookie(res, result.tokens.refreshToken);

    return res.status(StatusCodes.OK).json(
      apiResponse("Token refreshed successfully", {
        user: result.user,
        accessToken: result.tokens.accessToken,
      }),
    );
  };

  logout = async (req: Request, res: Response) => {
    const refreshToken = req.cookies.refreshToken as string | undefined;

    await this.authService.logout(refreshToken);
    clearRefreshTokenCookie(res);

    return res.status(StatusCodes.OK).json(apiResponse("Logout successful"));
  };
}

