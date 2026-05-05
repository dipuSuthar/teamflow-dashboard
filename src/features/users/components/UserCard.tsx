'use client'
import { User } from "@/src/types/user";

type UserCardProps = {
    user: User;
};

export const UserCard = ({ user }: UserCardProps) => {
    return (
        <div className="border p-4 rounded shadow-sm">
            <h2 className="font-semibold">{user.name}</h2>
            <p className="text-sm text-gray-600">{user.email}</p>
        </div>
    );
};