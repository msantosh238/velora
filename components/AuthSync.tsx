// components/AuthSync.tsx
"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/stores/useAuthStore";

export function AuthSync() {
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    // Sync auth state to cookie whenever it changes
    if (isAuthenticated) {
      document.cookie = `auth-storage=authenticated; path=/; max-age=604800; SameSite=Lax`;
    } else {
      document.cookie = `auth-storage=; path=/; max-age=0`;
    }
  }, [isAuthenticated]);

  return null;
}
