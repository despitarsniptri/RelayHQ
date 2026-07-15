import api from "./api";

interface GetUsersParams {
    page?: number;
    limit?: number;
    search?: string;
    role?: string;
    status?: string;
}

export const createUser = async (data: any, avatar: File | null) => {
    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("role", data.role);
    formData.append("status", data.status);
    formData.append(
        "campaignsCount",
        String(data.campaignsCount)
    );

    if (avatar) {
        formData.append("avatar", avatar);
    }

    const response = await api.post(
        "/users",
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data;
};

export const getUsers = async (params: GetUsersParams = {}) => {
    const response = await api.get("/users", {params,});
    return response.data;
};