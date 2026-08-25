export type UserRole = "USER" | "ADMIN";

export type UserRead = {
  display_name: string;
  id: string;
  is_active: boolean;
  role: UserRole;
  created_at: string;
};

export type UserSummary = {
  challenged_count: number;
  corrected_count: number;
};

export type TokenPair = {
  access_token: string;
  refresh_token: string;
  token_type: string;
};
