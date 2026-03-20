import { getToken, removeToken } from "./tokenHelper";

const USER_KEY = "user";
const ROLE_KEY = "role";

// // save authentication data
// export const saveAuthData = (data) => {
//   localStorage.setItem(USER_KEY, JSON.stringify(data.user));
//   localStorage.setItem(ROLE_KEY, data.role);
// };

export const saveAuthData = (data) => {
  localStorage.setItem("token", data.token);

  // localStorage.setItem(
  //   "user",
  //   JSON.stringify({
  //     name: data.user?.name,
  //     id: data.user?.id,
  //     role: data.user?.role || "USER"
  //   })
  // );

  localStorage.setItem(
    "user",
    JSON.stringify({
      id: Number(data.user?.id),     
      name: data.user?.name,
      role: data.user?.role
    })
  );
};

// get user
// export const getUser = () => {
//   const user = localStorage.getItem(USER_KEY);
//   return user ? JSON.parse(user) : null;
// };

export const getUser = () => {
  try {
    const user = localStorage.getItem("user");

    if (!user || user === "undefined") return null;

    return JSON.parse(user);
  } catch (error) {
    console.error("Error parsing user:", error);
    return null;
  }
};

// export const saveAuthData = (data) => {
//     localStorage.setItem("token", data.token);
//   localStorage.setItem("user", JSON.stringify(data));
// };

// export const getUser = () => {
//   const data = localStorage.getItem("user");
//   return data ? JSON.parse(data) : null;
// };

// // get role
// export const getRole = () => {
//   return localStorage.getItem(ROLE_KEY);
// };

export const getRole = () => {
  try {
    const user = getUser();
    return user?.role || null;
  } catch {
    return null;
  }
};

// check login
export const isAuthenticated = () => {
  return !!getToken();
};

// logout
export const logout = () => {
  removeToken();
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(ROLE_KEY);
};