export const setToken = ({ accessToken }: { accessToken: string }) => {
  if (typeof window === "undefined") return;
  localStorage.setItem("accessToken", accessToken);
};

export const getToken = () => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("accessToken");
};

export const removeToken = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem("accessToken");
};
