import API from "../api/axios";

export const login = (data) => {
    return API.post("/auth/login", data);
};

export const signup = (data) => {
    return API.post("/auth/signup", data);
};

