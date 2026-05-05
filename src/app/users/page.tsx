"use client";
import { UserCard } from "@/src/features/users/components/UserCard";
import { useUser } from "@/src/features/users/hooks/useUsers";

export default function UsersPage() {
    const { users, loading, error } = useUser();

    // 🔹 Loading state
    if (loading) return <p className="p-4">Loading...</p>;

    // 🔹 Error state
    if (error) return <p className="p-4 text-red-500">{error}</p>;

    // 🔹 Empty state (optional but good)
    if (!users.length) return <p className="p-4">No users found</p>;

    // 🔹 Data render
    return (
        <div className="p-4">
            <h1 className="text-xl font-bold mb-4">Users</h1>

            <div className="grid gap-4">
                {users.map((user) => (
                    <UserCard key={user.id} user={user} />
                ))}
            </div>
        </div>
    );
}