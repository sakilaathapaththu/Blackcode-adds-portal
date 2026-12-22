import http from "@/lib/http";

export const getUsers = () => http.get("/admin/users").then((res) => res.data?.users || []);
export const getCategoriesWithCounts = () => http.get("/admin/categories").then((res) => res.data);
export const createCategory = (name) => http.post("/admin/categories", { name });
export const renameCategory = (id, name) => http.patch(`/admin/categories/${id}`, { name });
export const deleteCategory = (id) => http.delete(`/admin/categories/${id}`);

export const createUser = (account) => http.post("/admin/users", account);
export const updateUser = (id, changes) => http.patch(`/admin/users/${id}`, changes);
export const setUserRole = (id, role) => http.patch(`/admin/users/${id}/role`, { role });
export const deleteUser = (id) => http.delete(`/admin/users/${id}`);
