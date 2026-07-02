import apiClient from "../apiClient/apiClient";
import type { ChangePasswordPayload, UpdateCurrentUserPayload, User } from "../types/types";

export async function updateCurrentUser(payload: UpdateCurrentUserPayload) {
  const { data } = await apiClient.patch<User>("/users/me", payload);
  return data;
}

export async function changeMyPassword(payload: ChangePasswordPayload) {
  const { data } = await apiClient.patch<User>("/users/me/password", payload);
  return data;
}

export async function uploadMyAvatar(file: File) {
  const formData = new FormData();
  formData.append("image", file);

  const { data } = await apiClient.post<User>("/users/me/avatar", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return data;
}

export async function deleteMyAvatar() {
  const { data } = await apiClient.delete<User>("/users/me/avatar");
  return data;
}
