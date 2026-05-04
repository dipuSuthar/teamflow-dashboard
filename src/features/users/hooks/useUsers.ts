"use client";
import { getUsers } from "@/src/services/api";
import { useEffect, useState } from "react";
import { User } from "@/src/types/user";

export const useUser = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setloading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getUsers();
        setUsers(data);
      } catch (error) {
        setError("Somthing went worng");
      } finally {
        setloading(false);
      }
    };
    fetchUsers();
  });
  return { users, loading, error };
};
