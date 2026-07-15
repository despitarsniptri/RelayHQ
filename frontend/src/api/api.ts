import axios from "axios";
import { toast } from "sonner";

let redirecting = false;

const api = axios.create({
    baseURL: "http://localhost:8080/api",
    withCredentials: true,
});

api.interceptors.response.use(

    response => response,

    error => {

        const status = error.response?.status;
        const url = error.config?.url ?? "";

        if (status === 401) {

            // jangan redirect kalau request auth sendiri
            if (
                url.includes("/login") ||
                url.includes("/me")
            ) {
                return Promise.reject(error);
            }

            if (!redirecting) {

                redirecting = true;

                toast.error("Session expired. Please login again.");

                setTimeout(() => {

                    redirecting = false;

                    window.location.href = "/login";

                }, 1000);
            }

            return Promise.reject(error);
        }

        toast.error(
            error.response?.data?.message ??
            "Terjadi kesalahan."
        );

        return Promise.reject(error);

    }

);

export default api;