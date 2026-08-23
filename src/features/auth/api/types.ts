export type UserRole = "USER" | "ADMIN";

export type UserRead = {
  email: string;
  display_name: string | null;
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
