"use client";

import { UserCard } from "@/src/features/users/components/UserCard";
import { useUsers } from "@/src/features/users/hooks/useUsers";
import { useDebounce } from "@/src/shared/hooks/useDebounce";
import { useState } from "react";

export default function UsersPage() {
    const { users, loading, error, isFetching } = useUsers();

    const [search, setSearch] = useState("");
    const debounceSearch = useDebounce(search, 500);

    const filteredUsers = users.filter((user) =>
        user.name.toLowerCase().includes(debounceSearch.toLowerCase())
    );

    const [currentPage, setCurrentPage] = useState(1);

    const usersPerPage = 5;
    const indexOfLastUser = currentPage * usersPerPage;
    const indexOfFirstUser = indexOfLastUser - usersPerPage;

    const currentUsers = filteredUsers.slice(
        indexOfFirstUser,
        indexOfLastUser
    );

    // 🔥 ONLY FIRST LOAD
    if (loading && users.length === 0) {
        return <p className="p-4">Loading...</p>;
    }

    if (error) {
        return <p className="p-4 text-red-500">{error}</p>;
    }

    if (!filteredUsers.length) {
        return <p className="p-4">No users found</p>;
    }

    return (
        <div className="p-4">
            <h1 className="text-xl font-bold mb-4">Users</h1>

            {/* 🔥 background fetch */}
            {isFetching && <p className="text-sm">Updating...</p>}

            <input
                type="text"
                placeholder="Search users..."
                value={search}
                onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                }}
                className="border p-2 mb-4 w-full"
            />

            <div className="grid gap-4">
                {currentUsers.map((user) => (
                    <UserCard key={user.id} user={user} />
                ))}
            </div>

            <div className="flex gap-2 mt-4">
                <button
                    onClick={() => setCurrentPage((prev) => prev - 1)}
                    disabled={currentPage === 1}
                >
                    Prev
                </button>

                <span>Page {currentPage}</span>

                <button
                    onClick={() => setCurrentPage((prev) => prev + 1)}
                    disabled={indexOfLastUser >= filteredUsers.length}
                >
                    Next
                </button>
            </div>
        </div>
    );
}