import http from "@/lib/http";

export const getUsers = () => http.get("/admin/users").then((res) => res.data?.users || []);
export const setUserRole = (id, role) => http.patch(`/admin/users/${id}/role`, { role });
export const deleteUser = (id) => http.delete(`/admin/users/${id}`);
