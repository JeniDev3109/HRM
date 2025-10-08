// src/utils/auth.js

// Save auth token
export const setAuthToken = (token) => {
  localStorage.setItem("authToken", token);
};

// Get auth token
export const getAuthToken = () => {
  return localStorage.getItem("authToken");
};

// Remove auth token
export const clearAuthToken = () => {
  localStorage.removeItem("authToken");
};

// Save refresh token
export const setRefreshToken = (token) => {
  localStorage.setItem("refreshToken", token);
};

export const getRefreshToken = () => {
  return localStorage.getItem("refreshToken");
};

export const clearRefreshToken = () => {
  localStorage.removeItem("refreshToken");
};

// Save employee ID
export const setEmpId = (id) => {
  localStorage.setItem("empId", id);
};

export const getEmpId = () => {
  return localStorage.getItem("empId");
};

// Save user role
export const setRole = (role) => {
  localStorage.setItem("role", role);
};

export const getRole = () => {
  return localStorage.getItem("role");
};

// Clear all tokens (use for logout)
export const clearAllAuth = () => {
  clearAuthToken();
  clearRefreshToken();
  localStorage.removeItem("empId");
  localStorage.removeItem("userRole");
  localStorage.removeItem("username"); // if you store it
};
