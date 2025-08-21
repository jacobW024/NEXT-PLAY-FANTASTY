import { useQuery } from "@tanstack/react-query";
import type { User } from "@shared/schema";

export function useAuth() {
  const { data: user, isLoading, refetch, error } = useQuery<User>({
    queryKey: ["/api/auth/user"],
    retry: 1, // Retry once to handle timing issues
    retryDelay: 500, // Wait 500ms before retry
    refetchOnMount: true,
    refetchOnWindowFocus: false,
    staleTime: 5000, // Cache for 5 seconds
    gcTime: 10000, // Keep in cache for 10 seconds
    queryFn: async () => {
      const response = await fetch("/api/auth/user", {
        credentials: "include",
        headers: {
          "Accept": "application/json",
        },
      });
      
      if (response.status === 401) {
        return null; // Not authenticated
      }
      
      if (!response.ok) {
        throw new Error("Failed to fetch user");
      }
      
      return response.json();
    },
  });

  return {
    user,
    isLoading,
    isAuthenticated: !!user && !error,
    refetch,
    error,
  };
}
