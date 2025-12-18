"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { authClient } from "~/lib/auth-client";

export default function SignUpForm() {
    const { refetch: refetchSession } = authClient.useSession();
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [registering, setRegistering] = useState(false);

    const handleSignUp: React.FormEventHandler<HTMLFormElement> = async event => {
        event.preventDefault();
        setError("");
        setRegistering(true);

        const formData = new FormData(event.currentTarget);
        const response = await authClient.signUp.email({
            callbackURL: "/",
            fetchOptions: {
                onSuccess: () => router.push("/"),
            },
            name: "User",
            password: formData.get("password") as string,
            email,
        });

        if (response.error?.message) {
            setError(response.error.message);
        } else {
            await refetchSession();
        }

        setRegistering(false);
    };

    return (
        <form className="space-y-4 md:space-y-6" onSubmit={handleSignUp}>
            <div>
                <label
                    className="mb-2 block text-sm font-medium text-gray-900 dark:text-white"
                    htmlFor="email"
                >
                    Email
                </label>

                <input
                    className="focus:ring-primary focus:border-primary block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-gray-900 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-500 dark:focus:ring-blue-500"
                    defaultValue={email}
                    id="email"
                    name="email"
                    onInput={event => setEmail(event.currentTarget.value)}
                    placeholder="name@company.com"
                    required
                    type="email"
                />
            </div>

            <div>
                <label
                    className="mb-2 block text-sm font-medium text-gray-900 dark:text-white"
                    htmlFor="password"
                >
                    Password
                </label>

                <input
                    className="focus:ring-primary focus:border-primary block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-gray-900 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-500 dark:focus:ring-blue-500"
                    id="password"
                    name="password"
                    placeholder="••••••••"
                    required
                    type="password"
                />
            </div>

            <p className="text-error" aria-live="polite">
                {error}
            </p>

            <button
                className="btn btn-primary w-full rounded-lg"
                disabled={registering}
                type="submit"
            >
                {!registering ? (
                    "Sign Up"
                ) : (
                    <span className="bg-primary loading loading-spinner"></span>
                )}
            </button>

            <p className="text-sm font-light text-gray-500 dark:text-gray-400">
                Already have an account?{" "}
                <a className="text-primary font-medium hover:underline" href="/login">
                    Log In
                </a>
            </p>
        </form>
    );
}
