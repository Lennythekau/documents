import { auth } from "@/auth";
import Editor from "@/components/editor";
import { db } from "@/drizzle/db";
import { document } from "@/drizzle/schema";
import { and, eq } from "drizzle-orm";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function Page({
    params,
}: {
    params: Promise<{
        userId: string;
        documentId: string;
    }>;
}) {
    const awaitedParams = await params;
    const documentIdAsInt = parseInt(awaitedParams.documentId);
    if (isNaN(documentIdAsInt)) redirect("/");

    const session = await auth.api.getSession({ headers: await headers() });
    if (session == null) redirect("/");
    if (session.user.id != awaitedParams.userId) redirect("/");

    const [fetchedDocument] = await db
        .select({ text: document.text, title: document.title })
        .from(document)
        .where(
            and(
                eq(document.id, documentIdAsInt),
                eq(document.userId, awaitedParams.userId),
            ),
        );
    if (!fetchedDocument) redirect("/");

    return (
        <>
            <h1>{fetchedDocument.title}</h1>
            <Editor documentId={documentIdAsInt} text={fetchedDocument.text!} />
            ;
        </>
    );
}
