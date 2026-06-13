"use client";

import { Suspense } from "react";
import { AuthCard } from "./auth-card";

export function LoginPage() {
  return (
    <Suspense fallback={<div className="animate-pulse w-full max-w-[420px] h-[400px] bg-surface-container-lowest rounded-xl"></div>}>
      <AuthCard initialMode="login" />
    </Suspense>
  );
}
