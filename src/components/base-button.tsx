import { ButtonHTMLAttributes, ReactNode } from "react";

export default function BaseButton({
    children,
    className = "",
    ...buttonProps
}: {
    children: ReactNode;
} & Partial<ButtonHTMLAttributes<HTMLButtonElement>>) {
    return (
        <button
            className={`cursor-pointer rounded-lg px-4 py-3 text-white ${className}`}
            {...buttonProps}
        >
            {children}
        </button>
    );
}
