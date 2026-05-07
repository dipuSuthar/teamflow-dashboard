"use client";

import { useLogin } from "@/src/features/auth/hooks/userLogin";
import { useState } from "react";


export default function LoginPage() {
    const { mutate, isPending, error } = useLogin();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        mutate({ email, password });
    };

    return (
        <div className="p-4 max-w-md mx-auto">
            <h1 className="text-xl font-bold mb-4">Login</h1>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border p-2"
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="border p-2"
                />

                <button
                    type="submit"
                    disabled={isPending}
                    className="bg-blue-500 text-white p-2"
                >
                    {isPending ? "Logging in..." : "Login"}
                </button>

                {error && (
                    <p className="text-red-500">Login failed</p>
                )}
            </form>
        </div>
    );
}