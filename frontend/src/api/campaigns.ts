import api from "./client";

export const getCampaigns = () => api.get("/campaigns");

export const createCampaign = (data: any) =>
  api.post("/campaigns", data);

export const updateCampaign = (id: string, data: any) =>
  api.put(`/campaigns/${id}`, data);