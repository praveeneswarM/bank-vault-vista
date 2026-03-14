import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8087/api/v1",
  headers: { "Content-Type": "application/json" },
});

// Users
export const userService = {
  getAll: () => api.get("/users"),
  getById: (id: string) => api.get(`/users/${id}`),
  create: (data: any) => api.post("/users", data),
  update: (data: any) => api.put("/users", data),
  delete: (id: string) => api.delete(`/users/${id}`),
};

// Banks
export const bankService = {
  getAll: () => api.get("/banks"),
  getById: (id: string) => api.get(`/banks/${id}`),
  create: (data: any) => api.post("/banks", data),
  update: (data: any) => api.put("/banks", data),
  delete: (id: string) => api.delete(`/banks/${id}`),
};

// Accounts
export const accountService = {
  getAll: () => api.get("/accounts"),
  getById: (id: string) => api.get(`/accounts/${id}`),
  getByUser: (userId: string) => api.get(`/accounts/users/${userId}`),
  getByBank: (bankId: string) => api.get(`/accounts/banks/${bankId}`),
  create: (data: any) => api.post("/accounts", data),
  update: (data: any) => api.put("/accounts", data),
  delete: (id: string) => api.delete(`/accounts/${id}`),
};

// Credit Cards
export const creditCardService = {
  getAll: () => api.get("/creditCards"),
  getById: (id: string) => api.get(`/creditCards/${id}`),
  getByUser: (userId: string) => api.get(`/creditCards/users/${userId}`),
  getByBank: (bankId: string) => api.get(`/creditCards/banks/${bankId}`),
  create: (data: any) => api.post("/creditCards", data),
  update: (data: any) => api.put("/creditCards", data),
  delete: (id: string) => api.delete(`/creditCards/${id}`),
};

// Invoices
export const invoiceService = {
  getAll: () => api.get("/invoices"),
  getById: (id: string) => api.get(`/invoices/${id}`),
  getByUser: (userId: string) => api.get(`/invoices/users/${userId}`),
  create: (data: any) => api.post("/invoices", data),
  update: (data: any) => api.put("/invoices", data),
  delete: (id: string) => api.delete(`/invoices/${id}`),
};

// Logs
export const logService = {
  getAll: () => api.get("/logs"),
  getById: (id: string) => api.get(`/logs/${id}`),
};

export default api;
