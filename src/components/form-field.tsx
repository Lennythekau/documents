"use client";
import { useState } from "react";

export default function FormField({
    fieldName,
    type = "text",
}: {
    fieldName: string;
    type?: string;
}) {
    const [fieldValue, setFieldValue] = useState("");

    return (
        <div className="flex flex-col">
            <label htmlFor={fieldName} className="mb-1.5 text-xl">
                {fieldName[0].toUpperCase() + fieldName.slice(1)}
            </label>

            <input
                type={type}
                value={fieldValue}
                name={fieldName}
                onInput={(e) =>
                    setFieldValue((e.target as HTMLInputElement).value)
                }
                className="box-content border border-gray-200 p-1 shadow-sm"
            />
        </div>
    );
}
