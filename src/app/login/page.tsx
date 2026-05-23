import { LoginForm } from "./login-form";
import { Suspense } from "react";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh flex-1 items-center justify-center bg-gradient-to-b from-slate-900 via-slate-800 to-teal-900 text-white">
          Carregando…
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
