import { ReactNode, type FormHTMLAttributes } from "react";

export default function BaseForm({
    children,
    onSubmit,
}: {
    children: ReactNode;
    onSubmit: FormHTMLAttributes<HTMLFormElement>["onSubmit"];
}) {
    return (
        <form
            className="m-auto flex w-[300px] flex-col gap-6 p-10 shadow-md"
            onSubmit={onSubmit}
        >
            {children}
        </form>
    );
}
