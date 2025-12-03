"use client";
import { saveDocument } from "@/server/document-actions";
import { useState, type FormEvent } from "react";

export default function Editor({
    documentId,
    text,
}: {
    documentId: number;
    text: string;
}) {
    let timer: number;
    let canSave = true;
    const [editorText, setEditorText] = useState(text);

    async function onChange(e: FormEvent<HTMLTextAreaElement>) {
        setEditorText(e.currentTarget.value);
        if (canSave) {
            clearTimeout(timer);
            console.log(e.currentTarget.value);
            saveDocument(documentId, e.currentTarget.value);

            canSave = false;
            timer = window.setTimeout(() => {
                canSave = true;
            }, 500);
        }
    }

    return (
        <textarea
            className="mx-auto my-4 block h-[80vh] w-[80%] p-4 shadow-md"
            placeholder="Type here.."
            onChange={onChange}
            value={editorText}
        />
    );
}
