"use client";
import { authClient } from "@/auth-client";
import BaseButton from "@/components/base-button";
import BaseForm from "@/components/base-form";
import FormField from "@/components/form-field";
import { redirect } from "next/navigation";
import { FormEvent } from "react";
import { z } from "zod";

const signUpSchema = z.object({
    name: z.string().min(1),
    email: z.email(),
    password: z.string().min(1),
});

function signUp(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.target as HTMLFormElement);
    const { success, data } = z.safeParse(signUpSchema, {
        name: formData.get("name"),
        email: formData.get("email"),
        password: formData.get("password"),
    });

    if (!success) return;

    authClient.signUp.email(
        { ...data },
        {
            onSuccess(ctx) {
                redirect("/");
            },
            onError(ctx) {
                alert(ctx.error.message);
            },
        },
    );
}

export default function Page() {
    "use client";

    return (
        <main>
            <BaseForm onSubmit={signUp}>
                <h1 className="text-xl font-bold">Sign up</h1>
                <FormField fieldName="name" />
                <FormField fieldName="email" type="email" />
                <FormField fieldName="password" type="password" />
                <BaseButton className="mt-2 bg-black" type="submit">
                    Sign up
                </BaseButton>
            </BaseForm>
        </main>
    );
}
