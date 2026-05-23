/** Layout full-viewport para login e cadastro (desktop + mobile). */
export function AuthPageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh min-h-screen w-full flex-1 flex-col items-center justify-center bg-gradient-to-b from-slate-900 via-slate-800 to-teal-900 px-4 py-8 sm:px-6 sm:py-12">
      <div className="w-full max-w-md shrink-0 rounded-2xl bg-white p-6 shadow-xl sm:p-8">
        {children}
      </div>
    </div>
  );
}
