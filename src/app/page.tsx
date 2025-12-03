"use client";

import BlockLink from "@/components/block-link";
import SignOutButton from "@/components/sign-out-button";
import BaseButton from "@/components/base-button";
import { authClient } from "@/auth-client";
import { createNewDocument } from "@/server/document-actions";

export default function Home() {
    const session = authClient.useSession();
    return (
        <>
            {session.data ? (
                <>
                    <p>Hello {session.data.user.name}!</p>
                    <BaseButton
                        onClick={() => createNewDocument()}
                        className="bg-green-500"
                    >
                        Create new
                    </BaseButton>
                    <BlockLink href="/open" className="bg-blue-600">
                        Open
                    </BlockLink>
                    <SignOutButton />
                </>
            ) : (
                <>
                    <BlockLink href="/sign-in">Sign in</BlockLink>
                    <BlockLink href="/sign-up">Sign up</BlockLink>
                </>
            )}
        </>
    );
}
