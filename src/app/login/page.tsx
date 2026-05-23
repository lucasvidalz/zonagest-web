import { LoginForm } from "./login-form";
import { Suspense } from "react";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-full items-center justify-center text-white">
          Carregando…
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
