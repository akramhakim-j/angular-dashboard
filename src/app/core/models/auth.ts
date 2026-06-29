export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token?: string;
  accessToken?: string;
  expiresAt?: string;
  data?: {
    token?: string;
    accessToken?: string;
  };
}
