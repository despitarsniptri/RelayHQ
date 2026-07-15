import api from "./api";

export const login = (email: string, password: string) => {
  return api.post("/login", {
    email,
    password,
  });
};

export const me = () => {
  return api.get("/me");
};

export const logout = () => {
  return api.post("/logout");
};