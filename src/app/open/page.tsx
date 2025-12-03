import { auth } from "@/auth";
import { db } from "@/drizzle/db";
import { document } from "@/drizzle/schema";
import { eq } from "drizzle-orm";
import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function Page() {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) redirect("/sign-in");

    const documents = await db
        .select()
        .from(document)
        .where(eq(document.userId, session.user.id));

    return (
        <main className="p-4">
            {documents.length != 0 ? (
                <table className="m-auto w-[80%] md:w-[60%]">
                    <thead>
                        <tr className="text-left">
                            <th>Title</th>
                            <th>Last edited</th>
                        </tr>
                    </thead>
                    <tbody>
                        {documents.map((doc) => (
                            <tr key={doc.id}>
                                <td className="w-[40%]">
                                    <Link href={`/d/${doc.userId}/${doc.id}`}>
                                        {doc.title}
                                    </Link>
                                </td>
                                <td className="w-[60%]">
                                    {doc.updatedAt.toDateString()}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <p>
                    No documents. Create one <Link href="/">here</Link>.
                </p>
            )}
        </main>
    );
}
