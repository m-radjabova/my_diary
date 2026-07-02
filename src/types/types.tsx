export type DoramaStatus =
  | "watching"
  | "completed"
  | "plan_to_watch"
  | "on_hold"
  | "dropped";

export interface User {
  id: number;
  name: string;
  email: string;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Dorama {
  id: number;
  user_id: number;
  title: string;
  poster_url: string | null;
  year: number | null;
  description: string | null;
  status: DoramaStatus;
  rating: number | null;
  note: string | null;
  watched_count: number;
  created_at: string;
  updated_at: string;
}

export interface DoramaListMeta {
  page: number;
  page_size: number;
  total_items: number;
  total_pages: number;
}

export interface DoramaListResponse {
  items: Dorama[];
  meta: DoramaListMeta;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload extends LoginPayload {
  name: string;
}

export interface AuthResponse {
  access_token: string;
  refresh_token?: string;
  token_type: string;
  user: User;
}

export interface RefreshPayload {
  refresh_token: string;
}

export interface UpdateCurrentUserPayload {
  name?: string;
  email?: string;
}

export interface ChangePasswordPayload {
  current_password: string;
  new_password: string;
}

export interface DoramaPayload {
  title: string;
  poster_url?: string | null;
  year?: number | null;
  description?: string | null;
  status: DoramaStatus;
  rating?: number | null;
  note?: string | null;
  watched_count?: number;
}

export interface DoramaUpdatePayload {
  title?: string;
  poster_url?: string | null;
  year?: number | null;
  description?: string | null;
  status?: DoramaStatus;
  rating?: number | null;
  note?: string | null;
  watched_count?: number;
}

export interface GetDoramasParams {
  search?: string;
  status?: DoramaStatus;
  sort?: "recent" | "rating" | "rewatch" | "title";
  page?: number;
  page_size?: number;
}
