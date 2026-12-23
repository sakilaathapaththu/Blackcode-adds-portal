import AuthView from "@/features/auth/views/auth-view";

export default async function AuthPage({ searchParams }) {
  const { mode } = await searchParams;
  return <AuthView mode={String(mode).toLowerCase() === "login" ? "login" : "register"} />;
}
