export const setToken = ({ accessToken }: { accessToken: string }) => {
  localStorage.setItem("accessToken", accessToken);
};

export const getToken = () => {
  const token = localStorage.getItem("accessToken");
  return token;
};

export const removeToken = () => {
  localStorage.removeItem("accessToken");
};
