import apiClient from "../apiClient/apiClient";
import type { Dorama, DoramaListResponse, DoramaPayload, DoramaUpdatePayload, GetDoramasParams } from "../types/types";

export async function getDoramas(params: GetDoramasParams = {}) {
  const { data } = await apiClient.get<DoramaListResponse>("/doramas/", {
    params,
  });
  return data;
}

export async function createDorama(payload: DoramaPayload) {
  const { data } = await apiClient.post<Dorama>("/doramas/", payload);
  return data;
}

export async function updateDorama(doramaId: number, payload: DoramaUpdatePayload) {
  const { data } = await apiClient.patch<Dorama>(`/doramas/${doramaId}`, payload);
  return data;
}

export async function deleteDorama(doramaId: number) {
  await apiClient.delete(`/doramas/${doramaId}`);
}

export async function uploadDoramaPoster(doramaId: number, file: File) {
  const formData = new FormData();
  formData.append("image", file);

  const { data } = await apiClient.post<Dorama>(`/doramas/${doramaId}/poster`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return data;
}

export async function deleteDoramaPoster(doramaId: number) {
  const { data } = await apiClient.delete<Dorama>(`/doramas/${doramaId}/poster`);
  return data;
}
