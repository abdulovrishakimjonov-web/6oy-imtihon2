export const isAuthenticated = () => {
  const token = localStorage.getItem("token");
  return !!token; // token bo‘lsa true
};
const logout = () => {
  localStorage.removeItem("authToken");
  window.location.href = "/login";
};
