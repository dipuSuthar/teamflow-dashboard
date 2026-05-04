"use client";
import { useUser } from "@/src/features/users/hooks/useUsers";


export default function UsersPage() {
    const { users, loading, error } = useUser();

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div className="p-4">
            <h1 className="text-xl font-bold mb-4">Users</h1>

            {users.map((user) => (
                <div key={user.id} className="border p-2 mb-2">
                    <p>{user.name}</p>
                    <p>{user.email}</p>
                </div>
            ))}
        </div>
    );
}