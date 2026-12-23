import LoginForm from "@/features/auth/components/login-form";
import RegisterForm from "@/features/auth/components/register-form";
import { CenteredCard } from "@/components/shared/page";

export default function AuthView({ mode }) {
  const isLogin = mode === "login";
  return (
    <CenteredCard
      title={isLogin ? "Welcome back" : "Create your account"}
      description={isLogin ? "Log in to manage your ads." : "It takes about a minute."}
    >
      {isLogin ? <LoginForm /> : <RegisterForm />}
    </CenteredCard>
  );
}
