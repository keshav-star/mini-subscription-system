export const getToken = () => localStorage.getItem("token");

export const setToken = (token: string) => localStorage.setItem("token", token);

export const removeToken = () => localStorage.removeItem("token");

export const setUserId = (userId: string) =>
  localStorage.setItem("userId", userId);

export const getUserId = () => localStorage.getItem("userId");

export const removeUserId = () => localStorage.removeItem("userId");

export const clearAuth = () => {
  removeToken();
  removeUserId();
};

export const isAuthenticated = () => {
  return !!getToken();
};
