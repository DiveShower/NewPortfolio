"use client";

import { useAuth } from "@/contexts/AuthContext";
import AdminDashboard from "@/components/admin/AdminDashboard";
import LoginForm from "@/components/admin/LoginForm";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminPage() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
        <div className="flex items-center justify-center min-h-screen">
            <Skeleton className="h-96 w-full max-w-sm rounded-lg" />
        </div>
    );
  }

  return isAuthenticated ? <AdminDashboard /> : <LoginForm />;
}
