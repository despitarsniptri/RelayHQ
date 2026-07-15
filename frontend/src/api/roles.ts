import api from "./api";

interface GetRolesParams {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
    sortOrder?: string;
    sortBy?: string;
}

export const createRole = async (data: any) => {
    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("description", data.description);
    formData.append("status", data.status);

    const response = await api.post(
        "/roles",
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data;
};

export const getRoles = async (params: GetRolesParams = {}) => {
    const response = await api.get("/roles", {params,});
    return response.data;
};

export const updateRole = async (id: string, data: any) => {
    const response = await api.put(
        `/roles/${id}`,
        data
    );

    return response.data;
};

export const deleteRole = async (id: string) => {
    const response = await api.delete(`/roles/${id}`);
    return response.data;
};