import type { UserJwtPayload } from "../utils/token.util.js";

declare global {
  namespace Express {
    interface Request {
      user?: UserJwtPayload;
    }
  }
}

export {};

