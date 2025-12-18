"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import Render from "~/components/client/render";
import { authClient } from "~/lib/auth-client";

import type { MouseEventHandler } from "react";

interface Properties {
    projectName?: string;
}

const BUTTON_CLASS = "btn btn-primary min-w-24";

export default function Navbar(properties: Properties) {
    const { data, isPending, refetch: refetchSession } = authClient.useSession();
    const router = useRouter();

    const signOut: MouseEventHandler<HTMLButtonElement> = async () =>
        await authClient.signOut({
            fetchOptions: {
                onSuccess: async () => {
                    await refetchSession();
                    router.push("/");
                },
            },
        });

    return (
        <nav className="navbar bg-primary text-primary-content shadow-lg">
            <div className="navbar-start">
                <Link className="btn btn-primary text-xl" href="/">
                    {properties.projectName}
                </Link>
            </div>

            <div className="navbar-end">
                <Render if={isPending && !data}>
                    <button className={BUTTON_CLASS}>
                        <span className="loading loading-spinner"></span>
                    </button>
                </Render>

                <Render if={!(isPending || data)}>
                    <Link className={BUTTON_CLASS} href="/login">
                        Login
                    </Link>

                    <Link className={BUTTON_CLASS} href="/sign-up">
                        Sign Up
                    </Link>
                </Render>

                <Render if={!isPending && data}>
                    <button className={BUTTON_CLASS} onClick={signOut}>
                        Logout
                    </button>
                </Render>
            </div>
        </nav>
    );
}
