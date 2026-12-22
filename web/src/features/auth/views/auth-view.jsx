import LoginForm from "@/features/auth/components/login-form";
import RegisterForm from "@/features/auth/components/register-form";
import { CenteredCard } from "@/components/shared/page";

export default function AuthView({ mode }) {
  const isLogin = mode === "login";
  return (
    <CenteredCard title={isLogin ? "Login" : "Create Your Account"}>
      {isLogin ? <LoginForm /> : <RegisterForm />}
    </CenteredCard>
  );
}
