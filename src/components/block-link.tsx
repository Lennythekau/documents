import Link from "next/link";
import { ReactNode } from "react";

export default function BlockLink({
    children,
    href,
    className = "",
}: {
    children: ReactNode;
    href: string;
    className?: string;
}) {
    return (
        <Link
            className={`cursor-pointer rounded-lg bg-black px-4 py-3 text-white ${className}`}
            href={href}
        >
            {children}
        </Link>
    );
}
