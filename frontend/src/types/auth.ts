export type User = {
  id: string;
  email: string;
  createdAt: string;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export type AuthResponse = {
  user: User;
  accessToken: string;
};

