"use client";

import { authClient } from "@/auth-client";
import BaseButton from "./base-button";

export default function SignOutButton() {
    return (
        <BaseButton
            className="bg-amber-600"
            onClick={() => {
                authClient.signOut();
                window.location.reload();
            }}
        >
            Log out
        </BaseButton>
    );
}
