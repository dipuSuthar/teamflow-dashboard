"use client";

import { getUsers } from "@/src/services/api";
import { useQuery } from "@tanstack/react-query";
import { User } from "@/src/types/user";

export const useUsers = () => {
  const { data, isLoading, isFetching, error } = useQuery<User[]>({
    queryKey: ["users"],
    queryFn: getUsers,
    staleTime: 1000 * 60 * 5,

    // 🔥 FIXES
    refetchOnMount: true,
    refetchOnReconnect: true,
    refetchOnWindowFocus: true,

    retry: 1,
  });

  return {
    users: data ?? [],
    loading: isLoading,
    isFetching,
    error: error instanceof Error ? error.message : null,
  };
};
