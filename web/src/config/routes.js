/** Every URL in the app. Link to these instead of typing paths. */
export const ROUTES = {
  home: "/",
  login: "/auth?mode=login",
  register: "/auth?mode=register",
  auth: "/auth",
  forgotPassword: "/forgot-password",
  profile: "/profile",
  newPost: "/posts/new",
  editPost: (id) => `/posts/edit/${id}`,
  dashboard: "/dashboard",
  about: "/about",
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
};
