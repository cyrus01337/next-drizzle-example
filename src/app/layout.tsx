import "~/styles/globals.css";

import { Inter } from "next/font/google";

import type { Metadata } from "next";
import type { ReactNode } from "react";
import environment from "~/shared/environment";
import Navbar from "~/app/_components/navbar";

interface Properties {
    children: ReactNode;
}

const INTER = Inter({
    display: "swap",
    subsets: ["latin"],
});
export const metadata: Metadata = {
    description: "Minimal project showcasing basic understanding of Drizzle",
    title: environment.NEXT_PUBLIC_PROJECT_NAME,
};

export default function RootLayout(properties: Properties) {
    return (
        <html className={INTER.className} lang="en">
            <body>
                <div className="flex flex-col h-dvh">
                    <Navbar projectName={environment.NEXT_PUBLIC_PROJECT_NAME} />

                    {properties.children}
                </div>
            </body>
        </html>
    );
}
