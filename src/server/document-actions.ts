"use server";

import { auth } from "@/auth";
import { db } from "@/drizzle/db";
import { document } from "@/drizzle/schema";
import { eq } from "drizzle-orm";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export async function createNewDocument() {

    // get the user
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session)
        return;

    const [{ documentId }] = await db.insert(document).values({ userId: session.user.id }).returning({ documentId: document.id });

    redirect(`/d/${session.user.id}/${documentId}`);
}

export async function saveDocument(documentId: number, newText: string) {
    await db.update(document)
        .set({ text: newText })
        .where(eq(document.id, documentId));
}
